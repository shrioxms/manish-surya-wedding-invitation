import React, { useState, useRef } from "react";
import weddingConfig from "../config/weddingConfig";

export default function EnvelopeIntro({ onOpen, isOpened }) {
  const [opening, setOpening] = useState(false);
  const videoRef = useRef(null);

  const handleOpen = () => {
    if (opening || isOpened) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onOpen();
      return;
    }

    setOpening(true);
    videoRef.current?.play().catch(onOpen);
  };

  if (isOpened) return null;

  return (
    <div id="weiOverlay" className="wei-overlay">
      <img
        id="weiImg"
        className={opening ? "wei-image-hidden" : ""}
        src={weddingConfig.envelopeCover.envelopeTexture}
        alt=""
        draggable="false"
      />

      <video
        ref={videoRef}
        id="weiVideo"
        className={`wei-video ${opening ? "wei-video-visible" : ""}`}
        playsInline
        muted
        preload="auto"
        aria-hidden="true"
        onEnded={onOpen}
        onError={() => { if (opening) onOpen(); }}
      >
        <source src={weddingConfig.envelopeCover.envelopeVideo} type="video/mp4" />
      </video>

      {!opening ? (
        <button type="button" className="wei-open-button" onClick={handleOpen} aria-label="Open Manish and Surya's wedding invitation">
          <span className="wei-tap-wrap">
            <span className="wei-chevron" aria-hidden="true">⌃</span>
            <span className="wei-tap-label">{weddingConfig.envelopeCover.tapToOpenText}</span>
          </span>
        </button>
      ) : (
        <button type="button" className="wei-skip" onClick={onOpen}>Skip intro</button>
      )}
    </div>
  );
}
