"use client";

// Site addition, not in the app: a player for a call that has no recording
// (the site's written example calls). It wears the app's AudioPlayer
// controls, and in place of the waveform it draws when each side spoke. On
// play the transcript empties and fills again line by line, at the times
// the lines were said; until then, and once it ends, the whole call shows.

import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import styles from "./AudioPlayer.module.scss";
import own from "./TranscriptPlayer.module.scss";
import { ActionButton } from "./parts";

import type { Call, CallLog } from "./types";

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  const ms = Math.floor((s % 1) * 100);
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${String(ms).padStart(2, "0")}`;
}

export type TranscriptClock = {
  /** False until the first play: then every log shows. */
  started: boolean;
  playing: boolean;
  /** Seconds since the call started. */
  currentTime: number;
  duration: number;
  playbackRate: number;
  togglePlay: () => void;
  seek: (seconds: number) => void;
  skip: (seconds: number) => void;
  cycleSpeed: () => void;
};

export function useTranscriptClock(duration: number): TranscriptClock {
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const time = useRef(0);
  const rate = useRef(1);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      time.current = Math.min(
        duration,
        time.current + ((now - last) / 1000) * rate.current,
      );
      last = now;
      setCurrentTime(time.current);
      if (time.current >= duration) setPlaying(false);
      else frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing, duration]);

  const seek = useCallback(
    (seconds: number) => {
      time.current = Math.max(0, Math.min(duration, seconds));
      setCurrentTime(time.current);
      setStarted(true);
    },
    [duration],
  );

  return {
    started,
    playing,
    currentTime,
    duration,
    playbackRate,
    togglePlay: () => {
      if (playing) return setPlaying(false);
      // From the end, play starts the call again.
      if (time.current >= duration) seek(0);
      setStarted(true);
      setPlaying(true);
    },
    seek,
    skip: (seconds) => seek(time.current + seconds),
    cycleSpeed: () => {
      const speeds = [1, 1.5, 2, 0.5];
      const next = speeds[(speeds.indexOf(rate.current) + 1) % speeds.length];
      rate.current = next;
      setPlaybackRate(next);
    },
  };
}

/** Seconds from the start of the call to a log. */
export function logSeconds(call: Call, log: { created_at: string }) {
  const start = Date.parse(call.started_at ?? call.created_at);
  return (Date.parse(log.created_at) - start) / 1000;
}

const BARS = 96;

/** Bar heights: tall where someone was speaking, a hairline elsewhere. A
 *  line is taken to start when the one before it ended, at most about
 *  0.4 s per word earlier. */
function speechBars(call: Call, logs: CallLog[], duration: number) {
  const spans: [number, number][] = [];
  let previous = 0;
  for (const log of logs) {
    const t = logSeconds(call, log);
    if (log.content.log_type === "message") {
      const words = log.content.text.trim().split(/\s+/).length;
      spans.push([Math.max(previous, t - words * 0.4), t]);
    }
    previous = t;
  }
  return Array.from({ length: BARS }, (_, i) => {
    const t = ((i + 0.5) / BARS) * duration;
    const speaking = spans.some(([a, b]) => t >= a && t <= b);
    // A fixed pseudo-random wobble, so the bars look like speech and the
    // server and browser draw the same ones.
    const wobble = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    return speaking ? 0.35 + Math.abs(wobble) * 0.65 : 0.1;
  });
}

export function TranscriptPlayer({
  call,
  logs,
  clock,
  className,
}: {
  call: Call;
  logs: CallLog[];
  clock: TranscriptClock;
  className?: string;
}) {
  const { playing, currentTime, duration, playbackRate, started } = clock;
  const bars = useMemo(
    () => speechBars(call, logs, duration),
    [call, logs, duration],
  );
  const progress = started ? currentTime / duration : 0;
  const ended = started && !playing && currentTime >= duration;

  return (
    <div className={cn(styles["audio-player"], className)}>
      <div className={styles["controls"]}>
        <ActionButton
          icon={
            playing ? (
              <Pause size={14} />
            ) : ended ? (
              <RotateCcw size={14} />
            ) : (
              <Play size={14} />
            )
          }
          onClick={clock.togglePlay}
          title={playing ? "Pause" : ended ? "Replay" : "Play"}
        />
        <ActionButton
          className={styles["speed-button"]}
          icon={<span>{playbackRate}x</span>}
          onClick={clock.cycleSpeed}
          title="Playback speed"
        />
        <ActionButton
          icon={<SkipBack size={14} />}
          onClick={() => clock.skip(-10)}
          title="Back 10s"
        />
        <ActionButton
          icon={<SkipForward size={14} />}
          onClick={() => clock.skip(10)}
          title="Forward 10s"
        />
        <span className={styles["time"]}>
          {formatTime(started ? currentTime : 0)} / {formatTime(duration)}
        </span>
      </div>
      <div className={styles["waveform-container"]}>
        <button
          type="button"
          className={own.track}
          aria-label="Seek"
          onClick={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            clock.seek(((e.clientX - box.left) / box.width) * duration);
          }}
        >
          {bars.map((height, i) => (
            <span
              key={i}
              className={cn(own.bar, (i + 0.5) / BARS < progress && own.played)}
              style={{ height: `${Math.round(height * 100)}%` }}
            />
          ))}
          {started && (
            <span
              className={own.cursor}
              style={{ left: `${progress * 100}%` }}
            />
          )}
        </button>
      </div>
    </div>
  );
}
