import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Glam For You Makeup Artist",
  shortName: "Glam For You",
  tagline: "Certified makeup and hair stylist for bridal and non bridal looks in Brampton and the GTA.",
  category: "Bridal makeup and hair",
  schemaType: "BeautySalon",
  area: "Brampton and GTA, ON",
  siteUrl: "https://glam-for-you-ca.vercel.app",

  theme: {
    tone: "blush",
    preset: "salon-chic",
    colors: { accent: "#b29a80" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Bridal and non bridal makeup and hair in the GTA",
    headline: "Soft, elegant glam for your big day",
    subhead: "Glam For You is a certified makeup and hair stylist in the GTA, creating bridal and non bridal looks, bridesmaid glam and event hairstyles. The 2027 calendar is open and travel is welcome. DM or email to inquire.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/glamforyou6ix" },
    images: [
      { src: "/images/post-6.jpg", alt: "Bridal look with a pink dupatta, statement necklace and maang tikka", width: 1290, height: 1289 },
      { src: "/images/post-2.jpg", alt: "Soft glam on a bride in a red and gold outfit", width: 640, height: 1136 },
      { src: "/images/post-4.jpg", alt: "Simple elegant wedding day look in a green outfit", width: 640, height: 1136 },
    ],
    secondaryCta: { label: "See the looks", href: "#gallery" },
  },

  highlights: [
    "Certified makeup and hair stylist",
    "Bridal and non bridal",
    "Bridesmaid glam",
    "2027 calendar open",
    "Open to travel",
  ],

  about: {
    title: "Glam for every celebration",
    body: [
      "Glam For You is a certified makeup and hair stylist in the GTA, offering bridal and non bridal makeup and hair for weddings, receptions and big events.",
      "From soft, elegant wedding day looks to glowing bridesmaid glam, every look is styled to suit the occasion.",
    ],
    image: { src: "/images/post-10.jpg", alt: "Elegant reception look with soft glam and a pastel outfit", width: 640, height: 1136 },
  },

  menu: {
    label: "Services",
    title: "Makeup and hair services",
    variant: "list",
    showPrices: false,
    priceNote: "Message us for pricing and availability for your date.",
    groups: [
      {
        title: "Makeup and hair",
        items: [
          { name: "Bridal makeup and hair", description: "Your wedding day look." },
          { name: "Non bridal makeup and hair", description: "Glam for receptions, parties and special events." },
          { name: "Bridesmaid glam", description: "Soft, elegant and glowing looks for the bridal party." },
          { name: "Event hairstyles", description: "Loose Hollywood waves, soft waves and reception hairstyles." },
        ],
      },
    ],
    footnote: "Based in Brampton and the GTA, open to travel.",
  },

  gallery: {
    title: "Recent looks",
    items: [
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "Bridesmaid glam in a green and gold outfit", caption: "Bridesmaid glam", href: "https://www.instagram.com/p/DhGqjJWzt66/" },
      { src: "/images/post-2.jpg", width: 640, height: 1136, alt: "Soft glam perfection on a bride", caption: "Soft glam", href: "https://www.instagram.com/p/DdKlstHP1K3/" },
      { src: "/images/post-3.jpg", width: 640, height: 1136, alt: "Soft glam look in a white shawl", caption: "Soft glam", href: "https://www.instagram.com/p/DZjBASBPYv9/" },
      { src: "/images/post-4.jpg", width: 640, height: 1136, alt: "Simple elegant look for wedding day", caption: "Wedding day look", href: "https://www.instagram.com/p/DZSnhU5v6IK/" },
      { src: "/images/post-5.jpg", width: 640, height: 1136, alt: "Simple elegance look with natural lashes", caption: "Simple elegance", href: "https://www.instagram.com/p/DYiYAaLPvPp/" },
      { src: "/images/post-6.jpg", width: 1290, height: 1289, alt: "Bridal look ready for a sister's big day", caption: "Bridal look", href: "https://www.instagram.com/p/DO9WJCnlZcF/" },
      { src: "/images/post-7.jpg", width: 1440, height: 1440, alt: "Bridal look with a pink dupatta", caption: "Bridal look", href: "https://www.instagram.com/p/DO9WJCnlZcF/" },
      { src: "/images/post-8.jpg", width: 1440, height: 1440, alt: "Bridal makeup close up with a pink dupatta", caption: "Bridal makeup", href: "https://www.instagram.com/p/DO9WJCnlZcF/" },
      { src: "/images/post-9.jpg", width: 640, height: 1136, alt: "Wedding day glam with soft eyes", caption: "Wedding day glam", href: "https://www.instagram.com/p/DOcqNJ9DOcC/" },
      { src: "/images/post-10.jpg", width: 640, height: 1136, alt: "Elegant reception look", caption: "Reception look", href: "https://www.instagram.com/p/DOWJ2cPDyTT/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "glamforyou6ix",
    embeds: ["https://www.instagram.com/p/DhGqjJWzt66/", "https://www.instagram.com/p/DdKlstHP1K3/", "https://www.instagram.com/p/DYiYAaLPvPp/"],
  },

  order: {
    label: "How to book",
    title: "Book your glam",
    intro: "2027 bridal and event bookings are now open. DM or email to inquire.",
    headerCtaLabel: "Book",
    dmMessage: "Hi! I would like to inquire about makeup and hair.\nEvent date:\nEvent type (bridal, non bridal, bridesmaid):\nLocation:\nLook preference:",
    links: [
      { label: "DM to book", href: "https://ig.me/m/glamforyou6ix" },
      { label: "Email to inquire", href: "mailto:glamforyou6@gmail.com" },
    ],
    note: "Based in Brampton and the GTA, open to travel.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM or email glamforyou6@gmail.com with your date, event type and location to inquire." },
    { q: "What services do you offer?", a: "Bridal and non bridal makeup and hair, bridesmaid glam and event hairstyles." },
    { q: "Do you travel?", a: "Yes, travel is welcome." },
    { q: "Are you taking bookings for 2027?", a: "Yes, 2027 bridal and event bookings are open." },
  ],

  contact: {
    title: "Contact",
    area: "Brampton and GTA, ON",
    email: "glamforyou6@gmail.com",
    socials: [
    ],
  },

  seo: {
    title: "Glam For You Makeup Artist | Bridal makeup and hair in Brampton",
    description: "Certified makeup and hair stylist in Brampton and the GTA for bridal, non bridal and bridesmaid glam. 2027 bookings open, open to travel. DM or email.",
    keywords: ["Brampton makeup artist", "bridal makeup and hair GTA", "bridesmaid makeup Brampton", "Punjabi bridal makeup GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
