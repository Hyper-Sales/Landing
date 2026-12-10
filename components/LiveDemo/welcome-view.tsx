import { useSessionContext } from "@livekit/components-react";
import { useTranslations } from "next-intl";
import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toast } from "sonner";

import { LoadingPlaceholder } from "../ui/Loading";
import { LiveDemoContext } from "@/components/LiveDemo/contexts/LiveDemo";
import { Button } from "@/components/ui/button";
import { PhoneInput } from "@/components/ui/phone-input";
import { useVerification } from "@/hooks/useVerification";
import { jsxText } from "@/i18n/jsx-text";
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
  /**
   * Who the visitor talks to, in "Experience our <agentLabel> in action."
   * When it changes, only these words fade over.
   */
  agentLabel?: string;
}

export default function WelcomeView({
  widgetId,
  agentLabel,
  className,
  ...divProps
}: React.ComponentProps<"div"> & WelcomeViewProps) {
  const t = useTranslations("LiveDemo");
  const label = agentLabel ?? t("defaultAgent");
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
      toast.error(t("errors.noPhone"));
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
      toast.error(t("errors.startFailed"));
    }
  }, [phoneNumber, onStartCall, widgetId, t]);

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
      return t("verifyCode");
    } else {
      return t("start");
    }
  }, [verificationStatus, t]);

  // Set button onclick handler
  const buttonOnclick = useCallback(async () => {
    // Check phone number
    if (!phoneNumber) {
      toast.error(t("errors.noPhone"));
      return;
    }

    // Request microphone permission immediately in the click handler
    try {
      await requestMicrophonePermission();
    } catch (err) {
      const { name, message } = (err ?? {}) as {
        name?: string;
        message?: string;
      };
      console.error("Microphone permission denied:", err);
      console.error("Error name:", name);
      console.error("Error message:", message);
      toast.error(
        t("errors.mic", {
          name: name || t("errors.unknown"),
          message: message || t("errors.noDetails"),
        }),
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
      toast.error(t("errors.generic"));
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
    t,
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
        TerminalVerificationStatus.safeParse(verificationStatus).success) ||
      // Verification in progress but code not complete
      (verificationStatus &&
        verificationStatus != "approved" &&
        (!verificationCode || verificationCode.length < codeLength))
    );
  }, [phoneNumber, loading, verificationStatus, verificationCode, codeLength]);

  // Add event listener for Enter key press
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Enter" || event.repeat || buttonDisabled) return;
      const target = event.target;
      if (target instanceof Element) {
        // Enter already clicks a focused button or link.
        if (target.closest("button, a, [role=button]")) return;
        // Another field on the page (the hero's prompt, the country search).
        if (
          !sectionRef.current?.contains(target) &&
          target.closest("input, textarea, select, [contenteditable]")
        )
          return;
      }
      buttonOnclick();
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
        ref={sectionRef}
        className={cn(
          "relative flex h-full max-w-[40ch] min-w-0 flex-col items-stretch justify-center gap-6 p-4 text-center min-[600px]:gap-16 min-[600px]:p-8",
        )}
      >
        <h3 className="text-start font-roboto text-[1.5rem] leading-[1.1] font-medium tracking-tighter">
          {jsxText((v) => t.rich("intro", v), {
            // A new key restarts the fade when the agent changes (inside a
            // fragment: the translator sets the key of what it is given).
            agent: () => (
              <>
                <span
                  key={label}
                  className="animate-[fade-in_250ms_ease-out] motion-reduce:animate-none"
                >
                  {label}
                </span>
              </>
            ),
          })}
        </h3>
        <div className="flex flex-col items-center justify-center gap-4">
          <PhoneInput
            onChange={setPhoneNumber}
            value={phoneNumber}
            defaultCountry="IL"
            international
            placeholder={t("phonePlaceholder")}
            className="w-full"
          />

          {verificationStatus && verificationCodeComponent}

          <Button
            // The homepage's feather pen points here (components/home/PenGuide.tsx).
            data-pen="start"
            variant="default"
            size="lg"
            onClick={buttonOnclick}
            className="w-full font-mono"
            disabled={buttonDisabled}
          >
            {loading ? <LoadingPlaceholder text={t("loading")} /> : buttonText}
          </Button>
        </div>
      </section>
    </div>
  );
}
