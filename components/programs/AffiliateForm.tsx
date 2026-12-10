"use client";

import { useMessages, useTranslations } from "next-intl";
import { useActionState, useEffect, useRef } from "react";

import {
  CheckboxPills,
  FormAlert,
  SpamTraps,
  SubmitButton,
  TextField,
} from "@/components/forms/fields";
import { FormSuccess } from "@/components/programs/FormSuccess";
import { submitAffiliate } from "@/lib/applications/actions";
import { PROMOTION_CHANNELS, withLabels } from "@/lib/applications/options";
import { INITIAL_STATE } from "@/lib/applications/schemas";
import { PARTNERS_EMAIL } from "@/lib/constants";

import { useErrorText } from "./useErrorText";

export function AffiliateForm() {
  const t = useTranslations("Programs");
  const { form } = useMessages().Programs;
  const errorText = useErrorText();
  const [state, action] = useActionState(submitAffiliate, INITIAL_STATE);
  const formRef = useRef<HTMLFormElement>(null);

  // On a phone the error is a screen above Submit: move focus (and the view) to it.
  useEffect(() => {
    if (state.status !== "error") return;
    const el = formRef.current;
    (
      el?.querySelector<HTMLElement>('[aria-invalid="true"]') ??
      el?.querySelector<HTMLElement>('[role="alert"]')
    )?.focus();
  }, [state]);

  if (state.status === "success") {
    const phone = state.values?.phone;
    return (
      <FormSuccess title={t("form.successTitle")}>
        {phone
          ? t("form.affiliateSuccessPhone", { phone: String(phone) })
          : t("form.affiliateSuccess")}
      </FormSuccess>
    );
  }

  const v = state.values ?? {};
  const str = (k: string) =>
    typeof v[k] === "string" ? (v[k] as string) : undefined;
  const err = (k: string) => errorText(state.fieldErrors?.[k]?.[0]);

  return (
    <form ref={formRef} action={action} className="relative space-y-5">
      <SpamTraps />

      {state.status === "error" && state.message ? (
        <FormAlert>
          {t(`errors.${state.message}`, { email: PARTNERS_EMAIL })}
        </FormAlert>
      ) : null}

      <TextField
        name="fullName"
        label={t("form.fullName")}
        autoComplete="name"
        defaultValue={str("fullName")}
        error={err("fullName")}
      />
      <TextField
        name="email"
        label={t("form.email")}
        type="email"
        autoComplete="email"
        defaultValue={str("email")}
        error={err("email")}
      />
      <TextField
        name="phone"
        label={t("form.phone")}
        type="tel"
        autoComplete="tel"
        hint={t("form.affiliatePhoneHint")}
        placeholder={t("form.phonePlaceholder")}
        defaultValue={str("phone")}
        error={err("phone")}
      />
      <TextField
        name="company"
        label={t("form.company")}
        optional
        autoComplete="organization"
        defaultValue={str("company")}
        error={err("company")}
      />
      <TextField
        name="website"
        label={t("form.affiliateWebsite")}
        inputMode="url"
        autoComplete="url"
        hint={t("form.affiliateWebsiteHint")}
        placeholder={t("form.affiliateWebsitePlaceholder")}
        defaultValue={str("website")}
        error={err("website")}
      />
      <CheckboxPills
        name="channels"
        label={t("form.channelsLabel")}
        options={withLabels(PROMOTION_CHANNELS, form.channels)}
        defaultValues={Array.isArray(v.channels) ? v.channels : []}
        error={err("channels")}
      />

      <div className="space-y-3 pt-2">
        <SubmitButton>{t("form.submit")}</SubmitButton>
        <p className="font-sans text-[12.5px] leading-relaxed text-prose-muted">
          {t("form.consent")}
        </p>
      </div>
    </form>
  );
}
