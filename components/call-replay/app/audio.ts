"use client";

// Copied from the Hyper app: src/hooks/audio.ts (useAudioPlayer). The site
// has one theme, so the app's theme colours are the light theme's.

import { colord } from "colord";
import { useEffect, useRef, useState, type RefObject } from "react";
import WaveSurfer from "wavesurfer.js";

import { colors } from "./utils";

export interface AudioPlayerState {
  playing: boolean;
  currentTime: number;
  duration: number;
  playbackRate: number;
  isLoaded: boolean;
  error: string | null;
  togglePlay: () => void;
  play: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  skip: (seconds: number) => void;
  cycleSpeed: () => void;
}

export function useAudioPlayer(
  containerRef: RefObject<HTMLDivElement | null>,
  audioUrl?: string,
): AudioPlayerState {
  const wsRef = useRef<WaveSurfer | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const themeColors = colors.light;

  useEffect(() => {
    if (!containerRef.current || !audioUrl) return;

    const ws = WaveSurfer.create({
      container: containerRef.current,
      waveColor: themeColors.accent,
      progressColor: colord(themeColors.accent).alpha(0.4).toRgbString(),
      cursorColor: themeColors.text,
      height: 48,
      barWidth: 2,
      barGap: 1,
      barRadius: 2,
      normalize: true,
    });

    ws.load(audioUrl).catch((e: unknown) => {
      if (e instanceof Error && e.name === "AbortError") return;
      throw e;
    });
    ws.on("load", () => {
      setIsLoaded(false);
      setError(null);
    });
    ws.on("ready", () => {
      setIsLoaded(true);
      setDuration(ws.getDuration());
    });
    ws.on("timeupdate", (t) => setCurrentTime(t));
    ws.on("play", () => setPlaying(true));
    ws.on("pause", () => setPlaying(false));
    ws.on("finish", () => setPlaying(false));
    ws.on("error", (e) => setError(String(e)));

    wsRef.current = ws;
    return () => ws.destroy();
  }, [audioUrl, themeColors, containerRef]);

  const togglePlay = () => wsRef.current?.playPause();
  const play = () => wsRef.current?.play();
  const pause = () => wsRef.current?.pause();

  const seek = (seconds: number) => {
    const ws = wsRef.current;
    if (!ws || !duration) return;
    ws.seekTo(Math.max(0, Math.min(1, seconds / duration)));
  };

  const skip = (seconds: number) => {
    seek(currentTime + seconds);
  };

  const cycleSpeed = () => {
    const speeds = [1, 1.5, 2, 0.5];
    const next = speeds[(speeds.indexOf(playbackRate) + 1) % speeds.length];
    setPlaybackRate(next);
    wsRef.current?.setPlaybackRate(next);
  };

  return {
    playing,
    currentTime,
    duration,
    playbackRate,
    isLoaded,
    error,
    togglePlay,
    play,
    pause,
    seek,
    skip,
    cycleSpeed,
  };
}
