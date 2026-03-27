"use client";
import { Menu, X } from "lucide-react";
import {
	motion,
	useMotionValue,
	useMotionValueEvent,
	useScroll,
	useSpring,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { LoginButton, SignupButton } from "../AuthActionButtons";
import { DesktopNav } from "./DesktopNav";
import { clientEnv } from "@/lib/env";
import { MobileMenu } from "./MobileMenu";
import { useRouter } from "next/navigation";

interface MobileMenuBtnProps {
	isOpen: boolean;
	onToggle: () => void;
}

function MobileMenuBtn({ isOpen, onToggle }: MobileMenuBtnProps) {
	return (
		<button
			className="lg:hidden flex items-center justify-center w-10 h-10 z-20 rounded-full bg-white/70 backdrop-blur-md text-black hover:bg-white/90 transition-colors"
			onClick={onToggle}
			aria-label="Toggle menu"
		>
			{isOpen ? <X size={20} /> : <Menu size={20} />}
		</button>
	);
}

export function HeaderExperimental() {
	const isMobile = useIsMobile();

	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const { scrollY } = useScroll();

	const yOffset = useMotionValue(0);
	const prevY = useRef(0);

	const smoothY = useSpring(yOffset, {
		stiffness: 300,
		damping: 30,
		mass: 1,
	});

	useMotionValueEvent(scrollY, "change", (latest) => {
		const dy = latest - prevY.current;
		prevY.current = latest;

		if (isMobileMenuOpen) {
			yOffset.set(0);
			return;
		}

		if (latest <= 0) {
			yOffset.set(0);
			return;
		}

		const scrollSpeedMultiplier = 0.4;

		let newOffset = yOffset.get() - dy * scrollSpeedMultiplier;

		newOffset = Math.max(-100, Math.min(0, newOffset));

		yOffset.set(newOffset);
	});

	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth >= 1024) {
				setIsMobileMenuOpen(false);
			}
		};
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	const router = useRouter();

	return (
		<motion.header
			style={{ y: isMobile || isMobileMenuOpen ? 0 : smoothY }}
			className="fixed page-width top-0 left-0 right-0 z-50 flex items-center justify-between py-4"
		>
			<Link
				href="/"
				className="flex items-center gap-2 z-20 rounded-lg bg-[#262262] px-2 py-1.5 text-2xl tracking-tighter font-roboto font-medium cursor-pointer no-underline"
			>
				<Image
					src="/images/logos/logo.svg"
					alt="Hyper Sales Logo"
					width={24}
					height={24}
				/>
			</Link>

			<DesktopNav />

			<div className="flex items-center gap-0.5 sm:gap-4">
				<LoginButton
					className={isMobile ? "scale-85" : ""}
					text="Login"
					url={`${clientEnv.NEXT_PUBLIC_APP_URL}/login`}
				/>
				<SignupButton
					className={isMobile ? "scale-85" : ""}
					onClick={() => router.push(`${clientEnv.NEXT_PUBLIC_APP_URL}/signup`)}
				/>

				<MobileMenuBtn
					isOpen={isMobileMenuOpen}
					onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
				/>
			</div>

			<MobileMenu
				isOpen={isMobileMenuOpen}
				onClose={() => setIsMobileMenuOpen(false)}
			/>
		</motion.header>
	);
}
