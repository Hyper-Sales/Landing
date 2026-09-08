import { useSessionContext } from "@livekit/components-react";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { LoadingPlaceholder } from "../ui/Loading";
import { LiveDemoContext } from "@/components/LiveDemo/contexts/LiveDemo";
import { Button } from "@/components/ui/button";
import { PhoneInput } from "@/components/ui/phone-input";
import { useVerification } from "@/hooks/useVerification";
import { collectClientSessionData } from "@/lib/session_data";
import { cn } from "@/lib/utils";
import {
  collectWidgetSessionData,
  getOrCreateClient,
  upsertWidgetSession,
} from "@/lib/widget_session";
import { TerminalVerificationStatus } from "@/models/Verification";

interface WelcomeViewProps {
  widgetId: string;
}

export default function WelcomeView({
  widgetId,
  className,
  ...divProps
}: React.ComponentProps<"div"> & WelcomeViewProps) {
  const { start: onStartCall } = useSessionContext();

  // Phone Number Context
  const liveDemoContext = useContext(LiveDemoContext);
  if (!liveDemoContext) throw new Error("LiveDemoContext is not available");
  const {
    phoneNumber,
    setPhoneNumber,
    verifiedPhoneNumber,
    setVerifiedPhoneNumber,
  } = liveDemoContext;

  // setVerifiedPhoneNumber("+972542852255"); // Set verified phone number for testing

  // Loading state
  const [loading, setLoading] = useState<boolean>(false);

  // Request microphone permission
  const requestMicrophonePermission = useCallback(async () => {
    // Request microphone permission immediately in the click handler
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    // Immediately stop the stream - we just needed to get permission
    stream.getTracks().forEach((track) => track.stop());
  }, []);

  // Start call function
  const startCall = useCallback(async () => {
    if (!phoneNumber) {
      toast.error("Please enter a phone number");
      return;
    }
    try {
      // Get session data
      const clientSessionData = await collectClientSessionData();
      const widgetSessionData = await collectWidgetSessionData(widgetId);

      // Get or create client
      const clientData = await getOrCreateClient(
        widgetSessionData.business_id,
        phoneNumber,
      );
      const data = {
        ...clientSessionData,
        ...widgetSessionData,
        client_id: clientData.id,
      };

      // Create the widget session
      await upsertWidgetSession(data);

      // Start the call
      await onStartCall();
    } catch (error) {
      console.error("Error starting call:", error);
      toast.error("Failed to start the call. Please try again.");
    }
  }, [phoneNumber, onStartCall, widgetId]);

  // Use verification hook
  const codeLength = 6;
  const {
    verificationCode,
    verificationStatus,
    onSendVerification,
    onCheckVerification,
    verificationCodeComponent,
  } = useVerification(
    useMemo(
      () => ({
        phoneNumber: phoneNumber,
        onSuccess: async () => {
          setVerifiedPhoneNumber(phoneNumber!);
          await startCall();
        },
        codeLength,
      }),
      [codeLength, startCall, setVerifiedPhoneNumber, phoneNumber],
    ),
  );

  // Set button text
  const buttonText = useMemo(() => {
    if (verificationStatus && verificationStatus !== "approved") {
      return "Verify code";
    } else {
      return "Start conversation";
    }
  }, [verificationStatus]);

  // Set button onclick handler
  const buttonOnclick = useCallback(async () => {
    // Check phone number
    if (!phoneNumber) {
      toast.error("Please enter a phone number");
      return;
    }

    // Request microphone permission immediately in the click handler
    try {
      await requestMicrophonePermission();
    } catch (err: any) {
      console.error("Microphone permission denied:", err);
      console.error("Error name:", err?.name);
      console.error("Error message:", err?.message);
      toast.error(
        `Microphone error: ${err?.name || "Unknown"} - ${err?.message || "No details"}`,
      );
      return;
    }

    // Set loading state
    setLoading(true);

    try {
      if (verifiedPhoneNumber && phoneNumber === verifiedPhoneNumber) {
        // Start the call if already verified
        await startCall();
        return;
      }

      // Send verification code again if needed
      if (verificationStatus === undefined) {
        await onSendVerification();
      }

      // Set to check verification status
      else if (verificationStatus != "max_attempts_reached") {
        await onCheckVerification();
      }
    } catch (error) {
      console.error("Error in button onclick handler:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      // Clear loading state
      setLoading(false);
    }
  }, [
    verificationStatus,
    onSendVerification,
    onCheckVerification,
    phoneNumber,
    startCall,
    verifiedPhoneNumber,
    requestMicrophonePermission,
  ]);

  // Determine if button is disabled
  const buttonDisabled = useMemo(() => {
    // No phone number entered
    return (
      !phoneNumber ||
      // Loading state
      loading ||
      // Max attempts reached
      verificationStatus === "max_attempts_reached" ||
      // Verification terminal state
      (verificationStatus &&
        TerminalVerificationStatus.options.includes(
          verificationStatus as any,
        )) ||
      // Verification in progress but code not complete
      (verificationStatus &&
        verificationStatus != "approved" &&
        (!verificationCode || verificationCode.length < codeLength))
    );
  }, [phoneNumber, loading, verificationStatus, verificationCode, codeLength]);

  // Add event listener for Enter key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" && !event.repeat && !buttonDisabled) {
        buttonOnclick();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [buttonOnclick, buttonDisabled]);

  return (
    <div
      {...divProps}
      className={cn(
        "align-center flex max-h-full w-full justify-center rounded-4xl",
        className,
      )}
    >
      <section
        className={cn(
          "relative flex h-full max-w-[40ch] min-w-0 flex-col items-stretch justify-center gap-6 p-4 text-center min-[600px]:gap-16 min-[600px]:p-8",
        )}
      >
        <h3 className="text-left font-roboto text-[1.5rem] leading-[1.1] font-medium tracking-tighter">
          Experience our Voice AI Agent in action. Start a live conversation and
          challenge it with any question or scenario.
        </h3>
        <div className="flex flex-col items-center justify-center gap-4">
          <PhoneInput
            onChange={setPhoneNumber}
            value={phoneNumber}
            defaultCountry="IL"
            international
            placeholder="Enter your phone number"
            className="w-full"
          />

          {verificationStatus && verificationCodeComponent}

          <Button
            variant="default"
            size="lg"
            onClick={buttonOnclick}
            className="w-full font-mono"
            disabled={buttonDisabled}
          >
            {loading ? <LoadingPlaceholder text="Loading..." /> : buttonText}
          </Button>
        </div>
      </section>
    </div>
  );
}
