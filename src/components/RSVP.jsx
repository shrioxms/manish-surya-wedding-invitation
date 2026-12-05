import React, { useState } from "react";
import confetti from "canvas-confetti";
import weddingConfig from "../config/weddingConfig";

/**
 * RSVP Component (Section 7)
 * Realistic burgundy envelope with ivory deckle card emerging, 3D wax seal,
 * interactive response form (Accept/Decline, Guest count, Notes),
 * smooth validation, and celebration confirmation state.
 */
export default function RSVP() {
  const { rsvp } = weddingConfig;

  const [formData, setFormData] = useState({
    name: "",
    attending: "yes", // 'yes' or 'no'
    guestCount: "1",
    contact: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleAttendingChange = (val) => {
    setFormData((prev) => ({ ...prev, attending: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError("Please enter your name");
      return;
    }

    setSubmitted(true);

    // If joyfully accepted, shower celebration confetti/petals
    if (formData.attending === "yes") {
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#741D32", "#B79B6B", "#E9A12A", "#F4EBDD"],
        });
      } catch (err) {
        // Fallback gracefully
      }
    }
  };

  return (
    <section id="ssRsvp" className="ss-rsvp-section">
      <div className="ss-rs-env-container">
        {/* Burgundy Envelope Back / Flap */}
        <div className="ss-rs-envelope-bg">
          <img src={rsvp.envelopeTexture} alt="" draggable="false" />
        </div>

        {/* Ivory Deckle Paper Sheet Emerging From Envelope */}
        <div className="ss-rs-sheet">
          {/* Top 3D Wax Seal */}
          <div className="ss-rs-seal-wrap" aria-hidden="true">
            <img src={rsvp.waxSealImage} alt="Wax Seal" className="ss-rs-seal-img" />
          </div>

          <p className="ss-rs-eyebrow">{rsvp.kicker}</p>
          <h2 className="ss-rs-title">{rsvp.title}</h2>
          <div className="ss-rs-rule" aria-hidden="true"></div>

          <p className="ss-rs-sub">
            {rsvp.deadlineText}
            <br />
            <span className="ss-rs-deadline">{rsvp.deadlineDate}</span>
          </p>

          {!submitted ? (
            <form id="ssRsvpForm" className="ss-rs-form" onSubmit={handleSubmit} noValidate>
              {/* Name Input */}
              <div className="ss-rs-field">
                <label className="ss-rs-label" htmlFor="rsName">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  id="rsName"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={rsvp.fields.namePlaceholder}
                  autoComplete="name"
                  required
                />
              </div>

              {/* Attendance Toggle */}
              <div className="ss-rs-choice-group">
                <button
                  type="button"
                  className={`ss-rs-choice-btn ${formData.attending === "yes" ? "ss-rs-choice--active" : ""}`}
                  onClick={() => handleAttendingChange("yes")}
                >
                  <span className="ss-rs-radio-dot"></span>
                  <span>{rsvp.options.acceptText}</span>
                </button>

                <button
                  type="button"
                  className={`ss-rs-choice-btn ${formData.attending === "no" ? "ss-rs-choice--active" : ""}`}
                  onClick={() => handleAttendingChange("no")}
                >
                  <span className="ss-rs-radio-dot"></span>
                  <span>{rsvp.options.declineText}</span>
                </button>
              </div>

              {/* Guest Count (Revealed when Attending) */}
              {formData.attending === "yes" && (
                <div className="ss-rs-field animate-fade">
                  <label className="ss-rs-label" htmlFor="rsGuests">
                    {rsvp.fields.guestCountLabel}
                  </label>
                  <select
                    id="rsGuests"
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleChange}
                    className="ss-rs-select"
                  >
                    {rsvp.fields.guestCountOptions.map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Contact Information */}
              <div className="ss-rs-field">
                <label className="ss-rs-label" htmlFor="rsContact">
                  CONTACT DETAILS
                </label>
                <input
                  type="text"
                  id="rsContact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder={rsvp.fields.contactPlaceholder}
                />
              </div>

              {/* Optional Blessing / Message */}
              <div className="ss-rs-field">
                <label className="ss-rs-label" htmlFor="rsMessage">
                  MESSAGE FOR THE COUPLE
                </label>
                <textarea
                  id="rsMessage"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={rsvp.fields.messagePlaceholder}
                  rows="2"
                />
              </div>

              {error && <p className="ss-rs-error">{error}</p>}

              {/* Submit Button */}
              <div className="ss-rs-submit-wrap">
                <button type="submit" className="ss-rs-submit-btn">
                  {rsvp.fields.submitButtonText}
                </button>
              </div>
            </form>
          ) : (
            /* Confirmation Card */
            <div className="ss-rs-thankyou animate-fade">
              <h3 className="ss-rs-ty-title">{rsvp.confirmation.title}</h3>
              <p className="ss-rs-ty-msg">
                {formData.attending === "yes"
                  ? rsvp.confirmation.acceptMessage
                  : rsvp.confirmation.declineMessage}
              </p>
              <div className="ss-rs-ty-couple">
                {weddingConfig.couple.groom} & {weddingConfig.couple.bride}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
