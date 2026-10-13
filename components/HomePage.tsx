"use client";
import Lenis from "lenis";
import { AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

import FAQ from "@/components/FAQ";
import { Features } from "@/components/Features";
import { FinalCTADot } from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { Hero47 } from "@/components/Hero/Hero";
import { PromptHero } from "@/components/Hero/PromptHero";
import LiveDemo from "@/components/LiveDemo";
import { Logos } from "@/components/Logos";
import { Preloader } from "@/components/Preloader/Preloader";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Widget from "@/components/Widget";
import { LiveMinutes } from "@/components/home/LiveMinutes";
import { INITIAL_LOAD_DURATION } from "@/lib/constants";

export function HomePage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
      document.body.style.cursor = "default";
      window.scrollTo(0, 0);
    }, INITIAL_LOAD_DURATION);

    // const isMobile = window.matchMedia("(max-width: 768px)").matches;
    // if (!isMobile) {
    // 	const lenis = new Lenis({
    // 		duration: 1.2,
    // 		easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
    // 		smoothWheel: true,
    // 	});
    // 	function raf(time: number) {
    // 		lenis.raf(time);
    // 		requestAnimationFrame(raf);
    // 	}
    // 	requestAnimationFrame(raf);
    // 	return () => {
    // 		lenis.destroy();
    // 	};
    // }
  }, []);

  return (
    <main className="bg-white">
      <AnimatePresence>{isLoading && <Preloader />}</AnimatePresence>
      {/*<Widget />*/}
      {/* <Hero /> */}
      {/* <Hero47 /> */}
      <PromptHero />
      <Logos />
      <LiveDemo />
      {/*<Problem />*/}
      {/*<Solution />*/}
      {/* Unplanned */}
      <Features />
      {/* <Benefits /> */}
      {/* <SocialProof /> */}
      {/* <HowItWorks /> */}
      {/* <FinalCTA /> */}
      <LiveMinutes />
      <FAQ />
      <FinalCTADot />
      <Footer />
    </main>
  );
}
