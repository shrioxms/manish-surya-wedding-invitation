import React from "react";
import weddingConfig from "../config/weddingConfig";

/**
 * InvitationMessage Component (Section 2)
 * Authentic luxury deckle-edge paper stationery section matching reference video:
 * 1. Deckle torn paper panel (/paper.webp) overlaps seamlessly with the mandap pathway.
 * 2. Elegantly displays the couple's tagline ("TWO SOULS ONE DESTINY / A bond blessed for seven lifetimes").
 * 3. If a couple photo is configured in weddingConfig (e.g., weddingConfig.invitationMessage.couplePhoto),
 *    it displays the photo gracefully with torn deckle borders.
 * 4. Displays the warm invitation greeting ("Dear Friends and Family,") and body text.
 * 5. Finished with traditional champagne gold divider ornament.
 */
export default function InvitationMessage() {
  const { hero, invitationMessage } = weddingConfig;
  const hasPhoto = Boolean(invitationMessage.couplePhoto);

  return (
    <section id="ssMessage" className="ss-message-section">
      {/* Torn Paper Stationery Card Container */}
      <div className="ss-parchment-container">
        {/* Background Deckle Paper Texture */}
        <div className="ss-parchment-bg-wrap" aria-hidden="true">
          <img
            src={weddingConfig.saveTheDate.scrollTexture || "/paper.webp"}
            alt=""
            className="ss-parchment-bg-img"
            draggable="false"
          />
        </div>

        {/* Content Layer situated directly on top of the torn paper */}
        <div className="ss-parchment-content">
          {/* Optional Couple Photo (if configured) */}
          {hasPhoto && (
            <div className="ss-parchment-photo-wrap">
              <img
                src={invitationMessage.couplePhoto}
                alt="Siddharth and Ananya"
                className="ss-parchment-photo"
              />
            </div>
          )}

          {/* Golden Tagline */}
          <div className="ss-hero-quote">
            <div className="quote-main">
              {hero.tagline.split("\n").map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i === 0 && <br />}
                </React.Fragment>
              ))}
            </div>
            <div className="ss-quote-sub">{hero.subTagline}</div>
          </div>

          {/* Elegant Gold Accent Divider */}
          <div className="ss-message-ornament" aria-hidden="true">
            <span className="ornament-line"></span>
            <span className="ornament-diamond">◆</span>
            <span className="ornament-line"></span>
          </div>

          {/* Invitation Message Letter */}
          <div className="ss-message-card">
            <h3 className="ss-message-greeting">{invitationMessage.greeting}</h3>
            <p className="ss-message-body">{invitationMessage.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
