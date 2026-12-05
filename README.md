# Manish Surya Wedding Invitation — Digital Master Template

A production-ready, highly customizable, mobile-first luxury digital wedding invitation website crafted for premium wedding stationery and invitation businesses.

Inspired by handcrafted royal Indian stationery, embossed ivory paper, burgundy wax seals, marigold floral garlands, and watercolor wedding artwork.

---

## 🌟 Key Features

1. **Cinematic Welcome Envelope (Opening Experience)**
   - Embossed floral paper texture with 3D botanical wax seal.
   - Interactive **"TAP TO OPEN"** prompt with glowing chevron shimmer.
   - Unfolding envelope animation that smoothly reveals the royal invitation and initiates audio playback.

2. **Full-Screen Wedding Cover**
   - Top hanging marigold (*Genda Phool*) garlands.
   - Elegant editorial serif typography with couple names, "weds" script, and scroll prompt.
   - Traditional Indian mandap backdrop with havan fire, floral pillars, and garden pathway.
   - Ambient floating marigold petals gently drifting across the screen.
   - Deckle torn paper transition into the ceremony message.

3. **Invitation Message**
   - Warm cream parchment background.
   - Editorial typography and delicate gold diamond dividers.

4. **Save The Date & Live Countdown**
   - Embossed torn parchment card displaying day, date, and time.
   - **Functional "ADD TO CALENDAR" button** generating standard `.ics` calendar invites.
   - **Live real-time ticking countdown timer** displaying Days, Hours, Minutes, and Seconds until the auspicious Muhurat.

5. **Wedding Celebrations (Events)**
   - Alternating editorial layout with dedicated watercolor illustrations:
     - **Mehendi Ceremony**
     - **Haldi Ceremony**
     - **Sangeet Night**
     - **Wedding Ceremony**
     - **Wedding Reception**
   - Functional **"GET DIRECTIONS"** links opening Google Maps for each venue.

6. **Interactive Dress Code (Golden Wardrobe Rack)**
   - Golden metallic clothing rack displaying traditional Indian attire on hangers.
   - Event-based tabs, dot pagination, and touch-swipe navigation.
   - Women & Men styling notes with color palette swatches for every ceremony.

7. **Interactive RSVP Envelope & Deckle Card**
   - Rich burgundy envelope with emerging ivory deckle-edge card and wax seal.
   - Form fields: Name, Joyfully Accept / Regretfully Decline toggle, dynamic Guest Count selector, Contact Details, and Blessing textarea.
   - Confetti petal burst on acceptance and elegant confirmation view.

8. **Our Story (Polaroid Flip Photo Album)**
   - Real deckle-edged polaroid photos pinned with a deep burgundy monogram wax seal (`SA`).
   - Interactive click / touch-swipe to turn and flip between photographs.

9. **Floating Background Music Controller**
   - Fixed burgundy audio button at bottom-right.
   - Play/pause toggle with soundwave pulse ring.
   - Elegant classical soundtrack (*Ludovico Einaudi — Divenire*).

---

## 🛠️ Architecture & 2-Minute Customization

All couple details, dates, venues, illustrations, and styling are decoupled into a single centralized configuration file:

📁 **`src/config/weddingConfig.js`**

To customize this master template for a new client:
```javascript
export const weddingConfig = {
  couple: {
    bride: "Surya",
    groom: "Manish",
    monogram: "MS",
  },
  saveTheDate: {
    dateFormatted: "20 FEB 2027",
    dayName: "Saturday",
    timeDescription: "Four in the afternoon",
    targetIsoDate: "2027-02-20T16:00:00+05:30", // Drives live countdown
  },
  celebrations: {
    events: [
      /* Customize event dates, venues, map links, and illustrations */
    ]
  },
  dressCode: {
    categories: [
      /* Customize clothing rack images, colors, and dress code notes */
    ]
  },
  ourStory: {
    photos: [
      /* Add couple photos, dates, and captions */
    ]
  }
};
```

---

## 🚀 Running & Deploying

### Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

The optimized static production output will be generated in `dist/`, ready to deploy immediately to **Vercel, Netlify, Cloudflare Pages, or AWS S3**.
