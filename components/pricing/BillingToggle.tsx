import { motion } from "motion/react";

export function BillingToggle({
	billingCycle,
	setBillingCycle,
}: {
	billingCycle: "Monthly" | "Anually";
	setBillingCycle: (cycle: "Monthly" | "Anually") => void;
}) {
	return (
		<div className="flex items-center bg-gray-100 p-1 rounded-full shadow-inner border border-gray-200">
			{(["Monthly", "Anually"] as const).map((option) => (
				<button
					key={option}
					onClick={() => setBillingCycle(option)}
					className={`relative px-6 py-2 text-sm font-medium rounded-full transition-colors duration-200 z-10 ${
						billingCycle === option
							? "text-gray-900"
							: "text-gray-500 hover:text-gray-700"
					}`}
				>
					{billingCycle === option && (
						<motion.div
							layoutId="billing-toggle"
							className="absolute inset-0 bg-white rounded-full shadow-sm border border-gray-200/50"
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
