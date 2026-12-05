import React from "react";

/**
 * PetalsShower Component
 * Generates floating, rotating marigold petals that drift across the invitation
 * creating an authentic celebratory ambiance.
 */
export default function PetalsShower() {
  const petals = Array.from({ length: 14 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 96}%`,
    animationDelay: `${(i * 1.8).toFixed(1)}s`,
    animationDuration: `${(10 + Math.random() * 8).toFixed(1)}s`,
    size: `${(14 + Math.random() * 12).toFixed(0)}px`,
    opacity: (0.4 + Math.random() * 0.45).toFixed(2),
  }));

  return (
    <div className="ss-petals-overlay" aria-hidden="true">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="ss-floating-petal"
          style={{
            left: petal.left,
            animationDelay: petal.animationDelay,
            animationDuration: petal.animationDuration,
            width: petal.size,
            height: petal.size,
            opacity: petal.opacity,
          }}
        />
      ))}
    </div>
  );
}
