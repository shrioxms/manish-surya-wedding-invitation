import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import weddingConfig from "../config/weddingConfig";

/**
 * SaveTheDate Component (Section 4)
 * Luxury stationery date-reveal interaction:
 * 1. Base Layer: Revealed card texture with torn burgundy window,
 *    crisp typography ("Saturday", "20 FEB 2027", "Four in the afternoon", "ADD TO CALENDAR").
 * 2. Animated Flap Layer: Ivory closed card texture clipped from left to right.
 * 3. 3D Paper Curl: Rolling cylinder with natural paper shadow tracking the unrolling edge.
 * 4. GSAP Timeline: Butter-smooth 1.4s power2.inOut animation.
 * 5. Supports: Touch swipe, desktop mouse drag, keyboard (Enter/Space), and "Reveal the date" button.
 */
export default function SaveTheDate() {
  const { saveTheDate } = weddingConfig;

  const cardRef = useRef(null);
  const flapRef = useRef(null);
  const curlRef = useRef(null);
  const hintRef = useRef(null);
  const timelineRef = useRef(null);

  const [isRevealed, setIsRevealed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const currentProgress = useRef(0);

  // Live Countdown state
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(saveTheDate.targetIsoDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [saveTheDate.targetIsoDate]);

  // Clean up GSAP timelines on unmount
  useEffect(() => {
    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  // Set Progress (0 to 1)
  const applyProgress = (p) => {
    currentProgress.current = p;
    if (flapRef.current) {
      // Inset from left: 0% at p=0, 100% at p=1
      flapRef.current.style.clipPath = `inset(0 0 0 ${p * 100}%)`;
    }
    if (curlRef.current && cardRef.current) {
      const cardWidth = cardRef.current.offsetWidth || 380;
      // Position the curl right at the unrolling edge
      const curlX = p * (cardWidth - 20);
      curlRef.current.style.transform = `translateX(${curlX}px)`;
      curlRef.current.style.opacity = p > 0.02 && p < 0.98 ? "1" : "0";
    }
    if (hintRef.current) {
      hintRef.current.style.opacity = Math.max(0, 1 - p * 3).toString();
    }
  };

  // Trigger Full Reveal Animation
  const triggerReveal = () => {
    if (isRevealed) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      applyProgress(1);
      setIsRevealed(true);
      return;
    }

    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    const startVal = currentProgress.current;
    const progressObj = { p: startVal };

    timelineRef.current = gsap.to(progressObj, {
      p: 1,
      duration: 1.4,
      ease: "power2.inOut",
      onUpdate: () => {
        applyProgress(progressObj.p);
      },
      onComplete: () => {
        applyProgress(1);
        setIsRevealed(true);
      },
    });
  };

  // Touch Swipe Handlers (Horizontal only to prevent breaking vertical scroll)
  const handleTouchStart = (e) => {
    if (isRevealed) return;
    dragStartX.current = e.touches[0].clientX;
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    if (!isDragging || isRevealed) return;
    const currentX = e.touches[0].clientX;
    const deltaX = currentX - dragStartX.current;
    const cardWidth = cardRef.current ? cardRef.current.offsetWidth : 380;

    if (deltaX > 0) {
      const p = Math.min(1, deltaX / (cardWidth * 0.75));
      applyProgress(p);
      if (p > 0.45) {
        setIsDragging(false);
        triggerReveal();
      }
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging || isRevealed) return;
    setIsDragging(false);
    if (currentProgress.current >= 0.4) {
      triggerReveal();
    } else {
      // Snap back to 0
      const progressObj = { p: currentProgress.current };
      gsap.to(progressObj, {
        p: 0,
        duration: 0.35,
        ease: "power2.out",
        onUpdate: () => applyProgress(progressObj.p),
      });
    }
  };

  // Mouse Drag Handlers for Desktop
  const handleMouseDown = (e) => {
    if (isRevealed) return;
    dragStartX.current = e.clientX;
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || isRevealed) return;
    const deltaX = e.clientX - dragStartX.current;
    const cardWidth = cardRef.current ? cardRef.current.offsetWidth : 380;

    if (deltaX > 0) {
      const p = Math.min(1, deltaX / (cardWidth * 0.7));
      applyProgress(p);
      if (p > 0.38) {
        setIsDragging(false);
        triggerReveal();
      }
    }
  };

  const handleMouseUp = () => {
    if (!isDragging || isRevealed) return;
    setIsDragging(false);
    if (currentProgress.current >= 0.35) {
      triggerReveal();
    } else {
      const progressObj = { p: currentProgress.current };
      gsap.to(progressObj, {
        p: 0,
        duration: 0.35,
        ease: "power2.out",
        onUpdate: () => applyProgress(progressObj.p),
      });
    }
  };

  // Add to Calendar (.ics Generator)
  const handleAddToCalendar = () => {
    const { calendarEvent } = saveTheDate;
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Luxury Indian Wedding Invitation//EN",
      "BEGIN:VEVENT",
      `SUMMARY:${calendarEvent.title}`,
      `DESCRIPTION:${calendarEvent.description}`,
      `LOCATION:${calendarEvent.location}`,
      `DTSTART:${calendarEvent.startDate}`,
      `DTEND:${calendarEvent.endDate}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", `${calendarEvent.title.replace(/\s+/g, "_")}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="ssSaveDate" className="ss-save-date-section">
      <p className="ss-sd-eyebrow">{saveTheDate.kicker}</p>
      <h2 className="ss-sd-title">{saveTheDate.title}</h2>

      {/* Interactive Paper Card */}
      <div
        ref={cardRef}
        id="ssRevealWrap"
        className={`ss-reveal-card ${isRevealed ? "ss-date-revealed" : ""} ${isDragging ? "ss-dragging" : ""}`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onClick={!isRevealed ? triggerReveal : undefined}
        onKeyDown={(e) => {
          if (!isRevealed && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            triggerReveal();
          }
        }}
        tabIndex={0}
        role="button"
        aria-label="Swipe to unroll paper and reveal wedding date"
      >
        {/* Layer 1: Revealed Background (Torn burgundy strip + deckle paper) */}
        <div className="ss-sd-layer-revealed">
          <img
            src="/card-revealed-bg.jpg"
            alt="Revealed stationery card"
            className="ss-card-bg-img"
            draggable="false"
          />

          {/* Clean, Permanent, Unclipped Typography */}
          <div className="ss-sd-revealed-typography">
            <div className="ss-sd-day">{saveTheDate.dayName}</div>
            <div className="ss-sd-date-burgundy">{saveTheDate.dateFormatted}</div>
            <div className="ss-sd-time">{saveTheDate.timeDescription}</div>

            <button
              type="button"
              id="ssCalBtn"
              className="ss-cal-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleAddToCalendar();
              }}
              aria-label="Add to calendar"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="5" width="17" height="15.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M3.5 9.5h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <span>{saveTheDate.calendarButtonText}</span>
            </button>
          </div>
        </div>

        {/* Layer 2: Animated Unrolling Flap (Closed card clipped from left to right) */}
        <div
          ref={flapRef}
          className="ss-sd-layer-flap"
          style={{ clipPath: isRevealed ? "inset(0 0 0 100%)" : "inset(0 0 0 0%)" }}
        >
          <img
            src="/card-closed-bg.jpg"
            alt="Closed invitation paper"
            className="ss-card-bg-img"
            draggable="false"
          />

          {/* Swipe Hint Gesture */}
          <div ref={hintRef} id="ssRevealHint" className="ss-reveal-hint">
            <svg className="ss-hint-gesture" viewBox="0 0 72 24" aria-hidden="true">
              <g className="ss-hint-chevrons" fill="none" stroke="#79654D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M50 7.5 L55.5 12 L50 16.5" />
                <path d="M59 7.5 L64.5 12 L59 16.5" />
              </g>
              <g className="ss-hint-touch" fill="none" stroke="#79654D" strokeWidth="1.4">
                <circle className="ss-hint-ring" cx="13" cy="12" r="8.5" opacity="0.6" />
                <circle className="ss-hint-dot" cx="13" cy="12" r="3.4" fill="#79654D" stroke="none" />
              </g>
            </svg>
            <span className="ss-hint-label">Swipe to reveal</span>
          </div>
        </div>

        {/* Layer 3: Moving 3D Paper Curl & Realistic Shadow */}
        <div
          ref={curlRef}
          className="ss-paper-curl-follower"
          aria-hidden="true"
          style={{ opacity: 0 }}
        >
          <div className="ss-curl-cylinder"></div>
        </div>
      </div>

      {/* "REVEAL THE DATE" Fallback Button */}
      {!isRevealed && (
        <button
          type="button"
          id="ssRevealBtn"
          className="ss-reveal-btn"
          onClick={triggerReveal}
        >
          Reveal the date
        </button>
      )}

      {/* Live Countdown Module */}
      <div id="ssCountdown" className="ss-countdown-module">
        <h3 className="ss-cd-title">
          <span className="ss-cd-l1">{saveTheDate.countdownHeading}</span>
          <span className="ss-cd-l2">{saveTheDate.countdownSubheading}</span>
        </h3>

        <div className="ss-cd-orn" aria-hidden="true">
          <i></i>
          <span>◆</span>
          <i></i>
        </div>

        <div id="countdownContainer" className="ss-countdown-grid">
          <div className="time-block" id="tb-days">
            <div className="number-wrap">
              <div className="number" id="days">{timeLeft.days}</div>
            </div>
            <div className="ss-cd-hair" aria-hidden="true"></div>
            <div className="label">Days</div>
          </div>

          <div className="time-block" id="tb-hours">
            <div className="number-wrap">
              <div className="number" id="hours">{timeLeft.hours}</div>
            </div>
            <div className="ss-cd-hair" aria-hidden="true"></div>
            <div className="label">Hours</div>
          </div>

          <div className="time-block" id="tb-mins">
            <div className="number-wrap">
              <div className="number" id="minutes">{timeLeft.minutes}</div>
            </div>
            <div className="ss-cd-hair" aria-hidden="true"></div>
            <div className="label">Minutes</div>
          </div>

          <div className="time-block" id="tb-secs">
            <div className="number-wrap">
              <div className="number" id="seconds">{timeLeft.seconds}</div>
            </div>
            <div className="ss-cd-hair" aria-hidden="true"></div>
            <div className="label">Seconds</div>
          </div>
        </div>

        <p className="ss-cd-foot">{saveTheDate.countdownFooter}</p>
      </div>
    </section>
  );
}
