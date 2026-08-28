import { cn } from "@/lib/utils";

interface SectionDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionDescription({
  children,
  className,
}: SectionDescriptionProps) {
  return (
    <p
      className={cn(
        "max-w-3xl text-center font-sans text-xl font-normal text-stone-500/80 sm:text-xl md:text-2xl",
        className,
      )}
    >
      {children}
    </p>
  );
}
