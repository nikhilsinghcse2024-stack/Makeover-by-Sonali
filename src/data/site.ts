// ============================================================================
// Makeover by Sonali — Central Editable Content Store
// ============================================================================
// Update any studio copy, prices, placeholder photos, team titles, courses,
// reviews, or webhook URLs here. Every placeholder item is marked with TODO.
// ============================================================================

export type ServiceCategory =
  | "Bridal"
  | "Engagement"
  | "Party"
  | "Hair"
  | "Nails";

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  startingPrice: string; // TODO: Replace with studio rate
  duration: string; // TODO: Replace with exact session time
  featured?: boolean;
  image?: string | null;
  imageAlt?: string;
}

export interface PackageTier {
  id: string;
  name: string;
  subtitle: string;
  startingPrice: string; // TODO: Replace with real package price
  isPopular?: boolean;
  badgeText?: string;
  idealFor: string;
  inclusions: {
    trialLook: string;
    makeupType: string;
    hairStyling: string;
    drapingAndSetting: string;
    nailService: string;
    familyAddOn: string;
    venueTravel: string;
  };
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: ServiceCategory;
  caption: string;
  aspect: "portrait" | "landscape" | "square";
  image: string | null; // TODO: Replace null entries with studio photos
  placeholderLabel: string;
}

export interface TeamMember {
  id: string;
  name: string;
  roleTitle: string; // TODO: Confirm exact role title with owner
  specialty: string;
  bio: string;
  photo: string | null; // TODO: Add artist portrait photo
}

export interface AcademyCourse {
  id: string;
  title: string;
  duration: string; // TODO: Confirm duration with owner
  fee: string; // TODO: Confirm fee with owner
  schedule: string; // TODO: Confirm batch timing with owner
  highlights: string[];
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  themeSource: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  category: string;
  rating: number;
  reviewerName: string; // TODO: Add verified Google reviewer name
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholderPolicy?: boolean;
}

export interface InstagramTile {
  id: string;
  title: string;
  category: string;
  image: string | null; // TODO: Replace with real Instagram post stills
}

export const SITE_CONFIG = {
  brand: {
    name: "Makeover by Sonali",
    shortName: "Makeover by Sonali",
    city: "Agra",
    tagline: "Your most beautiful day, perfectly crafted.",
    eyebrow: "Khandari, Agra · Bridal & Beauty Studio",
  },

  announcement: {
    enabled: true,
    // TODO: Update seasonal offer or wedding calendar notice as needed
    message: "Wedding & Engagement calendar open",
    ctaLabel: "Check Availability",
  },

  contact: {
    phoneDisplay: "+91 85320 81653",
    phoneHref: "tel:+918532081653",
    whatsappNumber: "918532081653",
    addressLine1: "2nd Floor, Shanti City Center",
    addressLine2: "Nasirabad Colony, Khandari, Agra",
    addressPostal: "Uttar Pradesh 282002",
    fullAddress:
      "2nd Floor, Shanti City Center, Nasirabad Colony, Khandari, Agra, Uttar Pradesh 282002",
    // Google Maps embed query for exact address
    mapEmbedUrl:
      "https://www.google.com/maps?q=2nd+Floor,+Shanti+City+Center,+Nasirabad+Colony,+Khandari,+Agra,+Uttar+Pradesh+282002&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=2nd+Floor+Shanti+City+Center+Nasirabad+Colony+Khandari+Agra+Uttar+Pradesh+282002",
  },

  hours: {
    openHour24: 10, // 10:00 AM
    closeHour24: 22, // 10:00 PM
    displayDaily: "10:00 AM – 10:00 PM",
    daysSummary: "Open every day",
    scheduleRows: [
      { day: "Monday", hours: "10:00 AM – 10:00 PM" },
      { day: "Tuesday", hours: "10:00 AM – 10:00 PM" },
      { day: "Wednesday", hours: "10:00 AM – 10:00 PM" },
      { day: "Thursday", hours: "10:00 AM – 10:00 PM" },
      { day: "Friday", hours: "10:00 AM – 10:00 PM" },
      { day: "Saturday", hours: "10:00 AM – 10:00 PM" },
      { day: "Sunday", hours: "10:00 AM – 10:00 PM" },
    ],
  },

  reviewsSummary: {
    rating: 4.9,
    ratingText: "4.9 Google Rating",
    count: 445,
    countText: "445+ Reviews",
    specialtyText: "Bridal, Party & Academy",
    // TODO: Paste your direct Google Business Profile review URL here
    googleReviewsUrl:
      "https://www.google.com/maps/search/?api=1&query=Makeover+by+Sonali+Shanti+City+Center+Khandari+Agra",
  },

  social: {
    // TODO: Replace with exact Instagram handle and URL
    instagramHandle: "@makeoverbysonali.agra (Placeholder)",
    instagramUrl: "https://instagram.com/",
  },

  integrations: {
    // TODO: Paste your deployed Google Apps Script Web App URL to log enquiries into Google Sheets
    bookingWebhookUrl: "",
  },

  hero: {
    headlinePrefix: "Your most beautiful day,",
    headlineEmphasis: "perfectly crafted.",
    subtext:
      "Bespoke bridal, engagement, Nikah, and reception artistry in Khandari, Agra — paired with Silk Bliss hair rituals, bridal nail extensions, and warm family styling.",
    primaryCta: "Book a Consultation",
    secondaryCta: "Chat on WhatsApp",
    image: "/src/assets/images/hero_bridal_portrait_1796551427255.jpg",
    imageAlt:
      "Editorial bridal makeup portrait at Makeover by Sonali studio in Agra",
  },

  services: [
    {
      id: "bridal-makeup",
      title: "Bridal Makeup",
      category: "Signature Bridal",
      description:
        "Luminous, long-wearing bridal base, detailed eye artistry, hair setting, and dupatta pinning tailored for your wedding lighting and rituals.",
      startingPrice: "Starting at Rs X,XXX", // TODO: Add actual rate
      duration: "Approx. X–X hrs (Placeholder)",
      featured: true,
      image: "/src/assets/images/hero_bridal_portrait_1796551427255.jpg",
      imageAlt: "Bridal makeup look in ivory and rose gold",
    },
    {
      id: "engagement-reception-makeup",
      title: "Engagement, Nikah & Reception Makeup",
      category: "Ceremonial & Multi-Day",
      description:
        "Cohesive multi-event transformations — from soft sunlit engagement glow and graceful Nikah poise to sculpted evening reception glam.",
      startingPrice: "Starting at Rs X,XXX", // TODO: Add actual rate
      duration: "Approx. X–X hrs (Placeholder)",
      featured: true,
      image: "/src/assets/images/portfolio_nikah_reception_1796551427603.jpg",
      imageAlt: "Reception and Nikah makeup styling with glowing skin base",
    },
    {
      id: "party-occasion-makeup",
      title: "Party & Family Occasion Makeup",
      category: "Celebration & Family",
      description:
        "Thoughtful, camera-ready looks for sisters, mothers, bridesmaids, and wedding guests who want natural radiance and neat finishing.",
      startingPrice: "Starting at Rs X,XXX", // TODO: Add actual rate
      duration: "Approx. X.X hrs (Placeholder)",
      image: null,
    },
    {
      id: "hair-styling",
      title: "Hair Styling",
      category: "Bridal & Occasion Hair",
      description:
        "Fresh floral buns, structured chignons, soft Hollywood waves, and traditional braids styled by Pratham and the hair team.",
      startingPrice: "Starting at Rs X,XXX", // TODO: Add actual rate
      duration: "Approx. X hr (Placeholder)",
      image: null,
    },
    {
      id: "silk-bliss-hair-treatment",
      title: "Silk Bliss Hair Treatment",
      category: "Hair Care Ritual",
      description:
        "Nourishing studio treatment designed to leave hair feeling visibly soft, smooth, and manageable — a client favourite before big events.",
      startingPrice: "Starting at Rs X,XXX", // TODO: Add actual rate
      duration: "Approx. X.X hrs (Placeholder)",
      image: "/src/assets/images/service_silk_hair_1796551428170.jpg",
      imageAlt: "Smooth, glossy hair after Silk Bliss hair treatment",
    },
    {
      id: "bridal-nail-extensions",
      title: "Bridal Nail Extensions",
      category: "Nail Artistry",
      description:
        "Neat, custom-shaped bridal nail extensions, subtle French tips, and delicate detailing crafted by Rakhi to complement mehndi and bridal jewellery.",
      startingPrice: "Starting at Rs X,XXX", // TODO: Add actual rate
      duration: "Approx. X.X hrs (Placeholder)",
      image: "/src/assets/images/service_bridal_nails_1796551428786.jpg",
      imageAlt: "Bridal almond nail extensions with delicate gold detail",
    },
    {
      id: "manicure-pedicure",
      title: "Manicure & Pedicure",
      category: "Hand & Foot Care",
      description:
        "Gentle, hygienic grooming, exfoliation, and polish finishing by Anil and team for soft, event-ready hands and feet.",
      startingPrice: "Starting at Rs X,XXX", // TODO: Add actual rate
      duration: "Approx. X hr (Placeholder)",
      image: null,
    },
  ] satisfies ServiceItem[],

  packages: [
    {
      id: "essential-bridal",
      name: "Essential",
      subtitle: "Single-Event Studio Look",
      startingPrice: "Starting at Rs X,XXX", // TODO: Replace with real package rate
      idealFor: "Ideal for engagement, haldi, sangeet, or intimate ceremonies.",
      inclusions: {
        trialLook: "Consultation included (Trial add-on optional — confirm)",
        makeupType: "HD / Occasion Bridal Base (Placeholder)",
        hairStyling: "Classic styling & setting included",
        drapingAndSetting: "Dupatta / saree pinning included",
        nailService: "Optional nail polish / add-on extensions",
        familyAddOn: "Family slot priority (per-person add-on)",
        venueTravel: "In-studio service at Khandari, Agra",
      },
    },
    {
      id: "signature-bridal",
      name: "Signature",
      subtitle: "Complete Wedding Day Experience",
      startingPrice: "Starting at Rs XX,XXX", // TODO: Replace with real package rate
      isPopular: true,
      badgeText: "Most Popular",
      idealFor: "Tailored for the main Wedding, Phere, or Nikah ceremony.",
      inclusions: {
        trialLook: "Pre-bridal look consultation (Trial policy: confirm)",
        makeupType: "Long-wear Luminous Bridal Finish (Placeholder)",
        hairStyling: "Custom bridal hairdo + floral placement",
        drapingAndSetting: "Full lehenga / bridal dupatta & jewellery setting",
        nailService: "Bridal Nail Extensions / Manicure add-on (Placeholder)",
        familyAddOn: "1–2 family look slots reserved (Confirm pricing)",
        venueTravel: "Studio or Agra venue travel (Confirm terms)",
      },
    },
    {
      id: "royal-bridal",
      name: "Royal",
      subtitle: "Multi-Event Bridal Trousseau",
      startingPrice: "Starting at Rs XX,XXX", // TODO: Replace with real package rate
      idealFor:
        "Crafted for multi-day celebrations (e.g. Nikah + Reception or Engagement + Wedding).",
      inclusions: {
        trialLook: "Dedicated pre-bridal trial & skin prep guidance (Confirm)",
        makeupType: "2+ Distinct Custom Bridal Looks (Placeholder)",
        hairStyling: "Distinct hair transitions for each ceremony",
        drapingAndSetting: "Full outfit & jewellery draping across events",
        nailService: "Bridal Nail Extensions + Manicure & Pedicure (Placeholder)",
        familyAddOn: "Dedicated family styling block (Mother / Sisters)",
        venueTravel: "On-venue availability in Agra & nearby (Confirm)",
      },
    },
  ] satisfies PackageTier[],

  portfolio: [
    {
      id: "port-1",
      title: "Ivory & Rose-Gold Bridal Look",
      category: "Bridal",
      caption: "Soft luminous base, rose-bronze eyes, and fresh floral bun (Sample Visual)",
      aspect: "portrait",
      image: "/src/assets/images/hero_bridal_portrait_1796551427255.jpg",
      placeholderLabel: "Bridal Studio Look",
    },
    {
      id: "port-2",
      title: "Nikah & Reception Radiance",
      category: "Engagement",
      caption: "Glass-skin glow with sculpted cheekbones and rosewood lips (Sample Visual)",
      aspect: "portrait",
      image: "/src/assets/images/portfolio_nikah_reception_1796551427603.jpg",
      placeholderLabel: "Nikah & Reception Look",
    },
    {
      id: "port-3",
      title: "Almond French & Gold Leaf Nails",
      category: "Nails",
      caption: "Custom bridal nail extensions with delicate sheer finish (Sample Visual)",
      aspect: "landscape",
      image: "/src/assets/images/service_bridal_nails_1796551428786.jpg",
      placeholderLabel: "Bridal Nail Extensions",
    },
    {
      id: "port-4",
      title: "Silk Bliss Glossy Waves",
      category: "Hair",
      caption: "Smooth, frizz-free texture and shine post Silk Bliss ritual (Sample Visual)",
      aspect: "landscape",
      image: "/src/assets/images/service_silk_hair_1796551428170.jpg",
      placeholderLabel: "Silk Bliss Hair",
    },
    {
      id: "port-5",
      title: "Crimson Bridal Soft-Glam",
      category: "Bridal",
      caption: "Balanced warm shimmer eye with soft matte-rose lip (Sample Visual)",
      aspect: "portrait",
      image: "/src/assets/images/before_after_glam_1796551429569.jpg",
      placeholderLabel: "Bridal Transformation",
    },
    {
      id: "port-6",
      title: "Sangeet & Cocktail Party Look",
      category: "Party",
      caption: "Photo to be added — replace with real client party look",
      aspect: "square",
      image: null,
      placeholderLabel: "Party & Sangeet Portfolio · Photo to be added",
    },
    {
      id: "port-7",
      title: "Floral Jadau Chignon Styling",
      category: "Hair",
      caption: "Photo to be added — replace with real bridal hairstyle photo",
      aspect: "portrait",
      image: null,
      placeholderLabel: "Bridal Hairdo · Photo to be added",
    },
    {
      id: "port-8",
      title: "Sister & Mother Occasion Glam",
      category: "Party",
      caption: "Photo to be added — replace with real family makeover photo",
      aspect: "landscape",
      image: null,
      placeholderLabel: "Family Occasion Look · Photo to be added",
    },
  ] satisfies PortfolioItem[],

  beforeAfter: {
    beforeImage: "/src/assets/images/before_after_natural_1796551428156.jpg",
    beforeAlt: "Natural bare skin prior to bridal makeup application",
    afterImage: "/src/assets/images/before_after_glam_1796551429569.jpg",
    afterAlt: "Finished soft-glam Indian bridal makeup look",
    consentNote:
      "Studio demonstration visual · Real client before/after transformations shared only with client consent.",
  },

  team: [
    {
      id: "sonali",
      name: "Sonali",
      roleTitle: "Founder & Lead Makeup Artist (Confirm Title)",
      specialty: "Bridal, Nikah, Reception & Occasion Makeup",
      bio: "Known by clients for meticulous attention to detail, seamless skin-like bases, and calm professionalism across multi-day weddings.",
      photo: null, // TODO: Add Sonali's portrait photo
    },
    {
      id: "rakhi",
      name: "Rakhi",
      roleTitle: "Nails & Beauty Specialist (Confirm Title)",
      specialty: "Bridal Nail Extensions & Beauty Services",
      bio: "Crafted delicate, elegant bridal nail extensions praised by brides for clean shaping and lasting finish.",
      photo: null, // TODO: Add Rakhi's portrait photo
    },
    {
      id: "adil",
      name: "Adil",
      roleTitle: "Hair Treatment Specialist (Confirm Title)",
      specialty: "Silk Bliss & Hair Care Treatments",
      bio: "Delivers restorative hair treatments that leave hair noticeably soft, smooth, and prepped for effortless styling.",
      photo: null, // TODO: Add Adil's portrait photo
    },
    {
      id: "anil",
      name: "Anil",
      roleTitle: "Manicure & Pedicure Specialist (Confirm Title)",
      specialty: "Manicure, Pedicure & Hand-Foot Grooming",
      bio: "Recognised for neat, thorough manicure and pedicure care in a welcoming, hygienic studio environment.",
      photo: null, // TODO: Add Anil's portrait photo
    },
    {
      id: "pratham",
      name: "Pratham",
      roleTitle: "Hair Stylist (Confirm Title)",
      specialty: "Bridal & Occasion Hair Styling",
      bio: "Creates structured bridal buns, soft occasion waves, and secure dupatta-ready hair designs.",
      photo: null, // TODO: Add Pratham's portrait photo
    },
  ] satisfies TeamMember[],

  academy: {
    // TODO: Confirm all academy course names, durations, fees, and batch dates with the studio owner.
    notice:
      "Academy details below are placeholders — please confirm batch schedules, curriculum, and fees directly with the studio.",
    courses: [
      {
        id: "pro-makeup",
        title: "Professional Makeup Artistry",
        duration: "X Weeks (Confirm with owner)",
        fee: "Fee on enquiry · Rs XX,XXX (Placeholder)",
        schedule: "Weekday / Weekend batches (Confirm)",
        highlights: [
          "Skin prep, undertone matching & long-wear bridal base",
          "Traditional, Nikah, reception & party eye techniques",
          "Client consultation & hygiene standards (Confirm syllabus)",
        ],
      },
      {
        id: "hair-styling-course",
        title: "Bridal & Occasion Hair Styling",
        duration: "X Weeks (Confirm with owner)",
        fee: "Fee on enquiry · Rs XX,XXX (Placeholder)",
        schedule: "Practical hands-on sessions (Confirm)",
        highlights: [
          "Volume building, waves & heat-styling safety",
          "Bridal buns, floral placement & dupatta pinning",
          "Finishing & frizz control (Confirm syllabus)",
        ],
      },
      {
        id: "nail-art-course",
        title: "Nail Extensions & Nail Art",
        duration: "X Weeks (Confirm with owner)",
        fee: "Fee on enquiry · Rs XX,XXX (Placeholder)",
        schedule: "Studio-based training (Confirm)",
        highlights: [
          "Nail prep, cuticle care & hygiene protocols",
          "Bridal extensions, shaping & French finishes",
          "Minimalist bridal accents & safe removal (Confirm syllabus)",
        ],
      },
    ] satisfies AcademyCourse[],
  },

  whyChooseUs: [
    {
      id: "luminous-base",
      title: "Flawless, Long-Lasting Base & Glow",
      description:
        "Clients consistently highlight how naturally luminous the base sits on skin — staying fresh from early rituals through reception photos.",
      themeSource: "From bridal & Nikah-reception feedback",
    },
    {
      id: "attention-to-detail",
      title: "Neat Finishing & Attention to Detail",
      description:
        "From crisp eyeliner and dupatta pins to seamless nail shaping, every step is completed patiently and neatly.",
      themeSource: "From service quality reviews",
    },
    {
      id: "welcoming-team",
      title: "Skilled, Polite & Welcoming Staff",
      description:
        "Specialists across makeup, hair treatments, styling, and nail care work together so you feel relaxed and unhurried.",
      themeSource: "From hair & nail studio reviews",
    },
    {
      id: "multi-event-care",
      title: "Cohesive Multi-Event Bridal Care",
      description:
        "Thoughtful look transitions across multi-day ceremonies such as Nikah and Reception without feeling repetitive.",
      themeSource: "From multi-day bridal bookings",
    },
    {
      id: "family-attention",
      title: "Care for the Entire Family",
      description:
        "Sisters, mothers, and close relatives receive the same calm, tailored attention so the whole bridal party feels confident.",
      themeSource: "From wedding & family feedback",
    },
  ] satisfies WhyChooseUsItem[],

  // IMPORTANT: Verbatim real Google reviews provided in brief. Do NOT edit quote text.
  reviews: [
    {
      id: "rev-1",
      quote:
        "I had an amazing experience getting my bridal nail extensions done here! The nails turned out absolutely beautiful, elegant, and exactly what I wanted for my special day.",
      category: "Nails and Bridal",
      rating: 5,
      reviewerName: "Google Reviewer", // TODO: Add verified reviewer name
    },
    {
      id: "rev-2",
      quote:
        "I decided to get the Silk Bliss hair treatment along with a manicure and pedicure. My hair feels so soft and smooth after the treatment and I'm loving how my manicure and pedicure have turned out. The staff were friendly, professional and made me feel welcome.",
      category: "Hair and Nails",
      rating: 5,
      reviewerName: "Google Reviewer", // TODO: Add verified reviewer name
    },
    {
      id: "rev-3",
      quote:
        "I recently visited Makeover by Sonali Salon and had a wonderful experience. I was extremely impressed with her professionalism, attention to detail, and the quality of her work. Everything was done very neatly and with great care.",
      category: "Service Quality",
      rating: 5,
      reviewerName: "Google Reviewer", // TODO: Add verified reviewer name
    },
    {
      id: "rev-4",
      quote:
        "I booked makeup for two days, one for my sister's Nikah ceremony and another for her Reception. The applied base was amazing and the glow emerged beautifully.",
      category: "Bridal Makeup",
      rating: 5,
      reviewerName: "Google Reviewer", // TODO: Add verified reviewer name
    },
    {
      id: "rev-5",
      quote:
        "Thank you so much for making my special day more special. Everyone appreciated it and I was satisfied. My sisters and mother absolutely loved their looks. You are really very talented.",
      category: "Wedding and Family",
      rating: 5,
      reviewerName: "Google Reviewer", // TODO: Add verified reviewer name
    },
  ] satisfies ReviewItem[],

  faqs: [
    {
      id: "faq-book",
      question: "How do I book my bridal or occasion makeup date?",
      answer:
        "Use our consultation form on this page or message us directly on WhatsApp at +91 85320 81653 with your ceremony date, occasion, and preferred services. Our team will confirm availability and walk you through next steps.",
    },
    {
      id: "faq-trial",
      question: "Do you offer bridal makeup consultations or trials?",
      answer:
        "Yes, we recommend a pre-bridal consultation to discuss your outfits, skin type, jewellery, and preferred finish. Placeholder: Please confirm trial availability and trial fee adjustments directly with the studio when booking.",
      isPlaceholderPolicy: true,
    },
    {
      id: "faq-advance",
      question: "What is your advance booking and cancellation policy?",
      answer:
        "Placeholder Policy (Confirm with owner): Date blocking typically requires an advance booking deposit, with rescheduling subject to date availability. Exact advance percentage and cancellation terms will be shared in writing at consultation.",
      isPlaceholderPolicy: true,
    },
    {
      id: "faq-travel",
      question: "Do you travel to wedding venues in Agra or outstation?",
      answer:
        "You can get ready comfortably at our Khandari studio or request on-venue styling for weddings in Agra. Venue travel availability and travel charges depend on timing and location — confirm with our team during your enquiry.",
    },
    {
      id: "faq-bring",
      question: "What should I bring on the day of my bridal makeup?",
      answer:
        "Please carry your bridal outfit, all jewellery (nath, maang tikka, jhumkas, bangles), safety pins if customised, blouse/dupatta, hair extensions if any, and reference photos of outfits. Arrive with clean, moisturised skin and dry hair.",
    },
    {
      id: "faq-products",
      question: "Which makeup and hair products do you use?",
      answer:
        "Placeholder (Confirm brands with owner): Our artists curate skin-friendly, long-wear studio cosmetics and professional haircare suited to Indian skin tones and humid or evening lighting conditions. Specific brand preferences or sensitivities can be discussed at your consultation.",
      isPlaceholderPolicy: true,
    },
    {
      id: "faq-duration",
      question: "How long does bridal makeup and hair styling take?",
      answer:
        "Placeholder Timing (Confirm with studio): Please reserve roughly 2.5 to 3.5 hours for complete bridal skin prep, makeup, hair styling, and outfit/jewellery draping so nothing feels rushed.",
      isPlaceholderPolicy: true,
    },
    {
      id: "faq-family",
      question: "Can mothers, sisters, and guests get ready together?",
      answer:
        "Yes! We regularly style mothers, sisters, and bridesmaids alongside the bride. Simply select multiple services or mention the number of family members in your booking request so we assign sufficient artists.",
    },
    {
      id: "faq-academy",
      question: "How do admissions work for the Makeup Academy?",
      answer:
        "Placeholder (Confirm with owner): Admissions for makeup, hair styling, and nail art courses are handled through studio enquiry. Use the 'Request Course Details' form in the Academy section or call +91 85320 81653 for batch dates and fee details.",
      isPlaceholderPolicy: true,
    },
  ] satisfies FaqItem[],

  instagramTiles: [
    {
      id: "ig-1",
      title: "Bridal Portrait Study",
      category: "Bridal",
      image: "/src/assets/images/hero_bridal_portrait_1796551427255.jpg",
    },
    {
      id: "ig-2",
      title: "Reception Glow",
      category: "Reception",
      image: "/src/assets/images/portfolio_nikah_reception_1796551427603.jpg",
    },
    {
      id: "ig-3",
      title: "Bridal Nail Artistry",
      category: "Nails",
      image: "/src/assets/images/service_bridal_nails_1796551428786.jpg",
    },
    {
      id: "ig-4",
      title: "Silk Bliss Finish",
      category: "Hair Care",
      image: "/src/assets/images/service_silk_hair_1796551428170.jpg",
    },
    {
      id: "ig-5",
      title: "Behind the Chair",
      category: "Studio Reel · Photo to be added",
      image: null,
    },
    {
      id: "ig-6",
      title: "Academy Practice",
      category: "Academy · Photo to be added",
      image: null,
    },
  ] satisfies InstagramTile[],
};
