"use client";

import { useMessages, useTranslations } from "next-intl";
import { useActionState, useEffect, useRef } from "react";

import {
  FormAlert,
  SelectField,
  SpamTraps,
  SubmitButton,
  TextArea,
  TextField,
} from "@/components/forms/fields";
import { FormSuccess } from "@/components/programs/FormSuccess";
import { submitPartner } from "@/lib/applications/actions";
import { PARTNER_TYPES, withLabels } from "@/lib/applications/options";
import { INITIAL_STATE } from "@/lib/applications/schemas";
import { PARTNERS_EMAIL } from "@/lib/constants";

import { useErrorText } from "./useErrorText";

export function PartnerForm() {
  const t = useTranslations("Programs");
  const { form } = useMessages().Programs;
  const errorText = useErrorText();
  const [state, action] = useActionState(submitPartner, INITIAL_STATE);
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
    return (
      <FormSuccess title={t("form.successTitle")}>
        {t("form.partnerSuccess")}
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
        label={t("form.workEmail")}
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
        hint={t("form.partnerPhoneHint")}
        placeholder={t("form.phonePlaceholder")}
        defaultValue={str("phone")}
        error={err("phone")}
      />
      <TextField
        name="company"
        label={t("form.company")}
        autoComplete="organization"
        defaultValue={str("company")}
        error={err("company")}
      />
      <TextField
        name="website"
        label={t("form.partnerWebsite")}
        inputMode="url"
        autoComplete="url"
        placeholder={t("form.partnerWebsitePlaceholder")}
        defaultValue={str("website")}
        error={err("website")}
      />
      <SelectField
        name="partnerType"
        label={t("form.partnerTypeLabel")}
        options={withLabels(PARTNER_TYPES, form.partnerTypes)}
        defaultValue={str("partnerType")}
        error={err("partnerType")}
      />
      <TextArea
        name="notes"
        label={t("form.notes")}
        optional
        placeholder={t("form.notesPlaceholder")}
        defaultValue={str("notes")}
        error={err("notes")}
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
