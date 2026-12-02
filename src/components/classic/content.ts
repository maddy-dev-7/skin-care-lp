// Content for the /lp-v2 page — same copy as the main landing page.
// Items marked PLACEHOLDER still need real details from the studio.

export const EVENT = {
  title: "Makeup Workshop",
  dates: "6 & 7 May 2027",
  shortDate: { day: "06", month: "May", year: "2027" },
  city: "Chennai",
  format: "2-day, hands-on",
  // Event start: 6 May 2027, 9:00 AM India time.
  start: "2027-05-06T09:00:00+05:30",
};

export const CONTACT = {
  address:
    "5/28, Natesan Nagar 2nd St, Mahalakshmi Nagar, Azhakapuri Nagar, Ramapuram, Chennai, Tamil Nadu 600089",
  phone: "074017 88799",
  tel: "tel:+917401788799",
  instagram: "https://www.instagram.com/dsmakeoverartistry",
  mapQuery: "DSmakeoverartistry, Chennai",
};

export const TAGLINE = "Expert Hands. Exceptional Beauty.";

export const NAV = [
  { label: "Workshop", href: "#workshop" },
  { label: "Curriculum", href: "#curriculum" },
  { label: "Gallery", href: "#gallery" },
  { label: "Founder", href: "#founder" },
  { label: "FAQ", href: "#faq" },
];

export const HERO_TEXT =
  "A hands-on, two-day makeup workshop by DSmakeoverartistry. Learn professional techniques for flawless bases, eye artistry and long-wear bridal looks, and leave ready to create stunning makeovers with confidence.";

export const STATS = [
  { value: "500+", label: "Brides Styled" },
  { value: "50+", label: "Workshops Held" },
  { value: "10+", label: "Years of Experience" },
];

export const STATEMENT =
  "We believe great makeup begins with great technique. Our workshops give every artist the skills, confidence and hands-on practice to create flawless, long-lasting looks, from everyday glam to the big bridal day.";

// PLACEHOLDER curriculum — adjust to match the actual workshop.
export const CURRICULUM = [
  { title: "Skin Prep & Priming", sub: "The flawless start" },
  { title: "Foundation & Colour Match", sub: "For every skin tone" },
  { title: "Eye Makeup", sub: "Cut crease & smokey" },
  { title: "Contour & Highlight", sub: "Sculpt & glow" },
  { title: "Bridal & HD Looks", sub: "Long-wear techniques" },
  { title: "Pro Kit & Hygiene", sub: "Tools, brands & care" },
];

export const PERKS = ["Certificate", "Live Demos", "Post-Class Support"];

// PLACEHOLDER figure — share of workshop time spent practising.
export const PRACTICE = 80;

// PLACEHOLDER products — add `image: "/products/xyz.webp"` to show a photo.
export const PRODUCTS: { name: string; note: string; image?: string }[] = [
  { name: "Hydrating Primer", note: "Skin prep" },
  { name: "HD Foundation", note: "Flawless base" },
  { name: "Full-Coverage Concealer", note: "Correct & conceal" },
  { name: "Eyeshadow Palette", note: "Eye looks" },
  { name: "Long-Wear Lipstick", note: "Bridal lips" },
  { name: "Setting Spray", note: "All-day finish" },
];

export const GALLERY_TEXT =
  "A glimpse inside our workshops: live demos, hands-on practice and the proud moment every student finishes their first full look. Real artists, real brushes, real transformations, all captured right here in our Chennai studio.";

// PLACEHOLDER photos — replace with real workshop / studio shots in /public.
export const GALLERY = [
  { src: "/banner.jpg", alt: "Finished bridal look" },
  { src: "/about-us.webp", alt: "Bridal makeup in progress" },
  { src: "/founder.jpeg", alt: "Makeup artist at work" },
  { src: "/about-us.webp", alt: "Eye makeup close-up" },
  { src: "/banner.jpg", alt: "Workshop demo" },
];

// SAMPLE CONTENT — replace with real student feedback before going live.
export const TESTIMONIALS = [
  {
    quote:
      "Sample review: describe what the student learned, how confident they felt after the workshop, and the look they loved creating most.",
    name: "Student Name",
    role: "Workshop Student",
  },
  {
    quote:
      "Sample review: a second student's experience, such as the hands-on practice, personal guidance, or how they now use these skills with clients.",
    name: "Student Name",
    role: "Workshop Student",
  },
];

export const ABOUT_TEXT =
  "DSmakeoverartistry is a professional makeup studio specialising in bridal and occasion makeup. Through our hands-on workshops, we share the techniques, tools and little secrets behind every flawless look, so you can create beautiful makeovers with confidence, whether for yourself or your future clients.";

// Add videos to public/reels/ and set `src` (e.g. "/reels/bridal-look.mp4").
export const REELS: { label: string; src?: string; poster?: string }[] = [
  { label: "Flawless Base" },
  { label: "Eye Artistry" },
  { label: "Bridal Look" },
  { label: "Contour & Glow" },
  { label: "Bridal Hairstyling" },
];

// Placeholder questions — replace with your own.
export const FAQS = [
  {
    q: "What will I learn in the makeup workshop?",
    a: "You'll learn skin prep, base and colour matching, eye makeup, contouring and long-wear bridal techniques, with live demos and hands-on practice.",
  },
  {
    q: "Do I need any prior makeup experience?",
    a: "No. The workshop is designed for beginners and aspiring artists alike. We start with the basics and build up to professional techniques.",
  },
  {
    q: "Will I receive a certificate?",
    a: "Yes. Every participant who completes the workshop receives a certificate of completion.",
  },
  {
    q: "How do I book bridal makeup?",
    a: "Tap “Reserve a Seat” and share your wedding date and location. We'll get back to you to confirm availability and discuss your look.",
  },
  {
    q: "Which products do you use?",
    a: "We use premium, skin-friendly professional brands suited to your skin type, and we can do a patch test beforehand if you have sensitive skin.",
  },
];
