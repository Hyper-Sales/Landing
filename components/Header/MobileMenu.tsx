"use client";
import { AnimatePresence, motion } from "motion/react";
import { legalLinks, menuItems, socialLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useCallback } from "react";
import { useRouter } from "next/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const actionButtons = [
  {
    label: "Log in",
    variant: "dark",
    href: "https://app.hyper-sales.com/login",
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
          className="fixed inset-0 z-15 bg-white flex flex-col px-6 py-6 min-h-screen box-border overflow-y-auto"
        >
          {/* Navigation List */}
          <div className="flex flex-col w-full mt-28 mb-16">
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
                className="flex justify-between items-center pt-3 pb-2 border-b border-stone-400 cursor-pointer"
              >
                <span className="text-[1.7rem] font-normal text-black tracking-tight">
                  {item.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-4 mb-12">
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
                  `text-xl font-normal tracking-tighter text-center py-4 rounded-xl border-none cursor-pointer capitalize bg-blue-600 shadow-sm  text-white
                `,
                  btn.variant === "light"
                    ? "bg-white text-blue-600 border border-blue-600"
                    : "",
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
              className="flex flex-col flex-1 gap-[10px]"
            >
              <span className="text-base mb-1">Social</span>
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base text-black font-normal no-underline tracking-tight"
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
              className="flex flex-col flex-1 gap-[10px]"
            >
              <span className="text-base mb-1">Legal</span>
              {legalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base text-black font-normal no-underline tracking-tight"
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
