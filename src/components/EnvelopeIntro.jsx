// import React, { useState, useRef } from "react";
// import weddingConfig from "../config/weddingConfig";

// /**
//  * EnvelopeIntro Component
//  * Renders the initial embossed floral ivory envelope with wax seal.
//  * On tap, triggers opening transition (video or wax seal lift) and music playback.
//  */
// export default function EnvelopeIntro({ onOpen, isOpened }) {
//   const [opening, setOpening] = useState(false);
//   const videoRef = useRef(null);

//   const handleOpen = () => {
//     if (opening || isOpened) return;
//     setOpening(true);

//     // If opening video exists, play it then trigger onOpen
//     if (videoRef.current) {
//       videoRef.current.style.display = "block";
//       videoRef.current.play().then(() => {
//         // Let video play for opening effect (~1.5s - 2s)
//         setTimeout(() => {
//           onOpen();
//         }, 1800);
//       }).catch(() => {
//         // Fallback if autoplay restricted
//         setTimeout(() => {
//           onOpen();
//         }, 800);
//       });
//     } else {
//       setTimeout(() => {
//         onOpen();
//       }, 800);
//     }
//   };

//   if (isOpened) return null;

//   return (
//     <div
//       id="weiOverlay"
//       className={`wei-overlay ${opening ? "wei-opening" : ""}`}
//       onClick={handleOpen}
//       role="button"
//       tabIndex={0}
//       aria-label="Tap to open wedding invitation"
//     >
//       {/* Background static embossed envelope */}
//       <img
//         id="weiImg"
//         src={weddingConfig.envelopeCover.envelopeTexture}
//         alt="Open your invitation"
//         draggable="false"
//       />

//       {/* Opening cinematic video */}
//       <video
//         ref={videoRef}
//         id="weiVideo"
//         className="wei-video"
//         playsInline
//         webkit-playsinline="true"
//         muted
//         preload="auto"
//         style={{ display: "none" }}
//       >
//         <source src={weddingConfig.envelopeCover.envelopeVideo} type="video/mp4" />
//       </video>

//       {/* Tap to open prompt with pulsing chevron */}
//       <div id="weiTapWrap" className="wei-tap-wrap">
//         <div className="wei-chevron" aria-hidden="true">
//           <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#79654D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//             <polyline points="18 15 12 9 6 15" />
//           </svg>
//         </div>
//         <div id="weiTapLabel" className="wei-tap-label">
//           {weddingConfig.envelopeCover.tapToOpenText}
//         </div>
//       </div>
//     </div>
//   );
// }




import React, { useState, useRef } from "react";
import weddingConfig from "../config/weddingConfig";

export default function EnvelopeIntro({ onOpen, isOpened }) {
  const [opening, setOpening] = useState(false);
  const [videoError, setVideoError] = useState("");
  const videoRef = useRef(null);

  const handleOpen = async (e) => {
    e.stopPropagation();

    if (opening || isOpened) return;

    const video = videoRef.current;

    if (!video) {
      setVideoError("Video element not found");
      return;
    }

    setOpening(true);
    setVideoError("");

    video.style.display = "block";
    video.currentTime = 0;

    video.onended = () => {
      console.log(
  "Video URL:",
  weddingConfig.envelopeCover.envelopeVideo
);
      console.log("FULL VIDEO COMPLETED");
      onOpen();
    };

    video.onerror = () => {
      console.error("Video error:", video.error);
      setVideoError("Unable to load video. Check video URL.");
      setOpening(false);
    };

    try {
      await video.play();
      console.log("VIDEO PLAYING:", video.currentSrc);
    } catch (error) {
      console.error("PLAY ERROR:", error);
      setVideoError(error.message);
      setOpening(false);
    }
  };

  if (isOpened) return null;

  return (
    <div
      id="weiOverlay"
      className={`wei-overlay ${opening ? "wei-opening" : ""}`}
    >
      <img
        id="weiImg"
        src={weddingConfig.envelopeCover.envelopeTexture}
        alt="Wedding envelope"
        draggable="false"
      />

      <video
        ref={videoRef}
        id="weiVideo"
        className="wei-video"
        playsInline
        muted
        preload="auto"
        style={{ display: "none" }}
      >
        <source
          src={weddingConfig.envelopeCover.envelopeVideo}
          type="video/mp4"
        />
      </video>

      {!opening && (
        <div
          id="weiTapWrap"
          className="wei-tap-wrap"
          onClick={handleOpen}
        >
          <div className="wei-chevron">⌃</div>
          <div id="weiTapLabel" className="wei-tap-label">
            {weddingConfig.envelopeCover.tapToOpenText}
          </div>
        </div>
      )}

      {videoError && (
        <div style={{
          position: "absolute",
          zIndex: 20,
          bottom: "20px",
          color: "red",
          background: "white",
          padding: "10px"
        }}>
          {videoError}
        </div>
      )}
    </div>
  );
}
