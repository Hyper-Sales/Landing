"use client";

import { Mail, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLocale, useMessages, useTranslations } from "next-intl";
import { useState, use, useEffect } from "react";

import { AnimatedLogo } from "@/components/AnimatedLogo/AnimatedLogo";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { clientEnv } from "@/lib/env";
import { contactSchema } from "@/lib/validations/contact";
import { emailService } from "@/services/email.service";

type PageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

/** What someone writes to us; the newsletter box doesn't count. */
const TEXT_FIELDS = [
  "firstName",
  "lastName",
  "email",
  "company",
  "phone",
  "message",
] as const;

export default function ContactUs({ searchParams }: PageProps) {
  const t = useTranslations("Contact");
  const validation = useMessages().Contact.validation;
  // The email API answers in English; Hebrew visitors get the Hebrew message.
  const hebrew = useLocale() === "he";
  const resolvedSearchParams = use(searchParams);
  const contentFromParams = (resolvedSearchParams?.content ||
    resolvedSearchParams?.message) as string | undefined;

  const defaultFormData = {
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",
    message: contentFromParams || "",
    newsletter: false,
  };

  const [formData, setFormData] = useState(defaultFormData);

  // The logo's door on the blue side opens for people reaching out: once
  // they start writing (and closes if they erase it all), and for good once
  // their message is sent. Otherwise it follows the pointer: open while
  // it's over the blue side, closed when it moves to the form. Touch screens
  // have no hover, so a tap toggles it (and a tap on the form closes it).
  const [pointerOpen, setPointerOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const startedWriting = TEXT_FIELDS.some(
    (field) => formData[field].trim() !== defaultFormData[field].trim(),
  );
  const doorOpen = startedWriting || sent || pointerOpen;

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (status === "success") {
      const timer = setTimeout(() => {
        setStatus("idle");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (status === "error") setStatus("idle");
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (checked: boolean) => {
    if (status === "error") setStatus("idle");
    setFormData((prev) => ({ ...prev, newsletter: checked }));
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    const parseResult = contactSchema(validation).safeParse(formData);
    if (!parseResult.success) {
      setErrorMessage(
        parseResult.error.issues[0]?.message || t("status.invalid"),
      );
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      await emailService.sendEmail(formData);
      setStatus("success");
      setSent(true);
      setFormData(defaultFormData);
    } catch (err) {
      setErrorMessage(
        err instanceof Error && !hebrew ? err.message : t("status.error"),
      );
      setStatus("error");
    }
  };

  return (
    <section className="relative w-full">
      <div className="grid min-h-screen lg:grid-cols-2">
        <div
          className="relative hidden bg-[#0D3897] lg:block"
          onPointerEnter={(e) =>
            e.pointerType === "mouse" && setPointerOpen(true)
          }
          onPointerLeave={(e) =>
            e.pointerType === "mouse" && setPointerOpen(false)
          }
          onPointerUp={(e) =>
            e.pointerType !== "mouse" && setPointerOpen((open) => !open)
          }
        >
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative flex h-full flex-col p-8 pt-32 text-white lg:p-12 lg:pt-36">
            <div className="flex flex-1 items-center justify-center py-10">
              <AnimatedLogo
                open={doorOpen}
                className="w-full max-w-[16rem] xl:max-w-[20rem]"
              />
            </div>
            <p className="mb-2 text-sm tracking-widest uppercase opacity-80 lg:text-base">
              {t("side.eyebrow")}
            </p>
            <h2 className="text-4xl font-medium tracking-tight lg:text-5xl xl:text-6xl">
              {t("side.title")}
            </h2>
          </div>
        </div>
        {/* Top padding clears the fixed header when the form fills the screen. */}
        <div
          className="flex flex-col justify-center px-6 pt-28 pb-20 md:px-12 md:pb-16 lg:px-16 lg:pt-32"
          onPointerDown={(e) =>
            e.pointerType !== "mouse" && setPointerOpen(false)
          }
        >
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 md:mb-10">
              <h1 className="mb-3 text-3xl font-medium tracking-tight sm:text-4xl md:mb-4 md:text-4xl">
                {t("title")}
              </h1>
              <p className="text-sm text-muted-foreground sm:text-base">
                {t("body")}
              </p>
            </div>
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:gap-8 md:mb-10">
              <a
                href={`mailto:${clientEnv.NEXT_PUBLIC_CONTACT_MAIL}`}
                className="group -my-2.5 flex items-center gap-2 py-2.5 text-sm whitespace-nowrap sm:text-sm"
              >
                <Mail
                  className="size-4 text-muted-foreground sm:size-5"
                  aria-hidden="true"
                />
                <span className="group-hover:underline">
                  {clientEnv.NEXT_PUBLIC_CONTACT_MAIL}
                </span>
              </a>
              <a
                href="tel:+972537190123"
                className="group -my-2.5 flex items-center gap-2 py-2.5 text-sm whitespace-nowrap sm:text-sm"
              >
                <Phone
                  className="size-4 text-muted-foreground sm:size-5"
                  aria-hidden="true"
                />
                <span
                  dir={hebrew ? "ltr" : undefined}
                  className="whitespace-nowrap group-hover:underline"
                >
                  +972 53 719 0123
                </span>
              </a>
            </div>
            <form onSubmit={handleSubmit}>
              <div
                data-slot="field-group"
                className="flex w-full flex-col gap-5"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex w-full flex-col gap-3">
                    <Label htmlFor="firstName">
                      {`${t("fields.firstName")} `}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="firstName"
                      placeholder={t("fields.firstNamePlaceholder")}
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      disabled={status === "loading"}
                    />
                  </div>
                  <div className="flex w-full flex-col gap-3">
                    <Label htmlFor="lastName">
                      {`${t("fields.lastName")} `}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="lastName"
                      placeholder={t("fields.lastNamePlaceholder")}
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      disabled={status === "loading"}
                    />
                  </div>
                  <div className="flex w-full flex-col gap-3">
                    <Label htmlFor="email">
                      {`${t("fields.email")} `}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="email"
                      placeholder={t("fields.emailPlaceholder")}
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={status === "loading"}
                    />
                  </div>
                  <div className="flex w-full flex-col gap-3">
                    <Label htmlFor="company">
                      {t("fields.company")}{" "}
                      <span className="font-normal text-muted-foreground">
                        {t("fields.optional")}
                      </span>
                    </Label>
                    <Input
                      id="company"
                      placeholder={t("fields.companyPlaceholder")}
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      disabled={status === "loading"}
                    />
                  </div>
                </div>
                <div className="flex w-full flex-col gap-3">
                  <Label htmlFor="phone">
                    {t("fields.phone")}{" "}
                    <span className="font-normal text-muted-foreground">
                      {t("fields.optional")}
                    </span>
                  </Label>
                  <Input
                    id="phone"
                    placeholder={t("fields.phonePlaceholder")}
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={status === "loading"}
                  />
                </div>
                <div className="flex w-full flex-col gap-3">
                  <Label htmlFor="message">
                    {`${t("fields.message")} `}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    name="message"
                    id="message"
                    placeholder={t("fields.messagePlaceholder")}
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={status === "loading"}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="newsletter"
                    name="newsletter"
                    className="relative after:absolute after:-inset-3 after:content-['']"
                    checked={formData.newsletter}
                    onCheckedChange={handleCheckboxChange}
                    disabled={status === "loading"}
                  />
                  <Label
                    htmlFor="newsletter"
                    className="cursor-pointer font-normal"
                  >
                    {t("fields.newsletter")}
                  </Label>
                </div>
                <div className="relative flex min-h-[24px] items-center">
                  <AnimatePresence mode="wait">
                    {status === "error" && (
                      <motion.p
                        key="error"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="absolute inset-0 text-sm font-medium text-destructive"
                      >
                        {errorMessage || t("status.error")}
                      </motion.p>
                    )}

                    {status === "success" && (
                      <motion.p
                        key="success"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="absolute inset-0 text-sm font-medium text-green-600"
                      >
                        {t("status.success")}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
                <PrimaryButton
                  text={
                    status === "loading"
                      ? t("status.sending")
                      : t("status.send")
                  }
                  className="mt-2 rounded-lg shadow-none"
                  type="submit"
                  disabled={status === "loading"}
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
