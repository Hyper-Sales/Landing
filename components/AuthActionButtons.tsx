import { cn } from "@/lib/utils";
import { ArrowRight, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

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
				`group inline-flex items-center justify-center gap-2 
                rounded-full bg-blue-700 hover:bg-blue-600 border border-stone-500 px-6 py-3 cursor-pointer 
                font-sans font-semibold text-white no-underline 
                transition-all duration-200 ease-out
                active:scale-98 disabled:opacity-70 disabled:cursor-not-allowed
                `,
				className,
			)}
		>
			{/* Subtle shine effect on hover */}
			<span className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full pointer-events-none rounded-full" />

			<span className="relative flex items-center gap-2">
				Sign Up
				{isLoading ? (
					<Loader2 size={16} className="animate-spin" />
				) : (
					<ArrowRight
						size={16}
						className="group-hover:translate-x-1 transition-transform"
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
			onMouseEnter={() => setisHovered(true)}
			onMouseLeave={() => setisHovered(false)}
			onClick={routeToLogin}
			className={cn(
				"relative overflow-hidden border-[1.5px] text-[15px] font-medium tracking-tight font-untitled-sans  px-5 py-2.5 rounded-full  no-underline cursor-pointer flex flex-row items-center active:scale-97 backdrop-blur-md",
				className,
			)}
			style={{
				borderColor: colors.text,
				backgroundColor: colors.background,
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
				className="absolute z-0 -translate-x-1/2 left-1/2 -bottom-5 h-5 w-5 rounded-full"
				style={{ backgroundColor: colors.text }}
				animate={{ scale: isHovered ? 10 : 0 }}
				transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
			/>
		</motion.button>
	);
}
