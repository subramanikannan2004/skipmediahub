/* ==========================================================================
   SKIP MEDIA HUB — SITE CONTENT
   --------------------------------------------------------------------------
   ✏️  Everything you will ever need to change lives in THIS file.
       Add a video, change a price, add a client logo — edit here, save,
       refresh the page. You never need to touch the HTML / CSS / main.js.
   ========================================================================== */

/* Your videos live in  assets/videos/ , cover images in  assets/img/posters/ */

window.SITE = {
  /* ---------------------------------------------------------------- BRAND */
  brand: {
    name: "Skip Media Hub",
    location: "Sivagangai, Tamil Nadu",
    available: true,                         // false = hides the green "booking" pill
    availabilityText: "Booking new projects",
  },

  /* -------------------------------------------------------------- CONTACT */
  contact: {
    phoneDisplay: "+91 97871 75693",
    whatsapp: "919787175693",                // country code + number, no "+" or spaces
    email: "skipmediahub@gmail.com",
  },

  socials: [
    { name: "Instagram", handle: "@skip_media_hub", url: "https://www.instagram.com/skip_media_hub" },
    { name: "YouTube",   handle: "@skipmediahub",   url: "https://youtube.com/@skipmediahub" },
  ],

  /* ----------------------------------------------------------- CATEGORIES
     Each category gets its own shareable link:  work.html?c=<id>
     e.g.  https://www.skipmediahub.com/work.html?c=ads
     A category with no videos is hidden automatically.                    */
  categories: [
    // signature: true → shown as a big card at the top of "What we make"
    { id: "talking-head", name: "Talking Head",            signature: true, blurb: "Founders, creators and podcasts — clean cuts, punchy captions, built to build trust." },
    { id: "ai",           name: "AI Videos",               signature: true, blurb: "AI-generated scenes and characters blended into real stories and ads." },
    { id: "storytelling", name: "Storytelling",            signature: true, blurb: "Cinematic narrative edits paced for emotion — films people actually finish." },
    { id: "beat",         name: "Beat-Sync Edits",         signature: true, blurb: "Fast cuts, speed ramps and transitions timed to every beat of the music." },
    { id: "food",         name: "Food & Restaurant",       blurb: "Café, restaurant and food-brand reels that make people hungry." },
    { id: "real-estate",  name: "Real Estate & Construction", blurb: "Home walkthroughs, plot showcases and builder brand reels." },
    { id: "retail",       name: "Retail & Product Promos", blurb: "Store promos, product demos and sale ads that drive footfall." },
    { id: "agri",         name: "Agriculture & Farming",   blurb: "Farm stories and agri-product films for creators and brands." },
    { id: "corporate",    name: "Corporate & Brand Films", blurb: "Brand films and company promos for businesses." },
    { id: "motion",       name: "Motion Graphics",         blurb: "Kinetic type, UI animation and animated call-outs." },
    { id: "events",       name: "Events, Music & Fashion", blurb: "Event films, music reels, BTS and fashion drops." },
  ],

  /* --------------------------------------------------------------- VIDEOS
     type:   "file"      → src = path or URL to an .mp4
             "youtube"   → src = the video ID (the part after v= or /shorts/)
             "drive"     → src = Google Drive file ID (file must be "Anyone with the link")
             "vimeo"     → src = Vimeo video ID
             "instagram" → src = full reel/post URL  (add a poster image!)
     ratio:  "9:16" | "16:9" | "1:1" | "4:5"
     categories: one or more category ids from the list above
     thumbTime: (optional) second to use as the preview frame, e.g. 4
     poster: (optional) path to a .jpg cover image — loads fastest
     featured: false → also shows on the home page. The first 5 featured
     videos also play inside the phones at the top of the home page.       */
  videos: [
    {
      id: "day-1-story",
      label: "My story · Storytelling",
      title: "Day 1 — The Story Behind Skip Media Hub",
      client: "Founder's story · 30 Days series",
      categories: ["storytelling", "talking-head"],
      type: "file",
      src: "assets/videos/day-1-story.mp4",
      poster: "assets/img/posters/day-1-story.jpg",
      ratio: "9:16",
      duration: "1:18",
      tags: ["Storytelling", "Personal story", "Cinematic"],
      description: "Day 1 of my 30-day series — who I am, why I edit, and how Skip Media Hub began.",
      featured: true,
      hero: true,
    },
    {"id": "leymoon-3am", "title": "3 AM Cravings Reel", "client": "Leymoon", "categories": ["food", "beat"], "type": "file", "src": "assets/videos/leymoon-3am.mp4", "poster": "assets/img/posters/leymoon-3am.jpg", "ratio": "9:16", "duration": "0:33", "tags": ["Food reel", "Beat sync"], "featured": true},
    {
      id: "power-tools-promo",
      title: "Power Tools Launch Promo",
      client: "Kural 360",
      categories: ["retail", "motion", "beat"],
      type: "file",
      src: "assets/videos/power-tools-promo.mp4",
      poster: "assets/img/posters/power-tools-promo.jpg",
      ratio: "9:16",
      duration: "1:05",
      tags: ["Glow tracing", "Motion graphics", "Product promo"],
      description: "Retail product promo with animated glow traces that pull the eye to every tool in the kit.",
      featured: true,
    },
    {
      id: "excavator-showcase",
      title: "Mini Excavator Showcase",
      client: "Kural 360",
      categories: ["retail"],
      type: "file",
      src: "assets/videos/excavator-showcase.mp4",
      poster: "assets/img/posters/excavator-showcase.jpg",
      ratio: "9:16",
      duration: "1:09",
      tags: ["Product showcase", "B-roll", "Sound design"],
      description: "Heavy-machinery walkaround cut to rhythm so every feature lands on the beat.",
      featured: false,
    },
    {
      id: "areca-farm-story",
      title: "Areca Farm Story",
      client: "Mr Vivasaya Tamilan",
      categories: ["agri", "storytelling"],
      type: "file",
      src: "assets/videos/areca-farm-story.mp4",
      poster: "assets/img/posters/areca-farm-story.jpg",
      ratio: "9:16",
      duration: "0:36",
      tags: ["Agri content", "B-roll", "Creator edit"],
      description: "Farm-to-feed creator content — lush B-roll and a tight story for an agriculture channel.",
      featured: false,
    },

    {
      id: "family-story-film",
      title: "Family Story Ad Film",
      client: "",
      categories: ["storytelling"],
      type: "file",
      src: "assets/videos/family-story-film.mp4",
      poster: "assets/img/posters/family-story-film.jpg",
      ratio: "9:16",
      duration: "1:10",
      tags: ["Narrative", "Ad film", "Emotion"],
      description: "A short narrative film set in a family living room — pacing and music carry the message.",
      featured: false,
    },

    {"id": "kangeyan-portal", "title": "Kangeyan — AI Portal Talk", "client": "Kangeyan Nature's Bounty", "categories": ["ai", "talking-head", "agri"], "type": "file", "src": "assets/videos/kangeyan-portal.mp4", "poster": "assets/img/posters/kangeyan-portal.jpg", "ratio": "9:16", "duration": "0:50", "tags": ["AI portal effect", "Talking head", "Agri brand"], "featured": true},
    {"id": "urbandos-launch", "title": "UrbanDos — AI T-shirt Launch", "client": "UrbanDos", "categories": ["ai"], "type": "file", "src": "assets/videos/urbandos-launch.mp4", "poster": "assets/img/posters/urbandos-launch.jpg", "ratio": "9:16", "duration": "0:17", "tags": ["AI model", "Product launch", "Fashion"], "featured": true},
    {"id": "urbandos-live", "title": "UrbanDos — “The Wait Is Over” Teaser", "client": "UrbanDos", "categories": ["ai", "motion"], "type": "file", "src": "assets/videos/urbandos-live.mp4", "poster": "assets/img/posters/urbandos-live.jpg", "ratio": "9:16", "duration": "0:11", "tags": ["AI", "Kinetic type", "Brand teaser"], "featured": false},
    {"id": "malar-ai-presenter", "title": "Malar Energies — AI Presenter Ad", "client": "Malar Energies", "categories": ["ai"], "type": "file", "src": "assets/videos/malar-ai-presenter.mp4", "poster": "assets/img/posters/malar-ai-presenter.jpg", "ratio": "9:16", "duration": "0:40", "tags": ["AI presenter", "Solar", "Lead gen ad"], "featured": true},
    {"id": "malar-ai-story", "title": "Malar Energies — AI Solar Story", "client": "Malar Energies", "categories": ["ai", "storytelling"], "type": "file", "src": "assets/videos/malar-ai-story.mp4", "poster": "assets/img/posters/malar-ai-story.jpg", "ratio": "9:16", "duration": "0:44", "tags": ["AI presenter", "Storytelling", "Solar"], "featured": false},
    {"id": "leymoon-cafe", "title": "Leymoon Café Reel", "client": "Leymoon", "categories": ["food", "beat"], "type": "file", "src": "assets/videos/leymoon-cafe.mp4", "poster": "assets/img/posters/leymoon-cafe.jpg", "ratio": "9:16", "duration": "0:26", "tags": ["Food reel", "Color grade"], "featured": true},
    {"id": "fresh-fish", "title": "Fresh Fish Promo", "client": "Leymoon", "categories": ["food", "beat"], "type": "file", "src": "assets/videos/fresh-fish.mp4", "poster": "assets/img/posters/fresh-fish.jpg", "ratio": "9:16", "duration": "0:26", "tags": ["Food promo", "4K"], "featured": false},
    {"id": "leymoon-biriyani-offer", "title": "Biriyani Offer Ad", "client": "Leymoon", "categories": ["food"], "type": "file", "src": "assets/videos/leymoon-biriyani-offer.mp4", "poster": "assets/img/posters/leymoon-biriyani-offer.jpg", "ratio": "9:16", "duration": "0:02", "tags": ["Offer ad", "Text animation"], "featured": false},
    {"id": "pov-cafe-dance", "title": "POV Café Staff Reel", "client": "Leymoon", "categories": ["food", "events", "beat"], "type": "file", "src": "assets/videos/pov-cafe-dance.mp4", "poster": "assets/img/posters/pov-cafe-dance.jpg", "ratio": "9:16", "duration": "0:20", "tags": ["Trend reel", "Humor"], "featured": false},
    {"id": "cpk-house", "title": "House Walkthrough", "client": "CPK", "categories": ["real-estate"], "type": "file", "src": "assets/videos/cpk-house.mp4", "poster": "assets/img/posters/cpk-house.jpg", "ratio": "9:16", "duration": "1:29", "tags": ["Walkthrough", "Interior"], "featured": true},
    {"id": "cpk-couple-home", "title": "Dream Home Story", "client": "CPK", "categories": ["real-estate", "storytelling"], "type": "file", "src": "assets/videos/cpk-couple-home.mp4", "poster": "assets/img/posters/cpk-couple-home.jpg", "ratio": "9:16", "duration": "0:38", "tags": ["4K", "Storytelling"], "featured": false},
    {"id": "gopal-construction", "title": "Vijayagopal — Talking Head Reel", "client": "Vijayagopal (Gopalan)", "categories": ["talking-head"], "type": "file", "src": "assets/videos/gopal-construction.mp4", "poster": "assets/img/posters/gopal-construction.jpg", "ratio": "9:16", "duration": "0:47", "tags": ["Site footage"], "featured": false},
    {"id": "darling-appliances", "title": "Darling Appliances Sale Ad", "client": "Darling", "categories": ["motion"], "type": "file", "src": "assets/videos/darling-appliances.mp4", "poster": "assets/img/posters/darling-appliances.jpg", "ratio": "9:16", "duration": "0:09", "tags": ["Sale ad", "Motion graphics"], "featured": true},
    {"id": "laptop-shop", "title": "Laptop Store Promo", "client": "", "categories": ["retail"], "type": "file", "src": "assets/videos/laptop-shop.mp4", "poster": "assets/img/posters/laptop-shop.jpg", "ratio": "9:16", "duration": "0:58", "tags": ["Store promo"], "featured": false},
    {"id": "smart-locker", "title": "Smart Lock Demo", "client": "", "categories": ["retail"], "type": "file", "src": "assets/videos/smart-locker.mp4", "poster": "assets/img/posters/smart-locker.jpg", "ratio": "9:16", "duration": "0:53", "tags": ["Product demo"], "featured": false},
    {"id": "water-level", "title": "Water Level Controller Demo", "client": "", "categories": ["retail"], "type": "file", "src": "assets/videos/water-level.mp4", "poster": "assets/img/posters/water-level.jpg", "ratio": "9:16", "duration": "1:10", "tags": ["Product demo"], "featured": false},
    {"id": "mv-farm", "title": "Farm Story", "client": "Mr Vivasaya Tamilan", "categories": ["agri", "storytelling"], "type": "file", "src": "assets/videos/mv-farm.mp4", "poster": "assets/img/posters/mv-farm.jpg", "ratio": "9:16", "duration": "0:36", "tags": ["Agri content"], "featured": false},
    {"id": "coconut-water", "title": "Coconut Water Story", "client": "Mr Vivasaya Tamilan", "categories": ["agri", "storytelling"], "type": "file", "src": "assets/videos/coconut-water.mp4", "poster": "assets/img/posters/coconut-water.jpg", "ratio": "9:16", "duration": "1:08", "tags": ["Documentary style"], "featured": false},
    {"id": "sugarcane-field", "title": "Sugarcane Farmer Reel", "client": "Mr Vivasaya Tamilan", "categories": ["agri"], "type": "file", "src": "assets/videos/sugarcane-field.mp4", "poster": "assets/img/posters/sugarcane-field.jpg", "ratio": "9:16", "duration": "0:51", "tags": ["Agri content"], "featured": false},
    {"id": "kangeyan-brand-talk", "title": "Kangeyan — Brand Talk with Product Reveal", "client": "Kangeyan Nature's Bounty", "categories": ["talking-head", "agri"], "type": "file", "src": "assets/videos/kangeyan-brand-talk.mp4", "poster": "assets/img/posters/kangeyan-brand-talk.jpg", "ratio": "9:16", "duration": "0:31", "tags": ["Talking head", "Product pop-ups", "Motion graphics"], "featured": true},
    {"id": "malar-solar-ai", "title": "Malar Energies AI Solar Ad", "client": "Malar Energies", "categories": ["ai"], "type": "file", "src": "assets/videos/malar-solar-ai.mp4", "poster": "assets/img/posters/malar-solar-ai.jpg", "ratio": "9:16", "duration": "0:48", "tags": ["AI ad"], "featured": true},
    {"id": "assuvar-quality", "title": "Assuvar — Quality Engineering", "client": "Assuvar", "categories": ["corporate", "motion"], "type": "file", "src": "assets/videos/assuvar-quality.mp4", "poster": "assets/img/posters/assuvar-quality.jpg", "ratio": "16:9", "duration": "0:44", "tags": ["Motion graphics"], "featured": false},
    {"id": "assuvar-projects", "title": "Assuvar — 30+ Projects", "client": "Assuvar", "categories": ["corporate", "motion"], "type": "file", "src": "assets/videos/assuvar-projects.mp4", "poster": "assets/img/posters/assuvar-projects.jpg", "ratio": "16:9", "duration": "0:19", "tags": ["UI animation"], "featured": false},
    {"id": "thats-a-roar", "title": "That's a Roar — Event Film", "client": "", "categories": ["events", "beat"], "type": "file", "src": "assets/videos/thats-a-roar.mp4", "poster": "assets/img/posters/thats-a-roar.jpg", "ratio": "16:9", "duration": "0:56", "tags": ["Event", "16:9"], "featured": false},
    {"id": "solai-vibezz", "title": "Solai Vibezz Music Reel", "client": "Solai Vibezz", "categories": ["events", "beat"], "type": "file", "src": "assets/videos/solai-vibezz.mp4", "poster": "assets/img/posters/solai-vibezz.jpg", "ratio": "9:16", "duration": "1:03", "tags": ["Music", "Lifestyle"], "featured": true},
    {"id": "ud-streetwear", "title": "UrbanDos — AI T-shirt Showcase", "client": "UrbanDos", "categories": ["ai", "events"], "type": "file", "src": "assets/videos/ud-streetwear.mp4", "poster": "assets/img/posters/ud-streetwear.jpg", "ratio": "9:16", "duration": "0:19", "tags": ["AI model", "T-shirt promo", "Fashion"], "featured": true},
    {"id": "cafe-bts", "title": "Café Opening BTS", "client": "Leymoon", "categories": ["events"], "type": "file", "src": "assets/videos/cafe-bts.mp4", "poster": "assets/img/posters/cafe-bts.jpg", "ratio": "9:16", "duration": "0:37", "tags": ["BTS"], "featured": false},

    /* ✏️ EXAMPLES — copy one, remove the  //  and fill it in:
    // { id: "my-youtube-video", title: "Podcast Episode 12", client: "Channel name",
    //   categories: ["youtube"], type: "youtube", src: "dQw4w9WgXcQ", ratio: "16:9",
    //   duration: "18:40", tags: ["Podcast", "Multi-cam"], description: "", featured: false },
    // { id: "drive-reel", title: "Wedding Teaser", client: "", categories: ["reels"],
    //   type: "drive", src: "GOOGLE_DRIVE_FILE_ID", ratio: "9:16", duration: "0:45",
    //   tags: [], description: "", featured: false },
    */
  ],

  /* ------------------------------------------------------ HERO SHOWCASE
     The swipeable phones at the top of the home page, in order.
     The FIRST one sits in the centre when the page opens.               */
  showcase: [
    "day-1-story", "gopal-construction", "leymoon-cafe", "cpk-house",
    "urbandos-launch", "kangeyan-portal", "leymoon-3am", "darling-appliances",
    "solai-vibezz", "power-tools-promo", "kangeyan-brand-talk", 
  ],

  /* ---------------------------------------------------------------- STATS
     ✏️ Keep these honest — update them as you grow.                      */
  stats: [
    { value: 600, prefix: "", suffix: "+", label: "Videos delivered" },
    { value: 25,  prefix: "", suffix: "+", label: "Clients & brands served" },
    { value: 11,  prefix: "", suffix: "",  label: "Content categories" },
    { text: "9:16 · 16:9", label: "Every platform, every format" },
  ],

  /* -------------------------------------------------------------- CLIENTS */
  clients: [
    { name: "Vagal CPK",                logo: "assets/img/clients/vagal-cpk.jpg" },
    { name: "G M",                      logo: "assets/img/clients/g-m.jpg" },
    { name: "Mr Vivasaya Tamilan",      logo: "assets/img/clients/mr-vivasaya-tamilan.jpg" },
    { name: "Kangeyan Nature's Bounty", logo: "assets/img/clients/kangeyan-natures-bounty.jpg" },
    { name: "Kural 360",                logo: "assets/img/clients/kural-360.jpg" },
  ],


  /* --------------------------------------------------------- TESTIMONIALS
     ✏️ Add REAL words from real clients. The section stays hidden while
        this list is empty.
     { quote: "…", name: "Client name", role: "Channel / Brand" },         */
  testimonials: [],

  /* ------------------------------------------------------------------ FAQ
     ✏️ Check these answers match how you work.                           */
  faq: [
    {
      q: "How do I send my raw footage?",
      a: "Upload it to Google Drive, WeTransfer or any cloud link and share it on WhatsApp or email. For short reels you can send clips straight on WhatsApp — send them as Documents so they don't get compressed.",
    },
    {
      q: "Do you work with clients outside Sivagangai?",
      a: "Yes. Everything runs online — brief over WhatsApp or a call, footage over the cloud, final files delivered by link.",
    },
    {
      q: "How long does an edit take?",
      a: "It depends on the length and the style of the video. You get a clear delivery date before we start.",
    },
    {
      q: "Which formats do you deliver?",
      a: "Whatever the platform needs — 9:16 for Reels and Shorts, 16:9 for YouTube, 1:1 or 4:5 for feeds — as high-quality MP4s ready to upload.",
    },
    {
      q: "Can you write the script and captions too?",
      a: "Yes. Content writing is part of what we do — send the idea and we'll shape the hook, script and captions around it.",
    },
    {
      q: "How is pricing decided?",
      a: "Every project is different. Tell us the category, length and volume and we'll send you a quote that fits.",
    },
  ],
};
