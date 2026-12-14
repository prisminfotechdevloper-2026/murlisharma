"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const AUDIO_SRC = "/audio/baglamukhi-mantra.mp3";

export default function MantraAudioPlayer() {
  const { lang } = useLanguage();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [audioReady, setAudioReady] = useState(true);

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = "metadata";

    const handleCanPlay = () => setAudioReady(true);
    const handleError = () => {
      setAudioReady(false);
      setIsPlaying(false);
    };

    audio.addEventListener("canplaythrough", handleCanPlay);
    audio.addEventListener("error", handleError);
    audioRef.current = audio;

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));

    const unlockOnFirstInteraction = () => {
      if (!audioRef.current || userPaused) return;
      if (audioRef.current.paused) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
      window.removeEventListener("pointerdown", unlockOnFirstInteraction);
      window.removeEventListener("keydown", unlockOnFirstInteraction);
    };

    window.addEventListener("pointerdown", unlockOnFirstInteraction, { once: true });
    window.addEventListener("keydown", unlockOnFirstInteraction, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlockOnFirstInteraction);
      window.removeEventListener("keydown", unlockOnFirstInteraction);
      audio.removeEventListener("canplaythrough", handleCanPlay);
      audio.removeEventListener("error", handleError);
      audio.pause();
      audioRef.current = null;
    };
  }, [userPaused]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      setUserPaused(false);
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setUserPaused(true);
      audio.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  if (!audioReady) return null;

  return (
    <div className="fixed bottom-32 md:bottom-20 right-4 z-40 flex items-center gap-1.5 bg-[#3B1206]/95 text-[#FFFBEB] border border-[#F59E0B] px-3 py-2 rounded-full shadow-xl backdrop-blur-xs anim-enter">
      <div className="flex items-end gap-0.5 h-3.5 px-0.5" aria-hidden="true">
        <span
          className={`w-1 rounded-full bg-[#FDE68A] transition-all ${
            isPlaying && !isMuted ? "h-3.5 animate-pulse" : "h-1.5 opacity-50"
          }`}
        />
        <span
          className={`w-1 rounded-full bg-[#F59E0B] transition-all ${
            isPlaying && !isMuted ? "h-2.5 animate-bounce" : "h-2 opacity-50"
          }`}
        />
        <span
          className={`w-1 rounded-full bg-[#FDE68A] transition-all ${
            isPlaying && !isMuted ? "h-3.5 animate-pulse" : "h-1.5 opacity-50"
          }`}
        />
      </div>

      <span className="text-[11px] font-bold tracking-wide pr-1">
        {lang === "hi" ? "माँ बगलामुखी मंत्र" : "Baglamukhi Mantra"}
      </span>

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause Mantra" : "Play Mantra"}
        title={isPlaying ? "Pause" : "Play"}
        className="w-7 h-7 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white flex items-center justify-center transition cursor-pointer active:scale-95"
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5 fill-white" />
        ) : (
          <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
        )}
      </button>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute Mantra" : "Mute Mantra"}
        title={isMuted ? "Unmute" : "Mute"}
        className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-[#FDE68A] flex items-center justify-center transition cursor-pointer active:scale-95"
      >
        {isMuted ? (
          <VolumeX className="w-3.5 h-3.5" />
        ) : (
          <Volume2 className="w-3.5 h-3.5" />
        )}
      </button>
    </div>
  );
}