/**
 * Template gallery data.
 * Wedding: heroCover (phone poster), envelopeCover (beside phone), video
 * Other categories: cover (phone poster), video
 * description: short marketing blurb
 * features: tags for chips / What's Included (envelope, scratch, rsvp, wishes, countdown, gallery, timeline, maps, music, door)
 * templateUrl: path to the live template demo
 * order, listed, isNew, price, originalPrice, offerEndDate, requiredDetails: as before
 * Dual-tier (hasPremium: true): standardPrice, premiumPrice, standardOfferPrice, premiumOfferPrice
 *   premiumCaption — short Premium-only line (matches variant picker desc on showcase)
 *   price = effective standard (for sort / "from" display); originalPrice not used on dual-tier
 *
 * HOME_FEATURED_TEMPLATE_IDS: preferred order at the start of the homepage sample rotation pool.
 * The homepage shows 4 cards and rotates by a full page each cycle (completely different set),
 * cycling through all listed Wedding templates (no duplicates on screen).
 * Manageable from admin later — keep this list as the preferred seed order for now.
 */
window.HOME_FEATURED_TEMPLATE_IDS = [
  "wedding-t10",
  "wedding-t9",
  "wedding-t1",
  "wedding-t2",
  "wedding-t7",
  "wedding-t6",
  "wedding-t8",
];

/** All listed wedding templates for homepage samples, featured ids first. */
window.getHomeSamplePool = function getHomeSamplePool() {
  var featuredIds = window.HOME_FEATURED_TEMPLATE_IDS || [];
  var wedding = (window.TEMPLATES_DATA || []).filter(function (t) {
    return t && t.category === "Wedding" && t.listed !== false;
  });
  var byId = {};
  wedding.forEach(function (t) {
    if (t.id) byId[t.id] = t;
  });
  var seen = {};
  var pool = [];
  featuredIds.forEach(function (id) {
    if (byId[id] && !seen[id]) {
      pool.push(byId[id]);
      seen[id] = true;
    }
  });
  wedding.forEach(function (t) {
    if (t.id && !seen[t.id]) {
      pool.push(t);
      seen[t.id] = true;
    }
  });
  return pool;
};

/** Phone still image: wedding heroCover, otherwise cover. */
window.templatePhoneCover = function templatePhoneCover(t) {
  if (!t) return "";
  var v = t.heroCover || t.cover;
  return (v && String(v).trim()) || "";
};

/** Envelope image beside phone (wedding only). */
window.templateEnvelopeCover = function templateEnvelopeCover(t) {
  if (!t) return "";
  var v = t.envelopeCover;
  return (v && String(v).trim()) || "";
};

window.TEMPLATES_DATA = [
  {
    id: "valentine-t1",
    name: "Valentine T1",
    category: "Valentine",
    description:
      "A sweet tap-to-answer Valentine surprise — ask the question and celebrate their Yes with a personal quote.",
    features: ["music"],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fvalentine%20t1.mp4?alt=media&token=7ae5d989-80c4-41aa-ae5b-5733c48df31f",
    cover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fvalentine%20t1%20cover.jpeg?alt=media&token=7444ac54-bf0b-4603-9705-61bbd8d93d07",
    templateUrl: "/templates/valentine/t1/",
    order: 10,
    price: "₹ 49/-",
    requiredDetails: [
      "Partner's name",
      "Quote to display after pressing “Yes” (Optional)",
    ],
  },
  {
    id: "valentine-t2",
    name: "Valentine T2",
    category: "Valentine",
    description:
      "A playful Valentine proposal with animated moments and a heartfelt Yes reveal.",
    features: ["music"],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fvalentine%20t2.mp4?alt=media&token=f972337b-bea5-4f38-9a6b-b1d205d36337",
    cover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fvalentine%20t2%20cover.jpeg?alt=media&token=74869c99-8a15-4006-9736-480fa0ca85ce",
    templateUrl: "/templates/valentine/t2/",
    order: 4,
    price: "₹ 49/-",
    requiredDetails: [
      "Partner's name",
      "Quote to display after pressing “Yes” (Optional)",
    ],
  },
  {
    id: "valentine-t3",
    name: "Valentine T3",
    category: "Valentine",
    description:
      "Ask them out digitally — Yes or No response is sent straight to your WhatsApp.",
    features: ["music"],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fvalentine%20t3.mp4?alt=media&token=221ccbd4-b274-4c1d-a3b0-6128f5a60bc1",
    cover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fvalentine%20t3%20cover.jpeg?alt=media&token=5ad6450d-d7eb-47e9-a9c4-818f943ab76f",
    templateUrl: "/templates/valentine/t3/",
    order: 3,
    price: "₹ 69/-",
    requiredDetails: [
      "Partner's name",
      "Your Whatsapp number (to receive your partner’s response)",
      'Quote to display after pressing “Yes” or "No" (Optional)',
    ],
  },
  {
    id: "valentine-t4",
    name: "Valentine T4",
    category: "Valentine",
    description:
      "A photo-rich love story with framed memories, a music disc, and a custom quote finale.",
    features: ["gallery", "music"],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fvalentine%20t4.mp4?alt=media&token=a514739d-adcd-494d-84b9-a5a13540418b",
    cover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fvalentine%20t4%20cover.jpeg?alt=media&token=78239954-e9d0-42a9-b318-1ce3d846983d",
    templateUrl: "/templates/valentine/t4/",
    order: 56,
    price: "₹ 99/-",
    requiredDetails: [
      "Partner’s name",
      "9 photos in total (8 love frame + 1 CD cover image) 📸",
      "Final section song (YouTube link + preferred time duration (Example: 0:45 – 1:12)) 🎶",
      "Custom quote (Optional)",
    ],
  },
  {
    id: "birthday-t1",
    name: "Birthday T1",
    category: "Birthday",
    description:
      "A multi-page birthday surprise with photos, songs, a personal letter, and a gift moment.",
    features: ["gallery", "music"],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fbirthday%20t1.mp4?alt=media&token=5aa755e9-0b3d-4ab4-9ff3-1f47b4f4fbfe",
    cover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fbirthday%20t1%20cover.jpeg?alt=media&token=cae4275a-4845-4463-a0ce-3a8c402e92f1",
    templateUrl: "/templates/birthday/t1/",
    order: 1,
    price: "₹ 129/-",
    requiredDetails: [
      "Sender & receiver (birthday person's) name",
      "6 photos in total 📸",
      "Birthday date & age",
      "Final section song 🎶(YouTube link + preferred time duration (Example: 0:45 – 1:12)) 🎶",
      "Birthday song 🎶 - YouTube link (optional)",
      "Custom birthday quote 💌 (optional)",
      "Letter content for the final section ✍️ (optional)",
    ],
  },
  {
    id: "birthday-t2",
    name: "Birthday T2",
    category: "Birthday",
    description:
      "A light, cheerful birthday card with a photo highlight and optional song.",
    features: ["music"],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fbirthday%20t2.mp4?alt=media&token=e73639ef-dc25-4763-b5b5-7d2a1847b4d5",
    cover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fbirthday%20t2%20cover.jpeg?alt=media&token=06deb66c-7dd8-48ab-b618-ae1cb11af322",
    templateUrl: "/templates/birthday/t2/",
    order: 0,
    price: "₹ 59/-",
    requiredDetails: [
      "Birthday person’s name",
      "1 photo 📸",
      "Custom birthday quote 💌 (optional)",
      "Birthday song 🎶 - YouTube link (optional)",
    ],
  },
  {
    id: "holi-t1",
    name: "Holi T1",
    category: "Festivals",
    description:
      "A colourful Holi greeting with polaroid memories and a personal letter.",
    features: ["gallery"],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fholi%20t1.mp4?alt=media&token=16b03c88-3622-408f-baa0-0d792be83e86",
    cover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fholi%20t1%20cover.jpeg?alt=media&token=68beef31-08f9-41cb-a516-5b2eb86c793d",
    templateUrl: "/templates/holi/t1/",
    order: 0,
    price: "₹ 89/-",
    requiredDetails: [
      "Sender & receiver name",
      "4 photos for polaroid cards 📸",
      "Letter content ✍️ (optional)",
      "Custom Holi quote 💌 (optional)",
    ],
  },
  {
    id: "eid-t1",
    name: "Eid T1",
    category: "Festivals",
    description:
      "A warm Eid greeting with optional background music and a short personal message.",
    features: ["music"],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Feid%20t1.mp4?alt=media&token=4eac5ee7-74d2-4191-9d95-a8efac101ed4",
    cover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Feid%20t1%20cover.jpeg?alt=media&token=fd09dcaf-5224-41db-914b-50e76d6a5903",
    templateUrl: "/templates/eid/t1/",
    order: 0,
    price: "₹ 39/-",
    requiredDetails: [
      "Sender name",
      "Background Song (YouTube link + preferred time duration (Example: 0:45 – 1:12)) 🎶 (optional)",
      "Short Eid message (optional)",
    ],
  },
  {
    id: "anniversary-t1",
    name: "Anniversary T1",
    category: "Anniversary",
    description:
      "Celebrate your years together with photos, a relationship quiz, music, and a love letter.",
    features: ["gallery", "music"],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fanniversary%20t1.mp4?alt=media&token=298edee6-db52-4905-8100-7ed7a6e25d35",
    cover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fanniversary%20t1%20cover.jpeg?alt=media&token=fc800370-e1d6-4a41-ae50-681256743abe",
    templateUrl: "/templates/anniversary/t1/",
    order: 0,
    price: "₹ 169/-",
    requiredDetails: [
      "Sender & Receiver Names 💑",
      "Anniversary Year (Example: 1st, 2nd, 5th)",
      "Anniversary Date (Example: 03 March 2024) 📅",
      "Background Song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶",
      "1 Couple Photo for the First Section (Main Page) 📸",
      "9 Photos for the Polaroid Memory Strips 🖼️",
      "5 Quiz Questions about your relationship with 4 options each + the correct answers ❓❤️",
      "Letter Content (Optional) 💌",
    ],
  },
  {
    id: "couples-t1",
    name: "Couples T1",
    category: "Couples",
    description:
      "A playful couples surprise with polaroids, a quiz, love-flip cards, and a song-backed letter.",
    features: ["gallery", "music"],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fcouples%20t1.mp4?alt=media&token=f6c8343c-fbf9-4bed-afd6-061f98577a10",
    cover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fcouples%20t1%20cover.jpeg?alt=media&token=0adcb163-377c-4466-8301-62d106624af2",
    templateUrl: "/templates/couples/t1/",
    order: 0,
    price: "₹ 89/-",
    requiredDetails: [
      "Partner’s name & your name 👩‍❤️‍👨",
      "5 photos for the polaroid cards 📸",
      "3 quiz questions with 4 options each + correct answers ❓❤️",
      "Song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶",
      "Letter content for the final section 💌",
      "4 short lines for “Why I love you” flip cards ✍️ (optional)",
    ],
  },
  {
    id: "wedding-t1",
    name: "Pastel Green · Wedding T1",
    category: "Wedding",
    description:
      "A soft pastel-green digital wedding invitation with Standard and Premium options. Guests tap a sealed envelope to open a beautiful couple card, then view date, venue, countdown and contact details. Premium adds couple cards, a verse, and multiple event venues with separate maps.",
    features: [
      "envelope opening",
      "countdown",
      "maps",
      "music",
      "contact",
      "couple detail cards (premium only)",
      "multiple event venues (premium only)",
      "verse on invite card (premium only)",
    ],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t1.mp4?alt=media&token=56b33d78-9cb5-4e9f-a009-c4a8d8e5461a",
    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t1%20hero%20cover.jpeg?alt=media&token=c4a06cbe-c6a6-4d92-b41d-be2c03acd603",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t1%20envelope%20cover.jpeg?alt=media&token=02d252a5-95b5-467a-bd91-60b5df65b08b",
    templateUrl: "/templates/wedding/t1/",
    order: 0,
    hasPremium: true,
    premiumCaption: "(best for multiple events)",
    standardPrice: "₹ 399/-",
    premiumPrice: "₹ 499/-",
    standardOfferPrice: "₹ 399/-",
    premiumOfferPrice: "₹ 499/-",
    price: "₹ 399/-",
    requiredDetails: [
      "Groom & bride names 💑",
      "Parents names (e.g. Son of / Daughter of + names)",
      "Wedding date & time 📅⏰",
      "Venue address 📍",
      "Venue Google Maps link 🗺️",
      "Contact number for enquiries ☎️",
      "Siblings names 👪",
      "Background song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
    ],
  },
  {
    id: "wedding-t2",
    name: "Rose Pastel · Wedding T2",
    category: "Wedding",
    description:
      "A romantic rose-pastel invitation with tassel envelope open, scratch-to-reveal wedding date, event timeline, map, and hanging polaroid photo countdown.",
    features: [
      "envelope opening",
      "scratch to reveal",
      "gallery",
      "timeline",
      "countdown",
      "maps",
      "music",
    ],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t2.mp4?alt=media&token=7bc76389-dec8-4845-a433-61858a889c09",
    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t2%20hero%20cover.jpeg?alt=media&token=e31afd34-4d3f-4ead-a372-c198396e8d1c",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t2%20envelope%20cover.jpeg?alt=media&token=2aa4b4ed-a31b-4e5b-bf13-ccf2d015d3f4",
    templateUrl: "/templates/wedding/t2/",
    order: 0,
    price: "₹ 499/-",
    requiredDetails: [
      "Groom & bride names 💑",
      "Parents name of groom & bride (e.g. Son of / Daughter of + names)",
      "Wedding date & time 📅⏰",
      "Event timeline (up to 4 events with titles & times 🗓️)",
      "Venue address 📍",
      "Venue Google Maps link 🗺️",
      "4 photos for polaroid cards 📸",
      "Siblings names 👪",
      "Background song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
    ],
  },
  {
    id: "wedding-t3",
    name: "Floral Grove · Wedding T3",
    category: "Wedding",
    description:
      "A floral wedding invitation with wax-seal envelope, animated border hero, calendar, venues, and countdown.",
    features: [
      "Standard & Premium variant picker on showcase",
      "envelope opening animation",
      "garden animation hero page",
      "bride & groom polaroid cards (Premium)",
      "couple photo (Premium)",
      "event timeline",
      "countdown",
      "maps",
      "music",
      "contact",
      "guest RSVP form (Premium)",
      "live RSVP dashboard (Premium)",
    ],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t3.mp4?alt=media&token=f4fd477c-5890-470e-8537-acd0ce053e85",
    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t3%20hero%20cover.jpeg?alt=media&token=062c2e68-7a62-4769-8179-b5b4a5aa6946",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t3%20envelope%20cover.jpeg?alt=media&token=972a5298-51f1-4cc3-8ab3-69ac4d2ee73a",
    templateUrl: "/templates/wedding/t3/",
    order: 0,
    hasPremium: true,
    premiumCaption: "(adds couple portraits + together photo + guests RSVP)",
    standardPrice: "₹ 699/-",
    premiumPrice: "₹ 999/-",
    standardOfferPrice: "₹ 699/-",
    premiumOfferPrice: "₹ 999/-",
    price: "₹ 699/-",
    requiredDetails: [
      "Groom & bride names 💑",
      "Wedding date & time 📅⏰",
      "Groom — parents name (e.g. Son of + names), native place",
      "Bride — parents name (e.g. Daughter of + names), native place",
      "Groom & bride solo portraits + couple photo 📸 - (premium only)",
      "Event timeline — title, date, time & venue for each event 🗓️",
      "Event location(s) — Address & Google Maps link 📍🗺️",
      "Contact phone number ☎️",
      "Siblings names",
      "Background song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
    ],
  },
  {
    id: "wedding-t4",
    name: "Temple Gold · Wedding T4",
    category: "Wedding",
    description:
      "A temple-gold wedding invitation with ceremonial opening, scratch cards, pull-to-reveal couple cards, timeline, venues, and RSVP.",
    features: [
      "envelope opening animation",
      "dropping names animation",
      "scratch to reveal (single or triple cards)",
      "couples photo gallery (Premium)",
      "event timeline",
      "countdown",
      "maps",
      "music",
      "contact",
      "guest RSVP form (Premium)",
      "live RSVP dashboard (Premium)",
    ],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t4.mp4?alt=media&token=ffb90318-052d-4592-80dc-3f6ec916df1b",
    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t4%20hero%20cover.jpeg?alt=media&token=6a120d50-5f5c-4e93-ac8d-907bead990c8",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t4%20envelope%20cover.jpeg?alt=media&token=ab14c6f9-dc29-4636-b200-4f8a12e5a112",
    templateUrl: "/templates/wedding/t4/",
    order: 0,
    hasPremium: true,
    premiumCaption: "(adds photo gallery + live RSVP dashboard)",
    standardPrice: "₹ 899/-",
    premiumPrice: "₹ 1299/-",
    standardOfferPrice: "₹ 899/-",
    premiumOfferPrice: "₹ 1299/-",
    price: "₹ 899/-",
    requiredDetails: [
      "Groom name + Bride name 💑",
      "Groom parents name (e.g. Son of + parent names) 📸",
      "Bride parents name (e.g. Daughter of + parent names) 📸",
      "groom & bride portrait photos + couple gallery photos(max 5) 📸 - (premium only) ",
      "Wedding date & time 📅⏰",
      "Event timeline (title + time) 🗓️",
      "Event venues : event name + address + Google Maps link 📍",
      "Contact numbers (provide 1 or 2) ☎️",
      "Siblings names",
      "Background song — YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
    ],
  },
  {
    id: "wedding-t5",
    name: "Black & Gold · Wedding T5",
    category: "Wedding",
    description:
      "An elegant black & gold invitation — sealed envelope, save-the-date moment, stylish hero page, then ceremony details with calendar, timeline, venue and contacts.",
    features: [
      "envelope opening animation",
      "monogram letter animation",
      "interactive timeline animation",
      "bride and groom card spark animation",
      "maps",
      "music",
      "contact",
    ],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t5.mp4?alt=media&token=08c7e005-ac83-4dca-b2d9-d9a7807f0461",
    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t5%20hero%20cover.jpeg?alt=media&token=79ce7e32-846f-43fc-8d1d-8c22e80834c0",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t5%20envelope%20cover.jpeg?alt=media&token=7d52efec-34c4-44ef-baa7-69650ff54fb0",
    templateUrl: "/templates/wedding/t5/",
    order: 0,
    price: "₹ 699/-",
    requiredDetails: [
      "Groom & bride names 💑",
      "Parents names of groom & bride (e.g. Son of / Daughter of + names)",
      "Wedding date & time 📅⏰",
      "Venue address 📍",
      "Venue Google Maps link 🗺️",
      "Event timeline (title + date & time) 🗓️",
      "Contact numbers (provide 1 or 2) ☎️",
      "Siblings names",
      "Background song — YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
    ],
  },
  {
    id: "wedding-t6",
    name: "Ivory Pigeon · Wedding T6",
    category: "Wedding",
    description:
      "A cinematic ivory invitation — knock to open the door, video hero with couple names, timeline, venues, countdown, and more.",
    features: [
      "door knocking sound & animation",
      "beautiful pigeons animation hero page",
      "interactive couples gallery (Premium)",
      "animated timeline",
      "curtain reveal for countdown",
      "maps",
      "wishes form (Premium)",
      "music",
      "wishes tracking dashboard (Premium)",
      "contact (Premium)",
    ],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t6.mp4?alt=media&token=7b2eab7b-2d97-44a7-a2c4-3dde5013bd99",
    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t6%20hero%20cover.jpeg?alt=media&token=6e60607b-7963-4130-bc64-459d8d994fdc",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t6%20envelope%20cover.jpeg?alt=media&token=02844f82-9c7c-47cf-b016-08df2acd42d9",
    templateUrl: "/templates/wedding/t6/",
    order: 0,
    isNew: true,
    hasPremium: true,
    premiumCaption: "(adds photo gallery + guest wishes wall + contact)",
    standardPrice: "₹ 999/-",
    premiumPrice: "₹ 1499/-",
    standardOfferPrice: "₹ 999/-",
    premiumOfferPrice: "₹ 1499/-",
    price: "₹ 999/-",
    requiredDetails: [
      "Groom & bride names 💑",
      "Wedding date & time 📅⏰",
      "Groom — parents name (e.g. Son of + names), native place",
      "Bride — parents name (e.g. Daughter of + names), native place",
      "5 photos (couple / single) 📸 - - (premium only)",
      "Event timeline — title, date & time for each event 🗓️",
      "Event location(s) — Address & Google Maps link 📍🗺️",
      "Contact phone number(s) - max 2 numbers ☎️ - (premium only)",
      "Siblings names (best wishes)",
      "Background song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
    ],
  },
  {
    id: "wedding-t7",
    name: "Clouded Rose · Wedding T7",
    category: "Wedding",
    description:
      "A dreamy dusky-rose invitation with wax-seal open, clouded video hero, scratch-to-reveal date, venues, countdown, and more.",
    features: [
      "envelope opening animation",
      "scratch to reveal",
      "quote (Premium)",
      "scroll-to-unite couple photos (Premium)",
      "animated timeline",
      "countdown",
      "maps",
      "contact",
      "music",
      "wishes form (Premium)",
      "wishes tracking dashboard (Premium)",
    ],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t7.mp4?alt=media&token=9caee6f5-48b9-4cca-b3da-fa020269d2fc",
    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t7%20hero%20cover.jpeg?alt=media&token=3f2e8209-ded2-4276-9928-d2624bd9ec54",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t7%20envelope%20cover.jpeg?alt=media&token=30668b4d-b534-4ecd-ac0c-60824b41b210",
    templateUrl: "/templates/wedding/t7/",
    order: 0,
    isNew: true,
    hasPremium: true,
    premiumCaption: "(adds quote + couples gallery + guest wishes wall)",
    standardPrice: "₹ 899/-",
    premiumPrice: "₹ 1299/-",
    standardOfferPrice: "₹ 899/-",
    premiumOfferPrice: "₹ 1299/-",
    price: "₹ 899/-",
    requiredDetails: [
      "Groom & bride names 💑",
      "Wedding date & time 📅⏰",
      "Groom — parents name (e.g. Son of + names), native place",
      "Bride — parents name (e.g. Daughter of + names), native place",
      "groom & bride solo portrait photos + couple photo 📸 - (premium only)",
      "Event timeline — title, date, time for each event 🗓️",
      "Event location(s) — Address & Google Maps link 📍🗺️",
      "Contact phone number ☎️",
      "Siblings names (best wishes)",
      "Background song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
    ],
  },
  {
    id: "wedding-t8",
    name: "Blue Veil · Wedding T8",
    category: "Wedding",
    description:
      "A soft light-blue wedding invitation with a pull-cord curtain reveal, watercolor hero monogram, page-turn details, dual events, venue map image, countdown, and family wishes.",
    features: [
      "curtain pull-cord opening",
      "monogram hero animation",
      "falling leaves animation",
      "countdown",
      "add to calendar",
      "maps",
      "music",
    ],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t8.mp4?alt=media&token=d954de58-ac0d-4daa-a86c-1046a10a3ccc",
    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t8%20hero%20cover.jpeg?alt=media&token=3b1cb234-07aa-4acf-b5f6-e3acaabf448e",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t8%20envelope%20cover.jpeg?alt=media&token=9dc8271b-1ee9-4624-96cd-94dd19d292d3",
    templateUrl: "/templates/wedding/t8/",
    order: 0,
    isNew: true,
    listed: true,
    price: "₹ 699/-",
    requiredDetails: [
      "Groom & bride names 💑",
      "Parents names (e.g. Son of & Daughter of + names)",
      "House name & place of groom & bride",
      "Wedding date & time 📅⏰",
      "Event timeline (title + date & time) 🗓️",
      "Venue address 📍",
      "Venue Google Maps link 🗺️",
      "Siblings names (best wishes)",
      "Background song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
    ],
  },
  {
    id: "wedding-t9",
    name: "Swan Dawn · Wedding T9",
    category: "Wedding",
    description:
      "A warm ivory and antique-gold invitation with a four-flap letter seal, looping swan hero, which also comes with a standard & premium options including save-the-date card, timeline, venues, photo gallery, wishes session, countdown, and a family welcome.",
    features: [
      "letter seal opening",
      "beautiful swans background video",
      "animated timeline",
      "countdown",
      "maps",
      "music",
      "quote session (premium)",
      "interactive couples gallery (premium)",
      "wishes form (premium)",
      "wishes tracking dashboard (premium)",
      "contact (premium)",
    ],
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t9.mp4?alt=media&token=30dc6ad6-87a3-45df-85ca-fbffb352784f",
    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t9%20hero%20cover.jpeg?alt=media&token=31d7d6fe-af4d-41c4-ac64-c178ed52da1b",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t9%20envelope%20cover.jpeg?alt=media&token=6efc73fc-2650-44da-8f27-3ce33f441839",
    templateUrl: "/templates/wedding/t9/",
    order: 0,
    isNew: true,
    hasPremium: true,
    premiumCaption: "(adds Quote, Photo Gallery, Wishes & Contact)",
    standardPrice: "₹ 899/-",
    premiumPrice: "₹ 1299/-",
    standardOfferPrice: "₹ 899/-",
    premiumOfferPrice: "₹ 1299/-",
    price: "₹ 899/-",
    requiredDetails: [
      "Groom & bride names 💑",
      "Parents names (e.g. Son of & Daughter of + names)",
      "Wedding date & time 📅⏰",
      "Event timeline (title + date & time) 🗓️",
      "Venue address 📍",
      "Venue Google Maps link 🗺️",
      "Siblings names (best wishes)",
      "Background song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
      "4 couple photos 🖼️ - (premium only)",
      "contact number - (premium only)",
    ],
  },
  {
    id: "wedding-t10",
    name: "Velvet Butterflies · Wedding T10",
    category: "Wedding",
    description:
      "A premium burgundy velvet invitation with cover-video opening, interactive roaming butterflies, scratch & reveal the date, couple cards, timeline, venues, countdown, and more.",
    features: [
      "beautfiul envelope opening animation",
      "touch interactive roaming butterflies",
      "scratch save the date",
      "add to calendar",
      "meet the couple cards",
      "couples animated photo gallery (Premium)",
      "animated timeline",
      "guest RSVP form (Premium)",
      "live RSVP tracking dashboard (Premium)",
      "countdown",
      "maps",
      "music",
    ],
    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t10%20hero%20cover.jpeg?alt=media&token=d8d7182f-fc69-4330-94c4-5c04c530f69d",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t10%20envelope%20cover.jpeg?alt=media&token=63093e6e-ce58-434a-85f7-c4c970e5cc6a",
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t10.mp4?alt=media&token=f6805aa7-e73e-4f2f-b7f7-0a68cedac518",
    templateUrl: "/templates/wedding/t10/",
    order: 0,
    isNew: true,
    hasPremium: true,
    premiumCaption: "(adds couple photo gallery + guests RSVP)",
    standardPrice: "₹ 999/-",
    premiumPrice: "₹ 1399/-",
    standardOfferPrice: "₹ 999/-",
    premiumOfferPrice: "₹ 1399/-",
    price: "₹ 999/-",
    requiredDetails: [
      "Groom & bride names 💑",
      "Parents names (e.g. Son of & Daughter of + names)",
      "native place of groom & bride",
      "Wedding date & time 📅⏰",
      "Event timeline (title + date & time) 🗓️",
      "Venue(s) address 📍",
      "Venue(s) Google Maps link 🗺️",
      "5 couple photos 🖼️ - (premium only)",
      "Siblings names (best wishes)",
      "Background song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
    ],
  },
  {
    id: "wedding-t11",
    name: "Gilded Emerald · Wedding T11",
    category: "Wedding",
    description:
      "A rich emerald green and gold invitation with a gilded envelope opening, countdown, quote, save-the-date calendar, illustrated couple cards, event timeline, venue cards, contact, and family wishes.",
    features: [
      "gilded envelope opening",
      "Beautiful hero session",
      "save the date calendar",
      "add to calendar",
      "meet the couple cards",
      "animated timeline cards",
      "maps",
      "contact",
      "music",
      "countdown (Premium)",
      "couples photo gallery (Premium)",
      "guest RSVP form (Premium)",
      "live RSVP tracking dashboard (Premium)",
    ],

    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t11%20hero%20cover.jpeg?alt=media&token=d0c88a44-ff60-4c8a-81a8-0e2366d3b214",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t11%20envelope%20cover.jpeg?alt=media&token=41651011-9fbc-4d5a-a7ab-6ae70a277476",
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t11.mp4?alt=media&token=3a17804b-74ae-4c9f-9f1b-b04e80fe3db4",
    templateUrl: "/templates/wedding/t11/",
    order: 0,
    isNew: true,
    hasPremium: true,
    premiumCaption: "(adds countdown + couple photo gallery + guests RSVP)",
    standardPrice: "₹ 999/-",
    premiumPrice: "₹ 1399/-",
    standardOfferPrice: "₹ 999/-",
    premiumOfferPrice: "₹ 1399/-",
    price: "₹ 999/-",
    requiredDetails: [
      "Groom & bride names 💑",
      "Parents names (e.g. Son of & Daughter of + names)",
      "Native place of groom & bride",
      "Wedding date & time 📅⏰",
      "Event timeline (title + date & time + venue) 🗓️",
      "Venue(s) address 📍",
      "Venue(s) Google Maps link 🗺️",
      "Contact number(s) 📞",
      "Siblings names (best wishes)",
      "5 couple photos 🖼️ - (premium only)",
      "Background song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
    ],
  },
  {
    id: "wedding-t12",
    name: "Sage Bloom · Wedding T12",
    category: "Wedding",
    description:
      "A sage bloom invitation. A tap opens a short interactive opening animation, then a countdown, framed date, decorative couple cards, heart timeline, interactive venue cards, contact, and a closing. Premium adds portraits, a moving gallery, and guest wishes.",
    features: [
      "interactive opening animation",
      "countdown",
      "add to calendar",
      "decorative meet the couple cards",
      "animated timeline",
      "interactive map desingn",
      "contact",
      "music",
      "couple portraits with tap to reveal (Premium)",
      "Interactive couple gallery (Premium)",
      "guest wishes form (Premium)",
      "wishes dashboard (Premium)",
    ],

    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t12%20hero%20cover.jpeg?alt=media&token=a3321672-072d-4753-954f-015f6b20a291",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t12%20envelope%20cover.jpeg?alt=media&token=b876dcf2-411f-418c-9e60-f9e3f429721b",
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t12.mp4?alt=media&token=6441270c-39c2-4360-a0ba-d8849d0aada7",
    templateUrl: "/templates/wedding/t12/",
    order: 0,
    isNew: true,
    hasPremium: true,
    premiumCaption: "(adds couple portraits + photo gallery + guest wishes)",
    standardPrice: "₹ 999/-",
    premiumPrice: "₹ 1399/-",
    standardOfferPrice: "₹ 999/-",
    premiumOfferPrice: "₹ 1399/-",
    price: "₹ 999/-",
    requiredDetails: [
      "Groom & bride names 💑",
      "Parents names (e.g. Son of & Daughter of + names)",
      "Native place of groom & bride",
      "Wedding date & time 📅⏰",
      "Event timeline (title + date & time) 🗓️",
      "Venue(s) address 📍",
      "Venue(s) Google Maps link 🗺️",
      "Contact number(s) 📞 — up to two",
      "Siblings names (best wishes)",
      "Couple portraits + up to 5 gallery photos 🖼️ - (premium only)",
      "Background song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
    ],
  },
  {
    id: "wedding-t13",
    name: "Heavenly Vows · Wedding T13",
    category: "Wedding",
    description:
      "A dreamy wedding invitation featuring a cinematic envelope opening, a romantic cloud dance, handwritten couple names, interactive Save the Date, countdown, elegant celebration details, animated timeline, parchment-scroll venue cards, and a heartfelt unfoldable closing letter. Premium includes a wedding verse, photo frames, guest wishes, and Add to Calendar.",
    features: [
      "Cinematic envelope opening",
      "Romantic cloud dance hero",
      "Scratch-to-reveal Save the Date",
      "Wedding verse (Premium)",
      "Live countdown",
      "Animated wedding timeline",
      "Parchment-scroll venue cards",
      "Animated photo frames (Premium)",
      "Guest wishes & live updates (Premium)",
      "Wishes dashboard (Premium)",
      "Add to Calendar (Premium)",
      "contact",
      "music",
      "Interactive closing letter",
    ],
    heroCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t13%20hero%20cover.jpeg?alt=media&token=619e01a8-188e-4c41-868e-761c710c6fbb",
    envelopeCover:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Fshared%2Fimages%2Fcover%20and%20hero%2Fwedding%20t13%20envelope%20cover.jpeg?alt=media&token=af51cb41-75a5-407c-8308-4c5b1a01e1a1",
    video:
      "https://firebasestorage.googleapis.com/v0/b/my-bel0ved.firebasestorage.app/o/templates%2Ftemplate%20videos%2Fwedding%20t13.mp4?alt=media&token=3693f2e0-3022-4c15-97fe-572a7542a421",
    templateUrl: "/templates/wedding/t13/",
    order: 0,
    isNew: true,
    hasPremium: true,
    listed: true,
    premiumCaption:
      "(adds quote + photo gallery + guest wishes + add to calendar)",
    standardPrice: "₹ 1199/-",
    premiumPrice: "₹ 1699/-",
    standardOfferPrice: "₹ 1199/-",
    premiumOfferPrice: "₹ 1699/-",
    price: "₹ 1199/-",
    requiredDetails: [
      "Groom & bride names 💑",
      "Parents names (e.g. Son of & Daughter of + names)",
      "Native place of groom & bride",
      "Wedding date & time 📅⏰",
      "Event timeline (title + date & time) 🗓️",
      "Venue(s) address 📍",
      "Venue(s) Google Maps link 🗺️",
      "Contact number(s) 📞 — up to two",
      "Siblings names (best wishes)",
      "Up to 6 couple photos 🖼️ - (premium only)",
      "Background song – YouTube link + preferred time duration (Example: 0:45 – 1:12) 🎶 (optional)",
      "Cover image (whatsapp preview - optional)",
    ],
  },
];
