import gsap from "gsap";
import type React from "react";
import { useEffect, useRef } from "react";

export function RoundedButton({
	children,
	backgroundColor = "#455CE9",
	...attributes
}: {
	children: React.ReactNode;
	backgroundColor?: string;
	attributes?: React.HTMLAttributes<HTMLDivElement>;
}) {
	const circle = useRef<HTMLDivElement>(null);
	const timeline = useRef<gsap.core.Timeline | null>(null);
	const timeoutId = useRef<NodeJS.Timeout | null>(null);

	useEffect(() => {
		timeline.current = gsap.timeline({ paused: true });
		timeline.current
			.to(
				circle.current,
				{ top: "-25%", width: "150%", duration: 0.4, ease: "power3.in" },
				"enter",
			)
			.to(
				circle.current,
				{ top: "-150%", width: "125%", duration: 0.25 },
				"exit",
			);
	}, []);

	const manageMouseEnter = () => {
		if (timeoutId.current) clearTimeout(timeoutId.current);
		timeline.current?.tweenFromTo("enter", "exit");
	};

	const manageMouseLeave = () => {
		timeoutId.current = setTimeout(() => {
			timeline.current?.play();
		}, 300);
	};

	return (
		// <Magnetic>
		<div
			className="rounded-[3em] border border-[rgb(136,136,136)] cursor-pointer relative flex items-center justify-center py-[15px] px-[60px] overflow-hidden [&_p]:relative [&_p]:z-1 [&_p]:transition-colors [&_p]:duration-400 [&_p]:ease-linear hover:[&_p]:text-white"
			onMouseEnter={() => {
				manageMouseEnter();
			}}
			onMouseLeave={() => {
				manageMouseLeave();
			}}
			{...attributes}
		>
			{children}
			<div
				ref={circle}
				style={{ backgroundColor }}
				className="w-full h-[150%] absolute rounded-full top-full"
			></div>
		</div>
		// </Magnetic>
	);
}
