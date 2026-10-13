"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { memo, useCallback, useMemo, useState } from "react";
import useMeasure from "react-use-measure";

import { JsonLd } from "@/components/JsonLd";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { faqJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface CustomAccordionProps {
  items: AccordionItem[];
  className?: string;
  itemClassName?: string;
  triggerClassName?: string;
  contentClassName?: string;
  defaultOpenIndex?: number | null;
}

interface AccordionItemComponentProps {
  item: AccordionItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  itemClassName?: string;
  triggerClassName?: string;
  contentClassName?: string;
}

const AccordionItemComponent = memo(function AccordionItemComponent({
  item,
  index,
  isOpen,
  onToggle,
  itemClassName,
  triggerClassName,
  contentClassName,
}: AccordionItemComponentProps) {
  const [measureRef, { height }] = useMeasure();
  const options = useMemo(
    () => ({
      threshold: 0.05,
      rootMargin: "0px",
    }),
    [],
  );
  const [intersectionRef, isIntersecting] = useIntersectionObserver(options);

  return (
    <motion.div
      ref={intersectionRef as React.RefObject<HTMLDivElement>}
      initial={{ opacity: 0, y: 30 }}
      animate={isIntersecting ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        duration: 0.3,
        delay: index * 0.05,
        ease: [0.5, 1, 0.89, 1],
      }}
      className={cn(
        "w-full overflow-hidden rounded-xl bg-[#f8f8f8] px-4 text-primary sm:px-6 md:px-10",
        itemClassName,
      )}
    >
      <button
        suppressHydrationWarning
        type="button"
        onClick={onToggle}
        className={cn(
          "flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-start text-base font-medium tracking-[-0.32px] sm:text-lg md:text-xl",
          triggerClassName,
        )}
        aria-expanded={isOpen}
      >
        {item.question}
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-300 sm:size-5",
            isOpen && "rotate-180",
          )}
        />
      </button>
      <motion.div
        animate={{ height: isOpen ? height || "auto" : 0 }}
        transition={{ duration: 0.25, ease: [0.165, 0.84, 0.44, 1] }}
        className="overflow-hidden"
      >
        <div ref={measureRef}>
          <AnimatePresence mode="popLayout">
            {isOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15, ease: [0.165, 0.84, 0.44, 1] }}
                className={cn(
                  "pb-4 text-sm text-muted-foreground sm:text-base",
                  contentClassName,
                )}
              >
                {item.answer}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
});

export function CustomAccordion({
  items,
  className,
  itemClassName,
  triggerClassName,
  contentClassName,
  defaultOpenIndex = null,
}: CustomAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  const handleToggle = useCallback((index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  }, []);

  return (
    <div className={cn("flex w-full flex-col space-y-6", className)}>
      {/* Every page's FAQ is this accordion, so it also tells search
          engines the questions and answers. */}
      <JsonLd data={faqJsonLd(items)} />
      {items.map((item, index) => (
        <AccordionItemComponent
          key={item.id}
          item={item}
          index={index}
          isOpen={openIndex === index}
          onToggle={() => handleToggle(index)}
          itemClassName={itemClassName}
          triggerClassName={triggerClassName}
          contentClassName={contentClassName}
        />
      ))}
    </div>
  );
}
