import React, { useState } from "react";
import weddingConfig from "./config/weddingConfig";
import EnvelopeIntro from "./components/EnvelopeIntro";
import WeddingCover from "./components/WeddingCover";
import InvitationMessage from "./components/InvitationMessage";
import SaveTheDate from "./components/SaveTheDate";
import WeddingCelebrations from "./components/WeddingCelebrations";
import DressCode from "./components/DressCode";
import RSVP from "./components/RSVP";
import OurStory from "./components/OurStory";
import MusicController from "./components/MusicController";
import PetalsShower from "./components/PetalsShower";
import "./styles/global.css";

/**
 * Master Luxury Indian Wedding Invitation Template
 * Reusable, configuration-driven, mobile-first design.
 */
export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [shouldPlayMusic, setShouldPlayMusic] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    setShouldPlayMusic(true);
  };

  return (
    <div className="invitation-app">
      {/* Welcome Embossed Envelope with Tap to Open */}
      {weddingConfig.envelopeCover.enabled && (
        <EnvelopeIntro
          onOpen={handleOpenInvitation}
          isOpened={isOpened}
        />
      )}

      {/* Atmospheric Petal Shower */}
      {/* <PetalsShower /> */}

      {/* Main Mobile-First Stationery Container */}
      <main className="invitation-container" role="main">
        {/* SECTION 1: Cinematic Wedding Cover */}
        <WeddingCover />

        {/* SECTION 2: Invitation Message */}
        <InvitationMessage />

        {/* SECTION 4: Save the Date & Real-Time Countdown */}
        <SaveTheDate />

        {/* SECTION 5: Wedding Celebrations (Events) */}
        <WeddingCelebrations />

        {/* SECTION 3: Dress Code (Golden Clothing Rack) */}
        {/* <DressCode /> */}

        {/* SECTION 7: RSVP (Burgundy Envelope & Deckle Card) */}
        {/* <RSVP /> */}

        {/* SECTION 6: Our Story (Polaroid Flip Photo Presentation) */}
        <OurStory />
      </main>

      {/* SECTION 8: Floating Background Music Controller */}
      <MusicController
        shouldPlay={shouldPlayMusic}
        onTogglePlay={() => {}}
      />
    </div>
  );
}
