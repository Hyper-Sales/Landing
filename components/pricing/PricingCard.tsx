"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

export type PricingCardProps = {
	title: string;
	description: string;
	price: string;
	period?: string;
	ctaText: string;
	ctaVariant?: "outline" | "filled";
	features: string[];
	variant?: "basic" | "primary" | "enterprise";
};

export function PricingCard({
	title,
	description,
	price,
	period,
	ctaText,
	ctaVariant = "outline",
	features,
	variant = "basic",
}: PricingCardProps) {
	const isPrimary = variant === "primary";
	const router = useRouter();

	const handleAction = () => {
		const message = `I would like to buy a ${title} subscription`;
		router.push(`/contact-us?message=${encodeURIComponent(message)}`);
	};

	return (
		<div
			className={cn(
				"flex flex-col p-6 md:p-8 rounded-xl border flex-1 relative transition-all duration-300",
				variant === "primary" &&
				"border-transparent bg-blue-700 text-white transform lg:-translate-y-4 md:scale-[1.02]",
				variant === "enterprise" && "border-slate-200 bg-slate-100 ",
				variant === "basic" && "border-slate-200 bg-white ",
			)}
		>
			{/* {badge && (
                <div className="absolute -top-4 right-8 bg-blue-500 text-white text-[13px] font-medium px-4 py-1.5 rounded-full shadow-md tracking-tight">
                    {badge}
                </div>
            )} */}

			<div className="mb-8">
				<h3
					className={cn(
						"text-2xl font-medium tracking-tight",
						isPrimary ? "text-white" : "text-slate-900",
					)}
				>
					{title}
				</h3>
				<p
					className={cn(
						"text-[15px] mt-3 min-h-[44px] leading-relaxed tracking-tight",
						isPrimary ? "text-blue-100" : "text-slate-600",
					)}
				>
					{description}
				</p>
			</div>

			<div className="mb-8 gap-1.5 flex flex-row justify-start items-end min-h-[80px]">
				<div className="flex items-baseline">
					<span
						className={cn(
							"text-4xl font-normal tracking-tight",
							isPrimary ? "text-white" : "text-slate-900",
						)}
					>
						{price}
					</span>
				</div>
				{period && (
					<span
						className={cn(
							"text-[15px] font-normal tracking-tight mt-1",
							isPrimary ? "text-blue-200" : "text-slate-500",
						)}
					>
						{period}
					</span>
				)}
			</div>
			<button
				onClick={handleAction}
				className={cn(
					"w-full py-3 px-4 cursor-pointer rounded-xl text-base font-extrabold tracking-tight transition-colors",
					ctaVariant === "filled"
						? isPrimary
							? "bg-white text-blue-800 hover:bg-gray-100 shadow-sm"
							: "bg-black text-white hover:bg-gray-800 shadow-sm"
						: isPrimary
							? "border border-white/30 hover:bg-white/10 text-white"
							: "border border-gray-300 hover:bg-gray-50 text-slate-900",
				)}
			>
				{ctaText}
			</button>

			<div className="mt-10 flex-1">
				<h4
					className={cn(
						"text-[13px] font-medium mb-6 tracking-tight uppercase",
						isPrimary ? "text-blue-200" : "text-slate-500",
					)}
				>
					Features
				</h4>
				<ul className="space-y-4">
					{features.map((item, i) => (
						<li
							key={i}
							className={cn(
								"flex items-start text-[15px] tracking-tight gap-3.5",
								isPrimary ? "text-white" : "text-slate-700",
							)}
						>
							<svg
								className={cn(
									"w-5 h-5 shrink-0 mt-0.5",
									isPrimary ? "text-white" : "text-slate-900",
								)}
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								strokeWidth={2}
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M5 13l4 4L19 7"
								/>
							</svg>
							<span className="leading-snug text-left font-normal">{item}</span>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}
