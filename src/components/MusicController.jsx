import React, { useState, useEffect, useRef } from "react";
import weddingConfig from "../config/weddingConfig";

/**
 * MusicController Component (Section 8)
 * Floating burgundy circular music button with play/pause icons,
 * spinning disc / sound wave pulse, and reliable audio playback controls.
 */
export default function MusicController({ shouldPlay, onTogglePlay }) {
  const { music } = weddingConfig;
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (shouldPlay && !isPlaying && !hasInteracted) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // Browser autoplay restrictions require explicit user gesture
            setIsPlaying(false);
          });
      }
    }
  }, [shouldPlay, isPlaying, hasInteracted]);

  const togglePlay = () => {
    setHasInteracted(true);
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }

    if (onTogglePlay) onTogglePlay(!isPlaying);
  };

  if (!music.enabled) return null;

  return (
    <div className="ss-music-wrapper">
      <audio
        ref={audioRef}
        id="weiAudio"
        src={music.audioSrc}
        loop
        preload="auto"
      />

      <button
        type="button"
        id="weiAudioBtn"
        className={`ss-audio-btn ${isPlaying ? "ss-audio-playing" : "ss-audio-paused"}`}
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        title={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? (
          /* Pause Icon (Double vertical bars) */
          <svg
            id="weiIconPause"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="6" y="5" width="4" height="14" rx="1.5" />
            <rect x="14" y="5" width="4" height="14" rx="1.5" />
          </svg>
        ) : (
          /* Play Icon */
          <svg
            id="weiIconPlay"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
            aria-hidden="true"
          >
            <polygon points="6,4 20,12 6,20" />
          </svg>
        )}

        {/* Floating audio ripple ring */}
        {isPlaying && <span className="ss-audio-pulse-ring" aria-hidden="true" />}
      </button>
    </div>
  );
}
