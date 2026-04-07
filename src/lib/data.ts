export const siteConfig = {
  name: "Jocel Beauty Lounge",
  tagline: "Where beauty meets artistry",
  description:
    "Jocel Beauty Lounge — your sanctuary for Hair, Nails, Lashes & Skin treatments in Metro Manila, Philippines.",
  url: "https://jocelbeautylounge.com",
  socials: {
    instagram: "https://www.instagram.com/jocelbeautylounge",
    facebook: "https://www.facebook.com/jocelbeautylounge/",
  },
};

export interface Service {
  title: string;
  tagline: string;
  description: string;
  price: string;
  image: string;
}

export const services: Service[] = [
  {
    title: "Hair",
    tagline: "Color, Cut & Styling",
    description:
      "From balayage to rebonding, our stylists craft looks that turn heads. Personalized consultations ensure your hair tells your story.",
    price: "Starting at ₱500",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=750&fit=crop",
  },
  {
    title: "Nails",
    tagline: "Gel, Acrylic & Nail Art",
    description:
      "Intricate nail art, gel extensions, and luxurious manicure-pedicure sets. Your hands deserve art.",
    price: "Starting at ₱350",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=750&fit=crop",
  },
  {
    title: "Lashes",
    tagline: "Extensions & Lifts",
    description:
      "Classic, volume, or mega volume — wake up every morning with effortlessly dramatic eyes.",
    price: "Starting at ₱800",
    image:
      "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=600&h=750&fit=crop",
  },
  {
    title: "Skin",
    tagline: "Facials & Treatments",
    description:
      "Diamond peel, hydrafacials, and rejuvenating treatments that let your natural glow shine through.",
    price: "Starting at ₱600",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=750&fit=crop",
  },
];

export interface Testimonial {
  name: string;
  text: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Maria C.",
    text: "Jocel Beauty Lounge is my sanctuary. Every visit leaves me feeling renewed and beautiful. The staff truly cares about their craft.",
    rating: 5,
  },
  {
    name: "Angelica R.",
    text: "Best lash extensions in town! They last so long and look incredibly natural. I won't go anywhere else.",
    rating: 5,
  },
  {
    name: "Patricia L.",
    text: "The nail art here is next level. My friends always ask where I get my nails done. The attention to detail is unmatched.",
    rating: 5,
  },
  {
    name: "Diane S.",
    text: "From hair color to facials, they do everything perfectly. The ambiance is so relaxing — it's my happy place.",
    rating: 5,
  },
];

export const marqueeItems = [
  "Hair Coloring",
  "Balayage",
  "Keratin Treatment",
  "Gel Nails",
  "Nail Art",
  "Lash Extensions",
  "Lash Lift",
  "Diamond Peel",
  "Hydrafacial",
  "Rebonding",
  "Manicure & Pedicure",
  "Bridal Package",
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&h=600&fit=crop",
    alt: "Hair styling session",
  },
  {
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500&h=600&fit=crop",
    alt: "Beauty treatment",
  },
  {
    src: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=500&h=600&fit=crop",
    alt: "Nail art design",
  },
  {
    src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=500&h=600&fit=crop",
    alt: "Salon interior",
  },
  {
    src: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=500&h=600&fit=crop",
    alt: "Lash extensions",
  },
  {
    src: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=500&h=600&fit=crop",
    alt: "Skincare treatment",
  },
];

export const contactInfo = [
  {
    icon: "MapPin" as const,
    title: "Visit Us",
    lines: ["Jocel Beauty Lounge", "Metro Manila, Philippines"],
  },
  {
    icon: "MessageCircle" as const,
    title: "Contact",
    lines: ["Message us on Facebook", "or Instagram DM"],
  },
  {
    icon: "Clock" as const,
    title: "Hours",
    lines: ["Mon – Sat: 9AM – 8PM", "Sunday: 10AM – 6PM"],
  },
];

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 2000, suffix: "+", label: "Happy Clients" },
  { value: 15, suffix: "+", label: "Expert Staff" },
  { value: 50, suffix: "+", label: "Services" },
];
