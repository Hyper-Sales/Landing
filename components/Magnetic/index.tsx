import gsap from "gsap";
import React, { useEffect, useRef } from "react";

export function Magnetic({ children }: { children: React.ReactNode }) {
	const magnetic = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const xTo = gsap.quickTo(magnetic.current, "x", {
			duration: 1,
			ease: "elastic.out(1, 0.3)",
		});
		const yTo = gsap.quickTo(magnetic.current, "y", {
			duration: 1,
			ease: "elastic.out(1, 0.3)",
		});

		magnetic.current?.addEventListener("mousemove", (event) => {
			const { clientX, clientY } = event;
			const { height, width, left, top } =
				magnetic.current?.getBoundingClientRect() ?? {
					height: 0,
					width: 0,
					left: 0,
					top: 0,
				};
			const x = clientX - (left + width / 2);
			const y = clientY - (top + height / 2);
			xTo(x * 0.35);
			yTo(y * 0.35);
		});
		magnetic.current?.addEventListener("mouseleave", () => {
			xTo(0);
			yTo(0);
		});
	}, [children]);

	return (
		// eslint-disable-next-line react-hooks/refs
		React.cloneElement(children as React.ReactElement<any>, { ref: magnetic }) // eslint-disable-line @typescript-eslint/no-explicit-any
	);
}
