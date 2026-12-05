import React, { useState, useRef, useEffect } from "react";
import weddingConfig from "../config/weddingConfig";

/**
 * DressCode Component (Section 3)
 * Luxury fashion editorial presentation with golden wardrobe rolling rack,
 * lehenga/sherwani watercolor illustrations, Women/Men styling notes,
 * color palette swatches, and touch swipe / arrow navigation.
 */
export default function DressCode() {
  const { dressCode } = weddingConfig;
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchDeltaX, setTouchDeltaX] = useState(0);
  const totalCategories = dressCode.categories.length;

  const currentCategory = dressCode.categories[activeIndex] || dressCode.categories[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : totalCategories - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < totalCategories - 1 ? prev + 1 : 0));
  };

  const handleDotClick = (index) => {
    setActiveIndex(index);
  };

  // Touch Swipe Handlers
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchDeltaX(0);
  };

  const handleTouchMove = (e) => {
    if (touchStartX === null) return;
    const currentX = e.touches[0].clientX;
    setTouchDeltaX(currentX - touchStartX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null) return;
    const threshold = 45; // swipe sensitivity in px
    if (touchDeltaX < -threshold) {
      handleNext();
    } else if (touchDeltaX > threshold) {
      handlePrev();
    }
    setTouchStartX(null);
    setTouchDeltaX(0);
  };

  return (
    <section id="ssDress" className="ss-dress-section">
      {/* Section Headings */}
      <div className="ss-dc-head">
        <span className="ss-dc-l1">{dressCode.kicker}</span>
        <h2 className="ss-dc-l2">{dressCode.title}</h2>
        <div className="ss-dc-orn" aria-hidden="true">
          <i></i>
          <span>◆</span>
          <i></i>
        </div>
      </div>

      {/* Function Category Name */}
      <div id="ssDcName" className="ss-dc-active-name" aria-live="polite">
        <h3>{currentCategory.name}</h3>
      </div>

      {/* Golden Clothing Rack Stage */}
      <div
        id="ssDcStage"
        className="ss-dc-stage-wrap"
        role="group"
        aria-label="Dress code by event"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Navigation Arrows */}
        <button
          type="button"
          className="ss-dc-arrow ss-dc-prev"
          id="ssDcPrev"
          onClick={handlePrev}
          aria-label="Previous event dress code"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14.5 5.5 L8 12 L14.5 18.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <button
          type="button"
          className="ss-dc-arrow ss-dc-next"
          id="ssDcNext"
          onClick={handleNext}
          aria-label="Next event dress code"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9.5 5.5 L16 12 L9.5 18.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Rack Artwork Card */}
        <div className="ss-dc-rack-display">
          <img
            key={currentCategory.id}
            src={currentCategory.rackImage}
            alt={`${currentCategory.name} dress code outfits`}
            className="ss-dc-rack-img animate-fade"
            draggable="false"
          />
        </div>
      </div>

      {/* Dress Code Editorial Details */}
      <div id="ssDcInfo" className="ss-dc-info-container animate-fade" key={`info-${currentCategory.id}`}>
        {currentCategory.womenDescription && (
          <div className="ss-dc-desc-row">
            <span className="ss-dc-role-label">WOMEN</span>
            <p className="ss-dc-role-text">{currentCategory.womenDescription}</p>
          </div>
        )}

        {currentCategory.menDescription && (
          <div className="ss-dc-desc-row">
            <span className="ss-dc-role-label">MEN</span>
            <p className="ss-dc-role-text">{currentCategory.menDescription}</p>
          </div>
        )}

        {/* Color Palette Swatches */}
        {currentCategory.palette && currentCategory.palette.length > 0 && (
          <div className="ss-dc-palette" aria-label="Recommended color palette">
            {currentCategory.palette.map((color, i) => (
              <span
                key={i}
                className="ss-dc-swatch"
                style={{ backgroundColor: color }}
                title={`Color option ${i + 1}: ${color}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Carousel Dots */}
      <div id="ssDcDots" className="ss-dc-dots" role="tablist" aria-label="Event selection">
        {dressCode.categories.map((cat, i) => (
          <button
            key={cat.id || i}
            type="button"
            role="tab"
            aria-selected={i === activeIndex}
            aria-label={cat.name}
            className={`ss-dc-dot ${i === activeIndex ? "ss-dc-dot--active" : ""}`}
            onClick={() => handleDotClick(i)}
          />
        ))}
      </div>

      {/* Swipe Hint */}
      <p className="ss-dc-hint">{dressCode.swipePrompt}</p>
    </section>
  );
}
