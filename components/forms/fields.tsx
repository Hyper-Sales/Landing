"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";

import { ChevronDown, Loader2 } from "lucide-react";

import { HONEYPOT_FIELD, STARTED_AT_FIELD } from "@/lib/applications/spam";
import { cn } from "@/lib/utils";

import type { Option } from "@/lib/applications/options";

const INPUT =
  "w-full rounded-xl border bg-white px-3.5 py-2.5 font-sans text-base text-foreground sm:text-[15px] transition-[border-color,box-shadow] placeholder:text-prose-muted/60 focus:outline-none focus:ring-4";
const INPUT_OK =
  "border-border focus:border-brand-blue focus:ring-brand-blue/10";
const INPUT_ERR = "border-red-400 focus:border-red-500 focus:ring-red-500/10";

type ShellProps = {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  /** Use a fieldset/legend, for groups of radios or checkboxes. */
  group?: boolean;
  children: React.ReactNode;
};

/** Label, hint and error around any control, wired up for screen readers. */
export function Field({
  id,
  label,
  optional,
  hint,
  error,
  className,
  group,
  children,
}: ShellProps) {
  const t = useTranslations("Programs.fields");
  const Wrapper = group ? "fieldset" : "div";
  const Label = group ? "legend" : "label";

  return (
    <Wrapper className={cn("min-w-0", className)}>
      <Label
        {...(group ? {} : { htmlFor: id })}
        className="mb-1.5 flex items-baseline gap-2 font-sans text-[13.5px] font-medium tracking-tight text-foreground"
      >
        {label}
        {optional ? (
          <span className="text-[12px] font-normal text-prose-muted">
            {t("optional")}
          </span>
        ) : null}
      </Label>
      {children}
      {/* Hints sit under the control, not between label and control, so
          inputs side by side in a grid stay aligned whether or not one
          of them has a hint. */}
      {hint ? (
        <p
          id={`${id}-hint`}
          className="mt-1.5 font-sans text-[12.5px] text-prose-muted"
        >
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-1.5 font-sans text-[12.5px] text-red-600"
        >
          {error}
        </p>
      ) : null}
    </Wrapper>
  );
}

function describedBy(id: string, hint?: string, error?: string) {
  return (
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") ||
    undefined
  );
}

type TextProps = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel";
  /** Shows the "Optional" marker and, by default, drops `required`. */
  optional?: boolean;
  /**
   * Overrides the `required` attribute. Needed for fields that are hidden
   * in some states: a hidden required input blocks the whole form.
   */
  required?: boolean;
  hint?: string;
  error?: string;
  defaultValue?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
  className?: string;
};

export function TextField({
  name,
  label,
  type = "text",
  optional,
  required = !optional,
  hint,
  error,
  defaultValue,
  autoComplete,
  inputMode,
  placeholder,
  className,
}: TextProps) {
  const id = `f-${name}`;
  return (
    <Field
      id={id}
      label={label}
      optional={optional}
      hint={hint}
      error={error}
      className={className}
    >
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(INPUT, error ? INPUT_ERR : INPUT_OK)}
      />
    </Field>
  );
}

export function TextArea({
  name,
  label,
  optional,
  hint,
  error,
  defaultValue,
  placeholder,
  className,
}: Omit<TextProps, "type" | "autoComplete" | "inputMode" | "required">) {
  const id = `f-${name}`;
  return (
    <Field
      id={id}
      label={label}
      optional={optional}
      hint={hint}
      error={error}
      className={className}
    >
      <textarea
        id={id}
        name={name}
        rows={4}
        required={!optional}
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(INPUT, "resize-y", error ? INPUT_ERR : INPUT_OK)}
      />
    </Field>
  );
}

export function SelectField({
  name,
  label,
  options,
  optional,
  hint,
  error,
  defaultValue,
  className,
}: {
  name: string;
  label: string;
  options: readonly Option[];
  optional?: boolean;
  hint?: string;
  error?: string;
  defaultValue?: string;
  className?: string;
}) {
  const t = useTranslations("Programs.fields");
  const id = `f-${name}`;
  return (
    <Field
      id={id}
      label={label}
      optional={optional}
      hint={hint}
      error={error}
      className={className}
    >
      <div className="relative">
        {/* Keyed on the echoed value: React applies a changed defaultValue
            to inputs and textareas but not to a select, so without a
            remount the form reset after a failed submit would drop the
            choice back to "Choose one". */}
        <select
          key={defaultValue ?? ""}
          id={id}
          name={name}
          required={!optional}
          defaultValue={defaultValue ?? ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={cn(
            INPUT,
            "appearance-none pe-10",
            error ? INPUT_ERR : INPUT_OK,
          )}
        >
          <option value="" disabled>
            {t("chooseOne")}
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2 text-prose-muted"
        />
      </div>
    </Field>
  );
}

const PILL =
  "relative inline-flex cursor-pointer items-center rounded-full border border-border bg-white px-3.5 py-2 font-sans text-[13.5px] text-foreground transition-colors select-none hover:border-brand-blue/40 peer-checked:border-brand-blue peer-checked:bg-brand-blue/[0.06] peer-checked:text-brand-blue peer-focus-visible:ring-4 peer-focus-visible:ring-brand-blue/15 after:absolute after:inset-x-0 after:-inset-y-1 after:content-['']";

/** Multiple choice shown as pills. "At least one" is enforced on the server. */
export function CheckboxPills({
  name,
  label,
  options,
  hint,
  error,
  defaultValues = [],
  className,
}: {
  name: string;
  label: string;
  options: readonly Option[];
  hint?: string;
  error?: string;
  defaultValues?: string[];
  className?: string;
}) {
  const id = `f-${name}`;
  return (
    <Field
      id={id}
      label={label}
      hint={hint}
      error={error}
      className={className}
      group
    >
      <div
        className="flex flex-wrap gap-2"
        aria-describedby={describedBy(id, hint, error)}
      >
        {options.map((o) => (
          <label key={o.value}>
            <input
              type="checkbox"
              name={name}
              value={o.value}
              defaultChecked={defaultValues.includes(o.value)}
              className="peer sr-only"
            />
            <span className={PILL}>{o.label}</span>
          </label>
        ))}
      </div>
    </Field>
  );
}

export function SubmitButton({ children }: { children: React.ReactNode }) {
  const t = useTranslations("Programs.fields");
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 font-sans text-[15px] font-medium tracking-tight text-white transition-colors hover:bg-[var(--brand-blue-hover)] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
    >
      {pending ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : null}
      {pending ? t("sending") : children}
    </button>
  );
}

/**
 * A field humans never see (bots fill it in) and the time the form was
 * opened (bots submit instantly). The timestamp is written straight to
 * the DOM rather than through state, since it never affects rendering.
 */
export function SpamTraps() {
  const t = useTranslations("Programs.fields");
  const startedAt = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="absolute -start-[10000px] h-px w-px overflow-hidden"
      >
        <label>
          {t("honeypot")}
          <input
            type="text"
            name={HONEYPOT_FIELD}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <input
        ref={startedAt}
        type="hidden"
        name={STARTED_AT_FIELD}
        defaultValue=""
      />
    </>
  );
}

export function FormAlert({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="alert"
      tabIndex={-1}
      className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 font-sans text-[13.5px] leading-relaxed text-red-700"
    >
      {children}
    </div>
  );
}
