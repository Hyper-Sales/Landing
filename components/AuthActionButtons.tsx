import { ArrowRight, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { cn } from "@/lib/utils";

interface CoolButtonHeaderProps {
  className?: string;
  text: string;
  url: string;
  colors?: {
    text: string;
    background: string;
  };
}

export function SignupButton({
  label,
  onClick,
  className,
  disabled,
  isLoading,
}: {
  label: string;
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
        "group relative inline-flex items-center justify-center gap-2",
        "cursor-pointer rounded-full border border-stone-500 bg-blue-700 px-6 py-3 hover:bg-blue-600",
        "font-sans font-semibold text-white no-underline",
        "transition-all duration-200 ease-out",
        "active:scale-98 disabled:cursor-not-allowed disabled:opacity-70",
        className,
      )}
    >
      <span className="relative flex items-center gap-2">
        {label}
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

export function LoginButton({
  className,
  text,
  url,
  colors = {
    text: "#1447e6",
    background: "#ffffff",
  },
}: CoolButtonHeaderProps) {
  const router = useRouter();
  const [isHovered, setisHovered] = useState<boolean>(false);

  function routeToLogin() {
    router.push(url);
  }

  return (
    <motion.button
      suppressHydrationWarning
      onPointerEnter={(e) => e.pointerType === "mouse" && setisHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setisHovered(false)}
      onClick={routeToLogin}
      className={cn(
        "relative cursor-pointer overflow-hidden rounded-full border-[1.5px] px-5 py-2.5 font-untitled-sans text-[15px] font-medium tracking-tight no-underline backdrop-blur-md active:scale-97",
        "flex flex-row items-center",
        "bg-white/70",
        className,
      )}
      style={{
        borderColor: colors.text,
        color: colors.text,
      }}
    >
      <motion.span
        className="relative z-10"
        animate={{
          color: isHovered ? colors.background : colors.text,
        }}
        transition={{ duration: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
      >
        {text}
      </motion.span>
      <motion.div
        className="absolute -bottom-5 left-1/2 z-0 h-5 w-5 -translate-x-1/2 rounded-full"
        style={{ backgroundColor: colors.text }}
        animate={{ scale: isHovered ? 10 : 0 }}
        transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
      />
    </motion.button>
  );
}
