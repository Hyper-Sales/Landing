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
import { PenGuide } from "@/components/home/PenGuide";
import { INITIAL_LOAD_DURATION } from "@/lib/constants";

export function HomePage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.cursor = "default";
      // A link to a section (/#live-demo) lands there once the preloader goes.
      const hash = window.location.hash.slice(1);
      const target = hash ? document.getElementById(hash) : null;
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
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
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="bg-white">
      <AnimatePresence>{isLoading && <Preloader />}</AnimatePresence>
      {/*<Widget />*/}
      {/* <Hero /> */}
      {/* <Hero47 /> */}
      {/* The feather pen guides the eye through these three: the hero,
          the underlined heading and the live demo. The box keeps it from
          widening the page as it leaves the edge. */}
      <div className="relative isolate overflow-x-clip">
        <PromptHero />
        <PenGuide />
        <Logos />
        <LiveDemo />
      </div>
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
