import { motion } from "motion/react";

export function BillingToggle({
  billingCycle,
  setBillingCycle,
}: {
  billingCycle: "Monthly" | "Anually";
  setBillingCycle: (cycle: "Monthly" | "Anually") => void;
}) {
  return (
    <div className="flex items-center rounded-full border border-gray-200 bg-gray-100 p-1 shadow-inner">
      {(["Monthly", "Anually"] as const).map((option) => (
        <button
          key={option}
          onClick={() => setBillingCycle(option)}
          className={`relative z-10 rounded-full px-6 py-2 text-sm font-medium transition-colors duration-200 ${
            billingCycle === option
              ? "text-gray-900"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          {billingCycle === option && (
            <motion.div
              layoutId="billing-toggle"
              className="absolute inset-0 rounded-full border border-gray-200/50 bg-white shadow-sm"
              style={{ zIndex: -1 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          {option}
        </button>
      ))}
    </div>
  );
}
