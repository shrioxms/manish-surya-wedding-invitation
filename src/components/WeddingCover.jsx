import React, { useEffect, useRef } from "react";
import weddingConfig from "../config/weddingConfig";

/**
 * WeddingCover Component (Section 1)
 * Exactly reproduces reference Image 3:
 * The video backdrop (/video/hero-bg.mp4 with /mandap-poster.jpg)
 * contains the vertical framing garlands and the mandap.
 * The typography is positioned directly within the calm center:
 * - "THE WEDDING OF"
 * - "Siddharth" weds "Ananya"
 * - "SCROLL DOWN" & mouse icon
 * - Situated immediately above the mandap roof with zero excess spacing.
 */
export default function WeddingCover() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  }, []);

  const handleScrollDown = (e) => {
    if (e) e.preventDefault();
    const nextSection = document.getElementById("ssMessage");
    if (nextSection) {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      nextSection.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section id="ssHero" className="ss-hero-section">
      {/* Mandap & Framing Garlands Video/Poster Stage */}
      <div className="ss-hero-stage">
        <video
          ref={videoRef}
          id="ssHeroVideo"
          className="ss-hero-video-bg"
          autoPlay
          muted
          loop
          playsInline
          webkit-playsinline="true"
          preload="auto"
          poster="/mandap-poster.jpg"
          disablePictureInPicture
          disableRemotePlayback
        >
          <source src={weddingConfig.hero.mandapVideo} type="video/mp4" />
          <img src="/mandap-poster.jpg" alt="Traditional Indian Mandap Artwork" />
        </video>

        {/* Overlay Typography Positioned in the Upper Calm Space */}
        <div className="ss-hero-overlay">
          <div className="ss-hero-kicker">
            <span>{weddingConfig.hero.kicker}</span>
          </div>

          <div className="ss-hero-names">
            <h1 className="groom-name">{weddingConfig.couple.groom}</h1>
            <span className="weds-connector">{weddingConfig.hero.connector}</span>
            <h1 className="bride-name">{weddingConfig.couple.bride}</h1>
          </div>

          {/* Interactive Semantic Scroll Down Button */}
          <button
            type="button"
            className="ss-scroll-indicator"
            onClick={handleScrollDown}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handleScrollDown(e);
              }
            }}
            tabIndex={0}
            aria-label="Scroll down to invitation message"
          >
            <span className="ss-scroll-label">{weddingConfig.hero.scrollPrompt}</span>
            <div className="ss-scroll-vector" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 62" role="img" aria-label="Scroll down">
                <g fill="none" stroke="#937100" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="14" y="1" width="16" height="27" rx="8" opacity="0.75" />
                  <circle className="ss-scroll-dot" cx="22" cy="8.5" r="1.7" fill="#937100" stroke="none" />
                  <path className="ss-scroll-arrow ss-arrow-1" d="M15.5 38 L22 44.5 L28.5 38" />
                  <path className="ss-scroll-arrow ss-arrow-2" d="M15.5 47 L22 53.5 L28.5 47" />
                </g>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
