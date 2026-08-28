"use client";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

import { legalLinks, menuItems, socialLinks } from "@/lib/constants";
import { clientEnv } from "@/lib/env";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const actionButtons = [
  {
    label: "Log in",
    variant: "light",
    href: `${clientEnv.NEXT_PUBLIC_APP_URL}/login`,
  },
  {
    label: "Sign up",
    variant: "dark",
    href: `${clientEnv.NEXT_PUBLIC_APP_URL}/signup`,
  },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const router = useRouter();
  const handleLinkClick = useCallback(
    (href: string) => {
      router.push(href);
      onClose();
    },
    [onClose, router],
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
          className="fixed inset-0 z-15 box-border flex min-h-screen flex-col overflow-y-auto bg-white px-6 py-6"
        >
          {/* Navigation List */}
          <div className="mt-28 mb-16 flex w-full flex-col">
            {menuItems.map((item, idx) => (
              <motion.div
                key={item.href}
                custom={idx}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: (i) => ({
                    opacity: 1,
                    y: 0,
                    transition: {
                      delay: 0.3 + i * 0.1,
                      duration: 0.5,
                      ease: "easeOut",
                    },
                  }),
                }}
                initial="hidden"
                animate="visible"
                onClick={() => handleLinkClick(item.href)}
                className="flex cursor-pointer items-center justify-between border-b border-stone-400 pt-3 pb-2"
              >
                <span className="text-[1.7rem] font-normal tracking-tight text-black">
                  {item.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mb-12 flex flex-col gap-4">
            {actionButtons.map((btn, idx) => (
              <motion.button
                key={btn.label}
                custom={menuItems.length + idx}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: (i) => ({
                    opacity: 1,
                    y: 0,
                    transition: {
                      delay: 0.3 + i * 0.1,
                      duration: 0.5,
                      ease: "easeOut",
                    },
                  }),
                }}
                initial="hidden"
                animate="visible"
                onClick={() => handleLinkClick(btn.href)}
                className={cn(
                  `cursor-pointer rounded-xl border border-solid py-4 text-center text-xl font-normal tracking-tighter capitalize`,
                  btn.variant === "light"
                    ? "border-blue-600 bg-white text-blue-600"
                    : "border-white bg-blue-600 text-white",
                )}
              >
                {btn.label}
              </motion.button>
            ))}
          </div>

          {/* Footer Links */}
          <div className="flex flex-row">
            <motion.div
              custom={menuItems.length + actionButtons.length}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: (i) => ({
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: 0.3 + i * 0.1,
                    duration: 0.5,
                    ease: "easeOut",
                  },
                }),
              }}
              initial="hidden"
              animate="visible"
              className="flex flex-1 flex-col gap-[10px]"
            >
              <span className="mb-1 text-base">Social</span>
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base font-normal tracking-tight text-black no-underline"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
            <motion.div
              custom={menuItems.length + actionButtons.length + 1}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: (i) => ({
                  opacity: 1,
                  y: 0,
                  transition: {
                    delay: 0.3 + i * 0.1,
                    duration: 0.5,
                    ease: "easeOut",
                  },
                }),
              }}
              initial="hidden"
              animate="visible"
              className="flex flex-1 flex-col gap-[10px]"
            >
              <span className="mb-1 text-base">Legal</span>
              {legalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base font-normal tracking-tight text-black no-underline"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
