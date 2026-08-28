import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import z from "zod";

import {
  checkVerification,
  sendVerification,
} from "@/app/api/verification/utils";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { VerificationStatus } from "@/models/Verification";

const RESEND_COOLDOWN_SECONDS = 60;

export function useVerification({
  phoneNumber,
  onSuccess,
  codeLength = 6,
}: {
  phoneNumber: string | undefined;
  onSuccess: () => void | Promise<void>;
  codeLength?: number;
}) {
  const [verificationCode, setVerificationCode] = useState<string>();
  const [verificationStatus, setVerificationStatus] =
    useState<z.infer<typeof VerificationStatus>>();
  const [resendCooldown, setResendCooldown] = useState<number>(0);

  // Reset verification state when phone number changes
  useEffect(() => {
    const reset = () => {
      setVerificationCode(undefined);
      setVerificationStatus(undefined);
      setResendCooldown(0);
    };
    reset();
  }, [phoneNumber]);

  // Cooldown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const onSendVerification = useCallback(async () => {
    if (!phoneNumber) {
      toast.error("Please enter a phone number");
      return;
    }
    if (resendCooldown > 0) {
      toast.error(`Please wait ${resendCooldown} seconds before resending`);
      return;
    }
    try {
      const { status } = await sendVerification({ phone_number: phoneNumber });
      if (status === "pending") {
        setVerificationStatus(status);
        setResendCooldown(RESEND_COOLDOWN_SECONDS);
      } else if (status !== "approved") {
        toast.error("Failed to send verification code");
      }
    } catch (error) {
      toast.error("Failed to send verification code");
      console.error(error);
    }
  }, [phoneNumber, resendCooldown]);

  const onCheckVerification = useCallback(async () => {
    if (!phoneNumber || !verificationCode) {
      toast.error("Please enter a phone number and verification code");
      return;
    }
    try {
      const { status, valid } = await checkVerification({
        phone_number: phoneNumber,
        code: verificationCode,
      });
      setVerificationStatus(valid ? status : "failed");

      // Call onSuccess if approved
      if (status === "approved") {
        try {
          await onSuccess();
        } catch (error) {
          console.error("Error in onSuccess callback:", error);
          toast.error("An error occurred after verification.");
        }
      }
    } catch (error) {
      console.error(error);
      setVerificationStatus("failed");
    }
  }, [phoneNumber, verificationCode, onSuccess]);

  const verificationStatusText = useMemo(() => {
    switch (verificationStatus) {
      case "pending":
        return <p>Verify your phone number.</p>;
      case "failed":
        return (
          <p className="text-red-700">Verification failed. Please try again.</p>
        );
      case "max_attempts_reached":
        return (
          <p className="text-red-700">
            Maximum attempts reached. Please try again later.
          </p>
        );
      case "expired":
        return (
          <p className="text-red-700">
            Verification expired. Please try again.
          </p>
        );
      case "deleted":
        return <p className="text-red-700">Verification deleted.</p>;
      case "canceled":
        return <p className="text-red-700">Verification cancelled.</p>;
      case "approved":
        return <p className="text-green-700">Verification successful.</p>;
      default:
        return "";
    }
  }, [verificationStatus]);

  const verificationCodeComponent = useMemo(
    () => (
      <div className="w-64 space-y-2">
        <button
          onClick={onSendVerification}
          className={`text-sm opacity-75 ${resendCooldown > 0 ? "cursor-not-allowed" : "cursor-pointer"}`}
          disabled={resendCooldown > 0}
        >
          {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend code"}
        </button>
        <InputOTP
          className="w-full"
          maxLength={codeLength}
          pattern={REGEXP_ONLY_DIGITS}
          onChange={(value) => setVerificationCode(value)}
        >
          <InputOTPGroup className="flex w-full justify-between">
            {Array.from({ length: codeLength }, (_, index) => (
              <InputOTPSlot className="flex-1" index={index} key={index} />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <div className="text-center text-sm">{verificationStatusText}</div>
      </div>
    ),
    [verificationStatusText, codeLength, resendCooldown, onSendVerification],
  );

  return {
    verificationCode,
    verificationStatus,
    resendCooldown,
    onSendVerification,
    onCheckVerification,
    verificationCodeComponent,
  };
}
