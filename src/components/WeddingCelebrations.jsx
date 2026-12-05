import React from "react";
import weddingConfig from "../config/weddingConfig";

/**
 * WeddingCelebrations Component (Section 5)
 * Alternating luxury watercolor event cards for Haldi, Mehendi, Sangeet,
 * Wedding Ceremony, and Wedding Reception, with interactive Google Maps directions.
 */
export default function WeddingCelebrations() {
  const { celebrations } = weddingConfig;

  return (
    <section id="ssEvents" className="ss-events-section">
      {/* Top garland transition */}
      <div className="ss-ev-garland" aria-hidden="true">
        <img src={weddingConfig.hero.garlandImage} alt="" draggable="false" />
      </div>

      {/* Section Header */}
      <div className="ss-ev-head">
        <span className="ss-ev-l1">{celebrations.kicker}</span>
        <h2 className="ss-ev-l2">{celebrations.title}</h2>
        <div className="ss-ev-orn" aria-hidden="true">
          <i></i>
          <span>◆</span>
          <i></i>
        </div>
      </div>

      {/* Events List */}
      <div className="ss-events-container">
        {celebrations.events.map((event, index) => {
          const isFlipped = event.imagePosition === "right";

          return (
            <div
              key={event.id || index}
              className={`ss-ev-card ${isFlipped ? "ss-ev-card--flip" : ""}`}
            >
              {/* Event Artwork */}
              <div className="ss-ev-art">
                <img
                  src={event.illustration}
                  alt={event.title}
                  loading="lazy"
                  draggable="false"
                />
              </div>

              {/* Event Information */}
              <div className="ss-ev-info">
                <h3 className="ss-ev-name">{event.title}</h3>
                <div className="ss-ev-rule" aria-hidden="true"></div>

                <p className="ss-ev-date">{event.date}</p>
                <p className="ss-ev-time">{event.time}</p>

                {/* <div className="ss-ev-venue-block">
                  <span className="ss-ev-venue-label">VENUE</span>
                  <p className="ss-ev-venue-name">{event.venueName}</p>
                  <p className="ss-ev-venue-addr">{event.venueAddress}</p>
                </div> */}

                {/* <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ss-ev-dir"
                  aria-label={`Get directions to ${event.venueName}`}
                >
                  <svg
                    className="ss-pin-icon"
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>GET DIRECTIONS</span>
                </a>/ */}


              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
