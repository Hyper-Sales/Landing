import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useTranslations } from "next-intl";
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
  const t = useTranslations("LiveDemo.verification");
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
      toast.error(t("noPhone"));
      return;
    }
    if (resendCooldown > 0) {
      toast.error(t("wait", { seconds: resendCooldown }));
      return;
    }
    try {
      const { status } = await sendVerification({
        phone_number: phoneNumber,
        channel: "whatsapp",
      });
      if (status === "pending") {
        setVerificationStatus(status);
        setResendCooldown(RESEND_COOLDOWN_SECONDS);
      } else if (status !== "approved") {
        toast.error(t("sendFailed"));
      }
    } catch (error) {
      toast.error(t("sendFailed"));
      console.error(error);
    }
  }, [phoneNumber, resendCooldown, t]);

  const onCheckVerification = useCallback(async () => {
    if (!phoneNumber || !verificationCode) {
      toast.error(t("noCode"));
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
          toast.error(t("afterError"));
        }
      }
    } catch (error) {
      console.error(error);
      setVerificationStatus("failed");
    }
  }, [phoneNumber, verificationCode, onSuccess, t]);

  const verificationStatusText = useMemo(() => {
    switch (verificationStatus) {
      case "pending":
        return <p>{t("pending")}</p>;
      case "failed":
        return <p className="text-red-700">{t("failed")}</p>;
      case "max_attempts_reached":
        return <p className="text-red-700">{t("maxAttempts")}</p>;
      case "expired":
        return <p className="text-red-700">{t("expired")}</p>;
      case "deleted":
        return <p className="text-red-700">{t("deleted")}</p>;
      case "canceled":
        return <p className="text-red-700">{t("canceled")}</p>;
      case "approved":
        return <p className="text-green-700">{t("approved")}</p>;
      default:
        return "";
    }
  }, [verificationStatus, t]);

  const verificationCodeComponent = useMemo(
    () => (
      <div className="w-64 space-y-2">
        <button
          onClick={onSendVerification}
          className={`relative text-sm opacity-75 after:absolute after:-inset-x-3 after:-top-3 after:-bottom-2 after:content-[''] ${resendCooldown > 0 ? "cursor-not-allowed" : "cursor-pointer"}`}
          disabled={resendCooldown > 0}
        >
          {resendCooldown > 0
            ? t("resendIn", { seconds: resendCooldown })
            : t("resend")}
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
    [verificationStatusText, codeLength, resendCooldown, onSendVerification, t],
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
