import React, { useState, useRef } from "react";
import weddingConfig from "../config/weddingConfig";

/**
 * EnvelopeIntro Component
 * Renders the initial embossed floral ivory envelope with wax seal.
 * On tap, triggers opening transition (video or wax seal lift) and music playback.
 */
export default function EnvelopeIntro({ onOpen, isOpened }) {
  const [opening, setOpening] = useState(false);
  const videoRef = useRef(null);

  const handleOpen = () => {
    if (opening || isOpened) return;
    setOpening(true);

    // If opening video exists, play it then trigger onOpen
    if (videoRef.current) {
      videoRef.current.style.display = "block";
      videoRef.current.play().then(() => {
        // Let video play for opening effect (~1.5s - 2s)
        setTimeout(() => {
          onOpen();
        }, 1800);
      }).catch(() => {
        // Fallback if autoplay restricted
        setTimeout(() => {
          onOpen();
        }, 800);
      });
    } else {
      setTimeout(() => {
        onOpen();
      }, 800);
    }
  };

  if (isOpened) return null;

  return (
    <div
      id="weiOverlay"
      className={`wei-overlay ${opening ? "wei-opening" : ""}`}
      onClick={handleOpen}
      role="button"
      tabIndex={0}
      aria-label="Tap to open wedding invitation"
    >
      {/* Background static embossed envelope */}
      <img
        id="weiImg"
        src={weddingConfig.envelopeCover.envelopeTexture}
        alt="Open your invitation"
        draggable="false"
      />

      {/* Opening cinematic video */}
      <video
        ref={videoRef}
        id="weiVideo"
        className="wei-video"
        playsInline
        webkit-playsinline="true"
        muted
        preload="auto"
        style={{ display: "none" }}
      >
        <source src={weddingConfig.envelopeCover.envelopeVideo} type="video/mp4" />
      </video>

      {/* Tap to open prompt with pulsing chevron */}
      <div id="weiTapWrap" className="wei-tap-wrap">
        <div className="wei-chevron" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#79654D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </div>
        <div id="weiTapLabel" className="wei-tap-label">
          {weddingConfig.envelopeCover.tapToOpenText}
        </div>
      </div>
    </div>
  );
}



