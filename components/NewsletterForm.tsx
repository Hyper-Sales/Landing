"use client";
import { ArrowRight, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { addToNewsletter } from "@/services/newsletter.service";

export function NewsletterForm({ formClassName }: { formClassName?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "error" | "success"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      setTimeout(() => {
        setStatus("idle");
        setErrorMessage("");
      }, 3000);
      return;
    }

    setStatus("loading");
    try {
      await addToNewsletter(email);

      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
      setEmail("");
    } catch (err) {
      console.error(err);
      setStatus("error");
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setErrorMessage(message);
      setTimeout(() => {
        setStatus("idle");
        setErrorMessage("");
      }, 3000);
    }
  };

  return (
    <div className="mt-4 flex w-full flex-col items-center justify-center gap-2 lg:items-start">
      <form
        onSubmit={handleSubmit}
        className={cn(
          "flex w-full max-w-sm items-center rounded-[3rem] border bg-secondary/50 p-1.5 shadow-md transition-all focus-within:ring-1",
          status === "error"
            ? "border-red-600 focus-within:border-red-600 focus-within:ring-red-600/40"
            : status === "success"
              ? "border-green-600 focus-within:border-green-600 focus-within:ring-green-600/40"
              : "border-border/50 focus-within:border-blue-600 focus-within:ring-primary/40",
          formClassName,
        )}
      >
        <Input
          type="email"
          placeholder="Your Email"
          className="min-w-0 flex-1 border-none bg-transparent px-4 text-base shadow-none outline-none placeholder:text-base placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 dark:bg-transparent"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "loading"}
        />
        <JoinNewsletterBtn
          disabled={status === "loading"}
          isLoading={status === "loading"}
        />
      </form>
      <div className="mt-2 h-4">
        <AnimatePresence mode="wait">
          {status === "error" && errorMessage && (
            <motion.p
              key="error"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="px-2 text-sm font-medium text-red-500"
            >
              {errorMessage}
            </motion.p>
          )}
          {status === "success" && (
            <motion.p
              key="success"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="px-2 text-sm font-medium text-green-500"
            >
              Successfully joined the newsletter!
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function JoinNewsletterBtn({
  onClick,
  className,
  disabled,
  isLoading,
}: {
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  isLoading?: boolean;
}) {
  return (
    <button
      suppressHydrationWarning
      onClick={onClick}
      disabled={disabled}
      className={cn(
        `group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-stone-500 bg-blue-700 px-6 py-3 font-sans font-semibold text-white no-underline transition-all duration-200 ease-out hover:bg-blue-600 active:scale-98 disabled:cursor-not-allowed disabled:opacity-70`,
        className,
      )}
    >
      {/* Subtle shine effect on hover */}
      <span className="pointer-events-none absolute inset-0 h-full w-full -translate-x-full rounded-full bg-linear-to-r from-transparent via-white/10 to-transparent" />

      <span className="relative flex items-center gap-2">
        Join Newsletter
        {isLoading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        )}
      </span>
    </button>
  );
}
