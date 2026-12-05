/**
 * WEDDING INVITATION MASTER CONFIGURATION
 * -------------------------------------------------------------
 * This configuration file drives the entire wedding invitation.
 * To customize for a new client/couple, simply edit the values below.
 * No component code changes are required.
 */

export const weddingConfig = {
  // --- COUPLE DETAILS ---
  couple: {
    bride: "Surya",
    brideLastName: "Guru",
    groom: "Manish",
    groomLastName: "Shah",
    monogram: "MS", // Used on wax seals and accents
  },

  // --- HERO & COVER SECTION ---
  hero: {
    kicker: "THE WEDDING OF",
    connector: "weds",
    scrollPrompt: "SCROLL DOWN",
    tagline: "TWO SOULS\nONE DESTINY",
    subTagline: "A bond blessed for seven lifetimes",
    // Authentic artwork assets
    garlandImage: "/garland.webp",
    mandapVideo: "/hero-bg.mp4",
    mandapFallbackImage: "/welcome-bg.webp",
  },

  // --- WELCOME ENVELOPE OVERLAY ---
  envelopeCover: {
    enabled: true,
    tapToOpenText: "TAP TO OPEN",
    waxSealImage: "/wax-seal.webp",
    envelopeTexture: "/welcome-bg.webp",
    envelopeVideo: "/welcome-bg.mp4",
  },

  // --- INVITATION MESSAGE SECTION ---
  invitationMessage: {
    // Optional couple photo inside deckle paper frame (e.g., "/1.webp" or null for pure authentic stationery)
    couplePhoto: null,
    greeting: "Dear Friends and Family,",
    body: "Join us for an evening of love, laughter, blessings, and unforgettable memories as we begin our forever.",
  },

  // --- SAVE THE DATE & COUNTDOWN ---
  saveTheDate: {
    kicker: "MARK YOUR CALENDAR",
    title: "SAVE THE DATE",
    dateFormatted: "20 FEB 2027",
    dayName: "SATURDAY",
    timeDescription: "Four in the afternoon",
    calendarButtonText: "ADD TO CALENDAR",
    // Target ISO date string used for the live ticking countdown
    targetIsoDate: "2027-02-20T16:00:00+05:30",
    countdownHeading: "Counting down to",
    countdownSubheading: "OUR SPECIAL DAY",
    countdownFooter: "Until we say forever",
    scrollTexture: "/paper.webp",
    // Calendar event payload for "Add to Calendar"
    calendarEvent: {
      title: "Wedding of Manish & Surya",
      description: "Join us to celebrate the wedding ceremony of Manish & Surya.",
      location: "Ambika Resort, LALAKHEDA ROAD, BYPASS, Jaora, Madhya Pradesh",
      startDate: "20270220T160000",
      endDate: "20260220T220000",
    },
  },

  // --- WEDDING CELEBRATIONS (EVENTS) ---
  celebrations: {
    kicker: "You are invited to our",
    title: "CELEBRATIONS",
    events: [
      {
        id: "engagement",
        title: "ENGAGEMENT CEREMONY",
        date: "Friday, 19 February 2027",
        time: "10:30 AM onwards",
        venueName: "Ambika Resort",
        // venueAddress: "Emerald Convention Centre, Kochi",
        mapUrl: "https://maps.app.goo.gl/ijmJAFv9R9jFVRMcA",
        illustration: "/engagementc21.png",
        imagePosition: "left", // 'left' or 'right'
      },
      {
        id: "haldi",
        title: "HALDI CARNIVAL",
        date: "Friday, 19 February 2027",
        time: "1:00 PM onwards",
        venueName: "Ambika Resort",
        // venueAddress: "Emerald Convention Centre, Kochi",
        mapUrl: "https://maps.app.goo.gl/ijmJAFv9R9jFVRMcA",
        illustration: "/carnivalhaldi.png",
        imagePosition: "right",
      },
      {
        id: "djnight",
        title: "DJ NIGHT",
        date: "Friday, 19 February 2027",
        time: "6:30 PM onwards",
        venueName: "Ambika Resort",
        // venueAddress: "Emerald Convention Centre, Kochi",
        mapUrl: "https://maps.app.goo.gl/ijmJAFv9R9jFVRMcA",
        illustration: "/DjNight.png",
        imagePosition: "left",
      },
       {
        id: "groomprocession",
        title: "GROOM'S PROCESSION",
        date: "Saturday, 20 February 2027",
        time: "10:30 AM",
        venueName: "Ambika Resort",
        // venueAddress: "Emerald Convention Centre, Kochi",
        mapUrl: "https://maps.app.goo.gl/ijmJAFv9R9jFVRMcA",
        illustration: "/baratgroom.png",
        imagePosition: "right",
      },
      {
        id: "reception",
        title: "WEDDING RECEPTION",
        date: "Saturday, 20 February 2027",
        time: "11:00 AM onwards",
        venueName: "Ambika Resort",
        // venueAddress: "Emerald Convention Centre, Kochi",
        mapUrl: "https://maps.app.goo.gl/ijmJAFv9R9jFVRMcA", 
        illustration: "/reception.webp",
        imagePosition: "left",
      },
        {
        id: "wedding",
        title: "WEDDING CEREMONY",
        date: "Saturday, 20 February 2027",
        time: "Under the Twilight Sky",
        venueName: "Ambika Resort",         
        // venueAddress: "Emerald Convention Centre, Kochi",
        mapUrl: "https://maps.app.goo.gl/ijmJAFv9R9jFVRMcA", 
        illustration: "/wedding.webp",
        imagePosition: "right",
      },
    ],
  },

  // --- DRESS CODE (CLOTHING RACK EDITORIAL) ---
  dressCode: {
    kicker: "WHAT TO WEAR",
    title: "Dress Code",
    swipePrompt: "SWIPE TO EXPLORE",
    categories: [
      {
        id: "mehendi",
        name: "MEHENDI",
        rackImage: "/mehendi-dc.webp",
        womenDescription: "Flowing greens — lehengas, sharara sets or light florals",
        menDescription: "Ivory kurta with a printed nehru jacket",
        palette: ["#829356", "#4E6642", "#BAC8A2", "#EBE2D0"],
      },
      {
        id: "haldi",
        name: "HALDI",
        rackImage: "/haldi-dc.webp",
        womenDescription: "Marigold yellows in cotton, chiffon or georgette",
        menDescription: "Mustard or turmeric kurta with churidar",
        palette: ["#E8A020", "#F5C344", "#E47720", "#F6EEDC"],
      },
      {
        id: "sangeet",
        name: "SANGEET",
        rackImage: "/sangeet-dc.webp",
        womenDescription: "Shimmer and metallics — something made to dance in",
        menDescription: "Black or gold bandhgala with tailored trousers",
        palette: ["#8B3A62", "#C29B7A", "#7B8C8E", "#D5BEA8"],
      },
      {
        id: "wedding",
        name: "WEDDING CEREMONY",
        rackImage: "/wedding-dc.webp",
        womenDescription: "Traditional silk sarees, Kanjeevaram or Banarasi weaves in auspicious reds and golds",
        menDescription: "Classic cream sherwani, dhoti or silk kurta with gold zari border",
        palette: ["#8B2332", "#B8860B", "#F5DEB3", "#4A0E17"],
      },
      {
        id: "reception",
        name: "WEDDING RECEPTION",
        rackImage: "/reception-dc.webp",
        womenDescription: "Evening gowns or shimmer sarees in soft metallics",
        menDescription: "Tuxedo or a three-piece suit",
        palette: ["#CFB997", "#C0C0C0", "#2B3A4A", "#1C1C1C"],
      },
    ],
  },

  // --- RSVP SECTION ---
  rsvp: {
    kicker: "KINDLY REPLY",
    title: "RSVP",
    deadlineText: "Please let us know by",
    deadlineDate: "20 November 2026",
    envelopeTexture: "/envelope.webp",
    waxSealImage: "/wax-seal.webp",
    options: {
      acceptText: "JOYFULLY ACCEPT",
      declineText: "REGRETFULLY DECLINE",
    },
    fields: {
      namePlaceholder: "Your Name",
      contactPlaceholder: "Email or Phone Number",
      guestCountLabel: "Number of Guests",
      guestCountOptions: [1, 2, 3, 4, 5],
      messagePlaceholder: "A note or blessing for the couple (optional)",
      submitButtonText: "SEND REPLY",
    },
    confirmation: {
      title: "Thank You!",
      acceptMessage: "We are overjoyed that you will be joining us for our special celebrations!",
      declineMessage: "You will be dearly missed, but we carry your love and blessings with us.",
    },
  },

  // --- OUR STORY (POLAROID CAROUSEL) ---
  ourStory: {
    kicker: "OUR STORY",
    title: "Moments to treasure",
    subtitle: "Swipe left or right to turn the photo",
    waxSealImage: "/wax-seal.webp",
    photos: [
      {
        id: 1,
        image: "/1.jpeg",
        caption: "Where it all began — memories carved by the lake",
        date: "Spring 2026",
      },
      {
        id: 2,
        image: "/2.jpeg",
        caption: "A promise of forever under golden skies",
        date: "Autumn 2026",
      },
    ],
  },

  // --- BACKGROUND MUSIC CONTROLLER ---
  music: {
    enabled: true,
    audioSrc: "/background-music.mp3",
    trackName: "Ludovico Einaudi — Divenire",
    autoPlayPrompt: true, // Prompt upon envelope opening
  },

  // --- THEME & COLOR PALETTE ---
  theme: {
    primaryIvory: "#FAF6EE",
    warmPaper: "#F4EBDD",
    burgundy: "#741D32",
    burgundyDark: "#521221",
    gold: "#B79B6B",
    goldBright: "#D4AF37",
    marigold: "#E9A12A",
    textDark: "#2F2721",
    textMuted: "#79654D",
    olive: "#929176",
  },
};

export default weddingConfig;
