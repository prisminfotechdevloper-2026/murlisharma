"use client";

import React, { useRef, useState } from "react";
import { Pause, Play, Square, Volume2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ABOUT_AUDIO_TRACKS } from "@/data/aboutContent";

interface AboutVoicePlayerProps {
  onActiveParagraphChange?: (index: number | null) => void;
}

type VoiceStatus = "idle" | "playing" | "paused";

const VOICE_COPY = {
  hi: {
    playing: { btn: "पॉज़ करें", aria: "परिचय रोकें" },
    paused: { btn: "आगे सुनें", aria: "पंडित जी का परिचय सुनें" },
    idle: { btn: "पंडित जी की आवाज़ में सुनें", aria: "पंडित जी का परिचय सुनें" },
  },
  en: {
    playing: { btn: "Pause", aria: "Pause introduction" },
    paused: { btn: "Resume", aria: "Listen to Pandit Ji introduction" },
    idle: { btn: "Listen from Pandit Ji", aria: "Listen to Pandit Ji introduction" },
  },
} as const;

function formatTime(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function StatusGlyph({ status }: { status: VoiceStatus }) {
  if (status === "playing") {
    return <Pause className="w-3.5 h-3.5 fill-current shrink-0" />;
  }
  if (status === "paused") {
    return <Play className="w-3.5 h-3.5 fill-current shrink-0" />;
  }
  return <Volume2 className="w-4 h-4 shrink-0" />;
}

interface VoiceScrubberProps {
  isHi: boolean;
  currentTime: number;
  duration: number;
  playbackRate: number;
  onSeek: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCycleSpeed: () => void;
}

function VoiceScrubberBar({
  isHi,
  currentTime,
  duration,
  playbackRate,
  onSeek,
  onCycleSpeed,
}: VoiceScrubberProps) {
  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="max-w-md space-y-2 pt-0.5">
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-semibold tabular-nums text-ink-muted w-9">
          {formatTime(currentTime)}
        </span>
        <div className="relative flex-1 flex items-center">
          <div className="w-full h-1.5 rounded-full bg-surface-tint overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand to-gold transition-[width] duration-150"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={duration}
            step={0.5}
            value={currentTime}
            onChange={onSeek}
            aria-label={isHi ? "ऑडियो समय बदलें" : "Seek audio position"}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>
        <span className="text-[11px] font-semibold tabular-nums text-ink-muted w-9 text-right">
          {formatTime(duration)}
        </span>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onCycleSpeed}
          aria-label={
            isHi ? `ऑडियो गति ${playbackRate}x` : `Playback speed ${playbackRate}x`
          }
          className="px-3 py-1 rounded-full border border-border-warm bg-surface-soft hover:bg-surface-warm text-[11px] font-bold tabular-nums text-brand transition-colors cursor-pointer shadow-2xs"
        >
          {isHi ? `गति: ${playbackRate}x` : `Speed: ${playbackRate}x`}
        </button>
      </div>
    </div>
  );
}

const SPEED_STEPS = [1, 1.15, 1.25] as const;

export default function AboutVoicePlayer({
  onActiveParagraphChange,
}: AboutVoicePlayerProps) {
  const { lang, setLang } = useLanguage();
  const isHi = lang === "hi";
  const track = ABOUT_AUDIO_TRACKS[lang];

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<VoiceStatus>("idle");
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(track.durationSec);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [hasError, setHasError] = useState(false);

  const playbackRate = SPEED_STEPS[speedIdx];
  const copy = VOICE_COPY[lang][status];

  const syncParagraph = (timeSec: number) => {
    let activeIdx: number | null = null;
    for (const cue of track.cues) {
      if (timeSec >= cue.startSec) {
        activeIdx = cue.paragraphIndex;
      }
    }
    onActiveParagraphChange?.(activeIdx);
  };

  const resetPlayback = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setStatus("idle");
    setCurrentTime(0);
    onActiveParagraphChange?.(null);
  };

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setHasError(false);

    if (status === "playing") {
      audio.pause();
      setStatus("paused");
      return;
    }

    try {
      audio.playbackRate = playbackRate;
      await audio.play();
      setStatus("playing");
      syncParagraph(audio.currentTime);
    } catch {
      setStatus("idle");
      setHasError(true);
      onActiveParagraphChange?.(null);
    }
  };

  const handleCycleSpeed = () => {
    const nextIdx = (speedIdx + 1) % SPEED_STEPS.length;
    setSpeedIdx(nextIdx);
    if (audioRef.current) {
      audioRef.current.playbackRate = SPEED_STEPS[nextIdx];
    }
  };

  const handleLanguageSwitch = (nextLang: "hi" | "en") => {
    if (nextLang === lang) return;
    resetPlayback();
    setDuration(ABOUT_AUDIO_TRACKS[nextLang].durationSec);
    setLang(nextLang);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
    if (status !== "idle") {
      syncParagraph(nextTime);
    }
  };

  return (
    <div className="space-y-2.5">
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const mediaDur = e.currentTarget.duration;
          e.currentTarget.playbackRate = playbackRate;
          if (Number.isFinite(mediaDur) && mediaDur > 0) {
            setDuration(mediaDur);
          }
        }}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime;
          setCurrentTime(t);
          if (!e.currentTarget.paused) {
            syncParagraph(t);
          }
        }}
        onEnded={resetPlayback}
        onLoadStart={resetPlayback}
        onError={() => {
          setStatus("idle");
          setHasError(true);
          onActiveParagraphChange?.(null);
        }}
      />

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={copy.aria}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-[transform,background-color,color] active:scale-95 cursor-pointer shadow-2xs ${
            status !== "idle"
              ? "bg-brand text-white"
              : "bg-surface-warm hover:bg-surface-tint text-brand border border-border-warm"
          }`}
        >
          <StatusGlyph status={status} />
          <span>{copy.btn}</span>

          {status === "playing" && (
            <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
              <span className="w-0.5 h-2 bg-gold-light rounded-full animate-pulse" />
              <span className="w-0.5 h-3 bg-gold-light rounded-full animate-pulse [animation-delay:150ms]" />
              <span className="w-0.5 h-1.5 bg-gold-light rounded-full animate-pulse [animation-delay:300ms]" />
            </span>
          )}
        </button>

        {status !== "idle" && (
          <button
            type="button"
            onClick={resetPlayback}
            aria-label={isHi ? "बंद करें" : "Stop voice"}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-white hover:bg-surface-warm text-ink px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer"
          >
            <Square className="w-3 h-3 fill-brand text-brand shrink-0" />
            <span>{isHi ? "बंद करें" : "Stop"}</span>
          </button>
        )}

        <div
          role="group"
          aria-label={isHi ? "आवाज़ की भाषा चुनें" : "Select voice language"}
          className="inline-flex items-center rounded-full border border-border-subtle bg-surface-soft p-0.5"
        >
          <button
            type="button"
            onClick={() => handleLanguageSwitch("hi")}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
              isHi ? "bg-brand text-white" : "text-ink-muted hover:text-brand"
            }`}
          >
            हिन्दी
          </button>
          <button
            type="button"
            onClick={() => handleLanguageSwitch("en")}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
              !isHi ? "bg-brand text-white" : "text-ink-muted hover:text-brand"
            }`}
          >
            EN (IN)
          </button>
        </div>
      </div>

      {status !== "idle" && (
        <VoiceScrubberBar
          isHi={isHi}
          currentTime={currentTime}
          duration={duration}
          playbackRate={playbackRate}
          onSeek={handleSeek}
          onCycleSpeed={handleCycleSpeed}
        />
      )}

      {hasError && (
        <p className="text-xs text-brand font-medium">
          {isHi
            ? "ऑडियो चलाने में समस्या आई। कृपया पुनः प्रयास करें।"
            : "Unable to play audio right now. Please try again."}
        </p>
      )}
    </div>
  );
}
