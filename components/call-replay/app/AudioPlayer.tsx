"use client";

// Copied from the Hyper app: src/components/AudioPlayer.tsx. The download
// button is left out: visitors listen here, they don't take the file.

import { Pause, Play, SkipBack, SkipForward } from "lucide-react";

import { cn } from "@/lib/utils";

import styles from "./AudioPlayer.module.scss";
import { ActionButton, DataLoadingPlaceholder } from "./parts";

import type { AudioPlayerState } from "./audio";

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  const ms = Math.floor((s % 1) * 100);
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${String(ms).padStart(2, "0")}`;
}

type AudioPlayerProps = AudioPlayerState & {
  className?: string;
  containerRef: React.RefObject<HTMLDivElement | null>;
};

export function AudioPlayer({
  className,
  containerRef,
  playing,
  currentTime,
  duration,
  playbackRate,
  isLoaded,
  togglePlay,
  skip,
  cycleSpeed,
}: AudioPlayerProps) {
  return (
    <div className={cn(styles["audio-player"], className)}>
      <div className={styles["controls"]}>
        <ActionButton
          icon={playing ? <Pause size={14} /> : <Play size={14} />}
          onClick={togglePlay}
          title={playing ? "Pause" : "Play"}
        />
        <ActionButton
          className={styles["speed-button"]}
          icon={<span>{playbackRate}x</span>}
          onClick={cycleSpeed}
          title="Playback speed"
        />
        <ActionButton
          icon={<SkipBack size={14} />}
          onClick={() => skip(-10)}
          title="Back 10s"
        />
        <ActionButton
          icon={<SkipForward size={14} />}
          onClick={() => skip(10)}
          title="Forward 10s"
        />
        <span className={styles["time"]}>
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>
      <div className={styles["waveform-container"]}>
        {!isLoaded && <DataLoadingPlaceholder size="small" />}
        <div
          ref={containerRef}
          className={`${styles["waveform"]} ${!isLoaded ? styles["waveform-loading"] : ""}`}
        />
      </div>
    </div>
  );
}
