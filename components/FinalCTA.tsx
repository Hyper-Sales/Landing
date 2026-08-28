"use client";

import gsap from "gsap";
import { Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { DotPattern } from "@/components/ui/dot-pattern";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { PrimaryButton } from "./PrimaryButton";
import { SectionDescription } from "./SectionDescription";
import { SectionHeading } from "./SectionHeading";
import { toast } from "sonner";

function MarqueeItemBlue() {
	return (
		<span className="flex items-center flex-row px-4 sm:px-6 md:px-10 shrink-0">
			<span className="text-[3rem] sm:text-[5rem] md:text-[6rem] lg:text-[8rem] xl:text-[8.5rem] text-blue-600 font-sans font-medium whitespace-nowrap leading-none">
				+972 53-7190123
			</span>

			<Phone className="size-12 sm:size-24 md:size-28 lg:size-32 ml-10 text-blue-700 shrink-0" />
		</span>
	);
}

/** Shared cursor-follower logic. Returns cleanup fn. */
function setupCursor(
	container: HTMLDivElement,
	cursor: HTMLDivElement,
	withWobble: boolean,
) {
	gsap.set(cursor, { scale: 0, opacity: 0 });

	// quickTo caches the tween internally — no new tween created per mousemove
	const quickX = gsap.quickTo(cursor, "x", {
		duration: 0.35,
		ease: "power2.out",
	});
	const quickY = gsap.quickTo(cursor, "y", {
		duration: 0.35,
		ease: "power2.out",
	});

	// Cache rect; only invalidate on resize/scroll, not on every mousemove
	let rect = container.getBoundingClientRect();
	const refreshRect = () => {
		rect = container.getBoundingClientRect();
	};

	let rotation = -6;
	let wobbleTimeout: ReturnType<typeof setTimeout>;

	const onMove = (e: MouseEvent) => {
		quickX(e.clientX - rect.left);
		quickY(e.clientY - rect.top);

		if (withWobble) {
			clearTimeout(wobbleTimeout);
			rotation = rotation === -6 ? -4 : -6;
			gsap.to(cursor, { rotation, duration: 0.25, ease: "power1.inOut" });
			wobbleTimeout = setTimeout(() => {
				gsap.to(cursor, {
					rotation: -6,
					duration: 0.4,
					ease: "elastic.out(1, 0.4)",
				});
			}, 120);
		}
	};

	const onEnter = () => {
		rect = container.getBoundingClientRect(); // refresh on enter too
		rotation = -6;
		gsap.to(cursor, {
			scale: 1,
			opacity: 1,
			rotation,
			duration: 0.5,
			ease: "elastic.out(1, 0.55)",
		});
	};

	const onLeave = () => {
		gsap.to(cursor, {
			scale: 0,
			opacity: 0,
			duration: 0.3,
			ease: "back.in(1.5)",
		});
		clearTimeout(wobbleTimeout);
	};

	container.addEventListener("mouseenter", onEnter);
	container.addEventListener("mouseleave", onLeave);
	container.addEventListener("mousemove", onMove);
	window.addEventListener("resize", refreshRect, { passive: true });
	window.addEventListener("scroll", refreshRect, { passive: true });

	return () => {
		container.removeEventListener("mouseenter", onEnter);
		container.removeEventListener("mouseleave", onLeave);
		container.removeEventListener("mousemove", onMove);
		window.removeEventListener("resize", refreshRect);
		window.removeEventListener("scroll", refreshRect);
		clearTimeout(wobbleTimeout);
	};
}

export function FinalCTADot() {
	const isMobile = useIsMobile();
	const router = useRouter();
	const containerRef = useRef<HTMLDivElement>(null);
	const cursorRef = useRef<HTMLDivElement>(null);
	const [sectionRef, isIntersecting] = useIntersectionObserver({
		threshold: 0.1,
	});

	const animationState = isIntersecting ? "running" : "paused";

	useEffect(() => {
		const container = containerRef.current;
		const cursor = cursorRef.current;
		if (!container || !cursor) return;
		return setupCursor(container, cursor, false);
	}, []);

	async function makeCall() {
		if (isMobile) {
			window.open("tel:+972537190123", "_self");
		}
		await navigator.clipboard.writeText("+972537190123");
		toast.success("Phone number copied to clipboard!");
	}

	return (
		<div
			ref={sectionRef as React.RefObject<HTMLDivElement>}
			className="w-full  px-4 md:px-13 py-36 flex flex-col gap-8"
			id="final-cta"
		>
			<div className="flex flex-col items-center w-full mb-12">
				<SectionHeading className="mb-6">
					The <span className="text-blue-700">future</span> is here, call it.
				</SectionHeading>
				<SectionDescription className="max-w-2xl leading-relaxed mb-12">
					Experience our AI voice agent in action. Call the number below and see
					how it handles customer conversations like a real person.
				</SectionDescription>
				<PrimaryButton
					text="Call Me"
					onClick={makeCall}
					className="px-5 py-3 text-lg shadow-none"
				/>
			</div>

			<div
				ref={containerRef}
        className="cursor-pointer relative w-full h-[200px] sm:h-[350px] md:h-[400px] lg:h-[500px] overflow-hidden rounded-3xl flex items-center bg-neutral-100"
        onClick={makeCall}
			>
				<DotPattern
					width={28}
					height={28}
					cr={1.5}
					className="text-blue-400/30 z-0"
				/>

				{/* Cursor bubble */}
				<div
					ref={cursorRef}
					className="absolute z-20 rounded-2xl bg-blue-600 flex items-center justify-center text-center shadow-xl px-6 py-3"
          style={{ top: 0, left: 0, transform: "translate(-50%, -50%)" }}
				>
					<span className="text-white font-sans uppercase font-semibold text-sm leading-tight whitespace-nowrap">
						{isMobile ? "Call Me" : "Go to a quick demo"}
					</span>
				</div>

				{/* Marquee — same CSS-animation approach */}
				<div
					className={cn("relative z-10 flex flex-row", animationState)}
					style={{
						animation: "marquee 8s linear infinite",
						width: "max-content",
						willChange: "transform",
					}}
				>
					<MarqueeItemBlue />
					<MarqueeItemBlue />
					<MarqueeItemBlue />
				</div>
			</div>
		</div>
	);
}
