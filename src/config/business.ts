export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  youtube?: string;
  x?: string;
}

export interface Branding {
  logo?: string;
  primaryColor?: string;
  accentColor?: string;
}

export interface ContactInfo {
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  mapsUrl?: string;
  mapEmbedUrl?: string;
}

export interface OpeningHours {
  day: string;
  hours: string;
}

export interface HeroConfig {
  eyebrow?: string;
  heading?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  rating?: { value: string; count: string };
  primaryButtonLabel?: string;
  secondaryButtonLabel?: string;
}

export interface FeatureItem {
  title: string;
  description?: string;
  icon?: string;
}

export interface ServiceItem {
  name: string;
  description?: string;
  price?: string;
  duration?: string;
  image?: string;
  icon?: string;
}

export interface AboutConfig {
  heading?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  videoUrl?: string;
  stats?: { value: string; label: string }[];
  buttonLabel?: string;
}

export interface BarberProfile {
  name: string;
  title?: string;
  bio?: string;
  specialties?: string[];
  image?: string;
}

export interface GalleryImage {
  src: string;
  alt?: string;
  caption?: string;
}

export interface ReviewItem {
  name: string;
  text: string;
  rating?: number;
  image?: string;
  role?: string;
}

export interface SeoConfig {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
}

export interface BusinessConfig {
  name: string;
  tagline?: string;
  description?: string;
  branding?: Branding;
  contact?: ContactInfo;
  hours?: OpeningHours[];
  announcement?: string;
  topBar?: {
    showAddress?: boolean;
    showPhone?: boolean;
    showAnnouncement?: boolean;
    showSocial?: boolean;
  };
  hero?: HeroConfig;
  features?: FeatureItem[];
  services?: ServiceItem[];
  about?: AboutConfig;
  barbers?: BarberProfile[];
  gallery?: GalleryImage[];
  reviews?: ReviewItem[];
  social?: SocialLinks;
  seo?: SeoConfig;
  footer?: { description?: string };
}

export const business: BusinessConfig = {
  name: "Legend Barber Shop",
  tagline: "Precision. Style. Confidence.",
  description: "Professional barbering and grooming services crafted by experienced barbers.",

  branding: {
    logo: "/images/logo.svg",
    primaryColor: "#C9A15B",
    accentColor: "#E2BD78",
  },

  contact: {
    phone: "+1 212 555 0198",
    whatsapp: "12125550198",
    email: "info@legendbarbershop.com",
    address: "123 Barber Street, New York, NY 10001",
    mapsUrl: "https://maps.google.com/?q=123+Barber+Street+New+York+NY+10001",
    mapEmbedUrl: "",
  },

  hours: [
    { day: "Monday", hours: "9 AM - 8 PM" },
    { day: "Tuesday", hours: "9 AM - 8 PM" },
    { day: "Wednesday", hours: "9 AM - 8 PM" },
    { day: "Thursday", hours: "9 AM - 8 PM" },
    { day: "Friday", hours: "9 AM - 9 PM" },
    { day: "Saturday", hours: "9 AM - 9 PM" },
    { day: "Sunday", hours: "Closed" },
  ],

  announcement: "Walk-ins Welcome",

  hero: {
    eyebrow: "LOOK GOOD. FEEL CONFIDENT.",
    heading: "MORE THAN A CUT. IT'S A LIFESTYLE.",
    description: "Precision cuts, clean fades and timeless style — crafted by professionals who care.",
    image: "/images/hero.webp",
    imageAlt: "A male client with styled hair and a full beard inside an upscale barbershop.",
    rating: { value: "4.9", count: "500+ Reviews" },
    primaryButtonLabel: "BOOK APPOINTMENT",
    secondaryButtonLabel: "VIEW SERVICES",
  },

  features: [
    { title: "Expert Barbers", description: "Skilled & experienced professionals", icon: "scissors" },
    { title: "Premium Products", description: "Top quality products for the best results", icon: "bottle" },
    { title: "Clean & Hygienic", description: "We maintain the highest standards of hygiene", icon: "sparkle" },
    { title: "Satisfaction Guaranteed", description: "Your satisfaction is our priority", icon: "star" },
  ],

  services: [
    { name: "Haircut", description: "Classic cuts tailored to your style", price: "$30", duration: "30 minutes", image: "/images/haircut.webp", icon: "scissors" },
    { name: "Beard Trim", description: "Sharp beard shaping & grooming", price: "$20", duration: "20 minutes", image: "/images/beard.webp", icon: "razor" },
    { name: "Hot Towel Shave", description: "Relaxing straight razor shave", price: "$30", duration: "30 minutes", image: "/images/shave.webp", icon: "towel" },
    { name: "Kids Haircut", description: "Stylish cuts for kids & teens", price: "$25", duration: "25 minutes", image: "/images/kids-haircut.webp", icon: "scissors" },
    { name: "Hair Design", description: "Custom designs & fine line-ups", price: "$15+", duration: "20 minutes", image: "/images/hair-design.webp", icon: "design" },
    { name: "Hair Wash", description: "Refresh with a premium hair wash", price: "$10", duration: "15 minutes", image: "/images/hair-wash.webp", icon: "wash" },
  ],

  about: {
    heading: "Precision. Style. Confidence.",
    description: "At Legend Barber Shop, we believe a great haircut is more than just a service — it's an experience. Our barbers combine skill, passion, and attention to detail to deliver styles that make you look and feel your best.",
    image: "/images/shop-interior.webp",
    imageAlt: "Interior of an upscale traditional barbershop with barber chairs and warm lighting.",
    stats: [
      { value: "10+", label: "Years Experience" },
      { value: "50K+", label: "Happy Clients" },
      { value: "15+", label: "Expert Barbers" },
      { value: "4.9", label: "Client Rating" },
    ],
    buttonLabel: "CONTACT US",
  },

  barbers: [
    { name: "Marcus Cole", title: "Master Barber", bio: "Specialist in classic cuts and modern fades.", specialties: ["Fades", "Beard Sculpting"], image: "/images/barber-1.webp" },
    { name: "Daniel Reyes", title: "Senior Barber", bio: "Precision line-ups and custom hair designs.", specialties: ["Line-ups", "Hair Design"], image: "/images/barber-2.webp" },
    { name: "James Walker", title: "Barber", bio: "Hot towel shaves and traditional grooming.", specialties: ["Hot Towel Shave"], image: "/images/barber-3.webp" },
  ],

  gallery: [
    { src: "/images/gallery-1.webp", alt: "Fresh fade haircut result." },
    { src: "/images/gallery-2.webp", alt: "Beard trim and shape-up." },
    { src: "/images/gallery-3.webp", alt: "Barbershop interior." },
    { src: "/images/gallery-4.webp", alt: "Custom hair design." },
    { src: "/images/gallery-5.webp", alt: "Client transformation." },
    { src: "/images/gallery-6.webp", alt: "Professional barber at work." },
  ],

  reviews: [
    { name: "James T.", text: "Best barber shop in town! Always consistent and professional. Love the vibe and the results.", rating: 5, image: "/images/review-1.webp" },
    { name: "Michael R.", text: "Clean fades, great service, and friendly barbers. Highly recommend!", rating: 5, image: "/images/review-2.webp" },
    { name: "David L.", text: "The best experience every time! These guys know what they're doing.", rating: 5, image: "/images/review-3.webp" },
  ],

  social: {
    instagram: "https://instagram.com/legendbarbershop",
    facebook: "https://facebook.com/legendbarbershop",
    tiktok: "",
    youtube: "",
  },

  seo: {
    title: "Legend Barber Shop | Professional Barber Services",
    description: "Professional haircuts, beard trims and grooming services in New York.",
    keywords: ["barbershop", "haircut", "beard trim", "hot towel shave", "New York barber"],
    ogImage: "/images/og-image.webp",
    canonical: "https://example.com",
  },

  footer: {
    description: "Precision cuts. Premium service. Timeless style.",
  },
};