import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionHeading({ children, className }: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        "text-center text-5xl leading-none font-medium tracking-tight sm:text-4xl md:text-5xl md:leading-tight lg:text-6xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}
