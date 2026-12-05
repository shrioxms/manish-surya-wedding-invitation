import React, { useState } from "react";
import weddingConfig from "../config/weddingConfig";

/**
 * OurStory Component (Section 6)
 * Physical photograph presentation with irregular torn white paper borders,
 * slight photo tilt, deep burgundy wax seal pinning the photograph,
 * and interactive swipe/click flip between photos.
 */
export default function OurStory() {
  const { ourStory, couple } = weddingConfig;
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  const totalPhotos = ourStory.photos.length;
  const currentPhoto = ourStory.photos[activePhotoIdx];

  const handleNextPhoto = () => {
    if (isFlipping) return;
    setIsFlipping(true);
    setTimeout(() => {
      setActivePhotoIdx((prev) => (prev + 1) % totalPhotos);
      setIsFlipping(false);
    }, 280);
  };

  const handlePrevPhoto = () => {
    if (isFlipping) return;
    setIsFlipping(true);
    setTimeout(() => {
      setActivePhotoIdx((prev) => (prev - 1 + totalPhotos) % totalPhotos);
      setIsFlipping(false);
    }, 280);
  };

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) {
        handleNextPhoto();
      } else {
        handlePrevPhoto();
      }
    }
    setTouchStartX(null);
  };

  return (
    <section id="ssGallery" className="ss-gallery-section" aria-labelledby="ssGalleryTitle">
      <p className="ss-ga-eyebrow">{ourStory.kicker}</p>
      <h2 className="ss-ga-title" id="ssGalleryTitle">
        {ourStory.title}
      </h2>
      <p className="ss-ga-instruction" id="ssGalleryHint">
        {ourStory.subtitle}
      </p>

      {/* Physical Photo Container */}
      <div
        className="ss-ga-stack"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={handleNextPhoto}
        role="button"
        tabIndex={0}
        aria-label="Tap to view next photo"
      >
        {/* Burgundy Wax Seal with Monogram */}
        <div className="ss-ga-wax-seal" aria-hidden="true">
          <div className="ss-ga-seal-circle">
            <span className="ss-ga-seal-monogram">{couple.monogram}</span>
          </div>
        </div>

        {/* Photo Card with Torn Deckle Border */}
        <div className={`ss-ga-card-wrap ${isFlipping ? "ss-ga-turning" : ""}`}>
          <figure className="ss-ga-card ss-ga-card--front">
            <div className="ss-ga-photo-frame">
              <img
                src={currentPhoto.image}
                alt={currentPhoto.caption || "Couple photo"}
                draggable="false"
              />
            </div>
            {currentPhoto.caption && (
              <figcaption className="ss-ga-caption">
                <span className="caption-text">{currentPhoto.caption}</span>
                {currentPhoto.date && <span className="caption-date">{currentPhoto.date}</span>}
              </figcaption>
            )}
          </figure>
        </div>

        {/* Subtle Indicators */}
        <div className="ss-ga-counter">
          {activePhotoIdx + 1} / {totalPhotos}
        </div>
      </div>
    </section>
  );
}
