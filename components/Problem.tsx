"use client";
import {
	type MotionValue,
	motion,
	useScroll,
	useTransform,
} from "motion/react";
import { useRef } from "react";

const ELEMENT_HEIGHT = 1; // Multiplied by 100 for "dvh"
const DISABLED = ELEMENT_HEIGHT === 1;

// ─── Word Component ───────────────────────────────────────────────
// Each word gets a `range` like [0.1, 0.2] — its personal slice of
// the scroll progress. useTransform maps that range → opacity 0..1.
function Word({
	children,
	progress,
	range,
	isMedium,
	addBreakBefore,
}: {
	children: string;
	progress: MotionValue<number>;
	range: [number, number];
	isMedium?: boolean;
	addBreakBefore?: boolean;
}) {
	const opacity = useTransform(progress, (v) =>
		Math.min(1, Math.max(0, (v - range[0]) / (range[1] - range[0]))),
	);

	if (DISABLED) {
		return (
			<>
				{addBreakBefore && <div className="h-10 w-full" />}
				<span
					className={`relative mr-1.5 md:mr-2 lg:mr-3 mt-1.5 md:mt-2 lg:mt-3 inline-block ${isMedium ? "font-medium tracking-tighter" : ""}`}
				>
					<span className="text-black/20">{children}</span>

					<motion.span
						className="absolute inset-0 text-black"
						style={{ opacity: 1 }}
					>
						{children}
					</motion.span>
				</span>
			</>
		);
	}

	return (
		<>
			{addBreakBefore && <div className="h-10 w-full" />}
			<span
				className={`relative mr-1.5 md:mr-2 lg:mr-3 mt-1.5 md:mt-2 lg:mt-3 inline-block ${isMedium ? "font-medium tracking-tighter" : ""}`}
			>
				<span className="text-black/20">{children}</span>

				<motion.span
					className="absolute inset-0 text-black"
					style={{ opacity }}
				>
					{children}
				</motion.span>
			</span>
		</>
	);
}

// ─── Main Component ───────────────────────────────────────────────
export default function Problem() {
	const paragraph =
		"Whether it's a customer support call at midnight, a lead that came in on a Sunday - most businesses simply can't keep up. Your AI agent never misses.";

	const container = useRef<HTMLDivElement>(null);

	const { scrollYProgress } = useScroll({
		target: container,
		offset: ["start start", "end end"],
	});

	const words = paragraph.split(" ");
	const lastSentenceStart = words.indexOf("Your");

	return (
		<div ref={container} className={`w-full h-[${ELEMENT_HEIGHT * 100}dvh]`}>
			<div className="sticky top-0 h-dvh flex flex-col items-center justify-center page-width">
				<div className="text-4xl leading-[1.35] sm:text-4xl md:text-5xl lg:text-6xl font-light text-justify tracking-tighter justify-center text-black px-4 sm:px-6 md:px-0">
					{words.map((word, i) => {
						const start = i / words.length;
						const end = start + 1 / words.length;
						const isMedium = i >= lastSentenceStart;
						const addBreakBefore = i === lastSentenceStart;

						return (
							<Word
								key={i}
								progress={scrollYProgress}
								range={[start, end]}
								isMedium={isMedium}
								addBreakBefore={addBreakBefore}
							>
								{word}
							</Word>
						);
					})}
				</div>
			</div>
		</div>
	);
}
