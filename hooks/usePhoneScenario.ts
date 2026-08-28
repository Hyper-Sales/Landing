"use client";

import { useEffect, useRef, useState } from "react";

import { INITIAL_LOAD_DURATION } from "@/lib/constants";

export type DynamicIslandView = "idle" | "ring" | "activeCall";

type ScenarioStep = {
  at: number;
  view: DynamicIslandView;
  panelVisible: boolean;
  resetTranscript?: boolean;
};

const SCENARIO_CYCLE_DURATION_MS = 47000;
const SCENARIO_START_DELAY_MS = INITIAL_LOAD_DURATION + 1000;
const SCENARIO_STEPS: ScenarioStep[] = [
  { at: 0, view: "idle", panelVisible: false, resetTranscript: true },
  { at: 1000, view: "ring", panelVisible: false },
  { at: 2500, view: "activeCall", panelVisible: false },
  { at: 4000, view: "activeCall", panelVisible: true },
];

function getScenarioStateAt(elapsedMs: number): {
  cycleIndex: number;
  view: DynamicIslandView;
  panelVisible: boolean;
} {
  if (elapsedMs < SCENARIO_START_DELAY_MS) {
    return { cycleIndex: -1, view: "idle", panelVisible: false };
  }

  const cycleElapsedMs = elapsedMs - SCENARIO_START_DELAY_MS;
  const cycleIndex = Math.floor(cycleElapsedMs / SCENARIO_CYCLE_DURATION_MS);
  const cycleMs = cycleElapsedMs % SCENARIO_CYCLE_DURATION_MS;

  let currentStep = SCENARIO_STEPS[0];
  for (const step of SCENARIO_STEPS) {
    if (cycleMs >= step.at) {
      currentStep = step;
    } else {
      break;
    }
  }

  return {
    cycleIndex,
    view: currentStep.view,
    panelVisible: currentStep.panelVisible,
  };
}

export function usePhoneScenario(isInView: boolean) {
  const [dynamicIslandView, setDynamicIslandView] =
    useState<DynamicIslandView>("idle");
  const [isPanelVisible, setIsPanelVisible] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  const dynamicIslandViewRef = useRef<DynamicIslandView>("idle");
  const panelVisibleRef = useRef(false);
  const cycleIndexRef = useRef(-1);
  const elapsedMsRef = useRef(0);
  const frameRequestRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);
  const isInViewRef = useRef(isInView);

  useEffect(() => {
    isInViewRef.current = isInView;

    const applyScenarioState = (elapsedMs: number) => {
      const nextState = getScenarioStateAt(elapsedMs);

      if (nextState.cycleIndex !== cycleIndexRef.current) {
        cycleIndexRef.current = nextState.cycleIndex;
        if (nextState.cycleIndex >= 0) {
          setCycleKey((prev) => prev + 1);
        }
      }

      if (nextState.view !== dynamicIslandViewRef.current) {
        dynamicIslandViewRef.current = nextState.view;
        setDynamicIslandView(nextState.view);
      }

      if (nextState.panelVisible !== panelVisibleRef.current) {
        panelVisibleRef.current = nextState.panelVisible;
        setIsPanelVisible(nextState.panelVisible);
      }
    };

    const tick = (frameTime: number) => {
      if (!isInViewRef.current) {
        lastFrameTimeRef.current = null;
        frameRequestRef.current = null;
        return;
      }

      if (lastFrameTimeRef.current != null) {
        elapsedMsRef.current += frameTime - lastFrameTimeRef.current;
      }
      lastFrameTimeRef.current = frameTime;

      applyScenarioState(elapsedMsRef.current);
      frameRequestRef.current = requestAnimationFrame(tick);
    };

    if (!isInView) {
      if (frameRequestRef.current != null) {
        cancelAnimationFrame(frameRequestRef.current);
        frameRequestRef.current = null;
      }
      lastFrameTimeRef.current = null;
      return;
    }

    applyScenarioState(elapsedMsRef.current);
    frameRequestRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRequestRef.current != null) {
        cancelAnimationFrame(frameRequestRef.current);
        frameRequestRef.current = null;
      }
      lastFrameTimeRef.current = null;
    };
  }, [isInView]);

  useEffect(() => {
    return () => {
      if (frameRequestRef.current != null) {
        cancelAnimationFrame(frameRequestRef.current);
      }
    };
  }, []);

  return { dynamicIslandView, isPanelVisible, cycleKey };
}
