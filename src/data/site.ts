export interface NavLink {
  id: number;
  title: string;
  href: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  deliverable: string;
  iconName:
    | "instagram"
    | "pen"
    | "video"
    | "megaphone"
    | "laptop"
    | "users"
    | "trending"
    | "hash"
    | "sparkles";
}

export interface CaseResult {
  client: string;
  industry: string;
  metric: string;
  outcome: string;
  summary: string;
}

export interface WhyChooseUsItem {
  id: number;
  title: string;
  description: string;
  iconName: "award" | "users" | "headset" | "trending";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  checkpoints: string[];
}

export interface PricingPlan {
  id: number;
  title: string;
  price: string;
  offer: string | null;
  offerPrice: string | null;
  popular: boolean;
  features: string[];
}

export interface TestimonialItem {
  id: number;
  name: string;
  company: string;
  review: string;
  rating: number;
}

export interface ContactInfoItem {
  id: number;
  title: string;
  value: string;
  href?: string;
  whatsapp?: string;
  iconName: "phone" | "mail" | "mapPin" | "clock";
}

export const siteConfig = {
  name: "Social Upliftt",
  tagline: "Social Media & Digital Marketing Agency",
  description:
    "Social Upliftt helps businesses generate qualified leads, build brand authority, and scale revenue through strategic social media management, Meta Ads, content production, and web design.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://socialupliftt.com",
  email: "entertanmentspot513@gmail.com",
  phone: "+91 7256087576",
  whatsappNumber: "917256087576",
  whatsappMessage:
    "Hello Social Upliftt, I would like to book a free business strategy consultation.",
  location: "India",
  hours: "Mon - Sat | 9 AM - 7 PM",
  instagramUrl: "https://www.instagram.com/social_upliftt/",
};

export const navLinks: NavLink[] = [
  { id: 1, title: "Home", href: "/" },
  { id: 2, title: "About", href: "/about" },
  { id: 3, title: "Services", href: "/services" },
  { id: 4, title: "Pricing", href: "/pricing" },
  { id: 5, title: "Contact", href: "/contact" },
];

export const heroStats = [
  { value: "4+ Years", label: "Industry Experience" },
  { value: "100+", label: "Businesses Scaled" },
  { value: "500+", label: "Campaigns Delivered" },
];

export const industriesServed = [
  "Fitness & Wellness",
  "Fashion & Retail",
  "Hospitality & Restaurants",
  "Real Estate",
  "E-Commerce Brands",
  "Local Businesses",
];

export const caseResults: CaseResult[] = [
  {
    client: "Urban Fitness Studio",
    industry: "Fitness & Wellness",
    metric: "+320% Reach",
    outcome: "3× Monthly Membership Inquiries",
    summary:
      "Restructured Instagram Reels strategy and local Meta Ads lead forms to drive consistent walk-ins and trial bookings.",
  },
  {
    client: "Verve Apparel",
    industry: "Fashion & Retail",
    metric: "4.2× ROAS",
    outcome: "180K+ Organic Campaign Views",
    summary:
      "Paired high-converting product carousels with creator collaborations to scale direct-to-consumer store orders.",
  },
  {
    client: "Spice Route Kitchen",
    industry: "Hospitality & Restaurants",
    metric: "150K+ Views",
    outcome: "2.5× Weekend Table Bookings",
    summary:
      "Produced weekly short-form food reels and geo-targeted local awareness ads to boost repeat dine-in traffic.",
  },
];

export const aboutFeatures = [
  "Social Media Management",
  "Content Strategy",
  "Content Creation",
  "Video Editing",
  "Paid Advertising",
  "Brand Growth",
  "Page Setup",
  "Trending Content",
];

export const services: ServiceItem[] = [
  {
    id: 1,
    title: "Social Media Management",
    description:
      "Complete end-to-end management of Instagram, Facebook, and YouTube business accounts.",
    deliverable: "Daily scheduling, community & profile optimization",
    iconName: "instagram",
  },
  {
    id: 2,
    title: "Content Creation",
    description:
      "Brand-aligned graphics, reels, carousels, and conversion-focused captions.",
    deliverable: "Custom brand templates, carousels & copywriting",
    iconName: "pen",
  },
  {
    id: 3,
    title: "Video Editing",
    description:
      "High-retention editing for Instagram Reels, YouTube Shorts, and promotional ads.",
    deliverable: "Hook-driven cuts, captions & motion graphics",
    iconName: "video",
  },
  {
    id: 4,
    title: "Paid Advertising",
    description:
      "Targeted Meta Ads campaigns engineered to generate qualified leads and sales.",
    deliverable: "Audience targeting, ad creatives & ROI tracking",
    iconName: "megaphone",
  },
  {
    id: 5,
    title: "Website Designing",
    description:
      "Modern, fast, and mobile-responsive business websites built to convert visitors.",
    deliverable: "SEO-ready landing pages & corporate websites",
    iconName: "laptop",
  },
  {
    id: 6,
    title: "Influencer Marketing",
    description:
      "Partner with vetted creators to expand brand trust and reach new customer segments.",
    deliverable: "Creator shortlisting, outreach & campaign management",
    iconName: "users",
  },
  {
    id: 7,
    title: "Growth Strategy",
    description:
      "Data-backed roadmaps to improve organic reach, engagement, and customer acquisition.",
    deliverable: "Content pillars, competitor audits & monthly reports",
    iconName: "trending",
  },
  {
    id: 8,
    title: "Hashtag Research",
    description:
      "Niche-specific hashtag and keyword research to maximize organic discoverability.",
    deliverable: "Targeted keyword clusters & reach optimization",
    iconName: "hash",
  },
  {
    id: 9,
    title: "Brand Promotion",
    description:
      "Integrated launch and awareness campaigns to position your business as a market leader.",
    deliverable: "Launch campaigns & cross-channel visibility",
    iconName: "sparkles",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Business Audit & Strategy",
    description:
      "We audit your brand positioning, competitors, and ideal customer profile to craft a clear growth roadmap.",
    checkpoints: [
      "Profile & content audit",
      "Competitor benchmarking",
      "30-day growth roadmap",
    ],
  },
  {
    step: "02",
    title: "Creative Production",
    description:
      "Our team scripts, designs, and edits scroll-stopping reels, graphics, and high-converting ad creatives.",
    checkpoints: [
      "Hook-first reel scripting",
      "Brand-aligned graphic posts",
      "High-retention video editing",
    ],
  },
  {
    step: "03",
    title: "Execution & Paid Scale",
    description:
      "Consistent publishing, influencer collaborations, and targeted Meta Ads to capture qualified demand.",
    checkpoints: [
      "Scheduled daily publishing",
      "Targeted Meta Ads setup",
      "Influencer & story outreach",
    ],
  },
  {
    step: "04",
    title: "Reporting & Optimization",
    description:
      "Transparent weekly and monthly performance reviews focused on leads, engagement, and measurable ROI.",
    checkpoints: [
      "Weekly reach & lead tracking",
      "A/B creative optimization",
      "Monthly ROI strategy call",
    ],
  },
];

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    id: 1,
    title: "4+ Years Experience",
    description: "Proven track record building profitable brands on social media.",
    iconName: "award",
  },
  {
    id: 2,
    title: "100+ Happy Clients",
    description: "Trusted by growing businesses across multiple industries.",
    iconName: "users",
  },
  {
    id: 3,
    title: "24×7 Support",
    description: "Dedicated account communication and fast turnaround times.",
    iconName: "headset",
  },
  {
    id: 4,
    title: "Performance Driven",
    description: "Every campaign is measured by reach, leads, and conversions.",
    iconName: "trending",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    title: "One Month Trial",
    price: "₹9,999",
    offer: "Limited-Time Offer · Till Dec 2026",
    offerPrice: null,
    popular: false,
    features: [
      "3–4 Reels",
      "15 Stories",
      "Graphic Posts",
      "1 Influencer Collaboration",
      "24×7 Support",
    ],
  },
  {
    id: 2,
    title: "Monthly",
    price: "₹14,999",
    offer: null,
    offerPrice: null,
    popular: false,
    features: [
      "3–4 Reels",
      "15 Stories",
      "Graphic Posts",
      "1 Influencer Collaboration",
      "24×7 Support",
    ],
  },
  {
    id: 3,
    title: "6 Months",
    price: "₹89,999",
    offer: "One-time Payment",
    offerPrice: "₹79,999",
    popular: true,
    features: [
      "18–24 Reels",
      "90 Stories",
      "Graphic Posts",
      "6 Influencer Collaborations",
      "24×7 Support",
    ],
  },
  {
    id: 4,
    title: "1 Year",
    price: "₹1,80,000",
    offer: "One-time Payment",
    offerPrice: "₹1,49,999",
    popular: false,
    features: [
      "36–48 Reels",
      "180 Stories",
      "Graphic Posts",
      "12 Influencer Collaborations",
      "24×7 Support",
    ],
  },
];

export const pricingFaqs = [
  {
    question: "Can I upgrade or switch plans later?",
    answer:
      "Yes, you can start with the One Month Trial and seamlessly upgrade to our 6 Months or 1 Year growth packages at any time.",
  },
  {
    question: "Do you handle both content creation and posting?",
    answer:
      "Yes. Every package includes content ideation, graphic design, reel editing, caption writing, hashtag research, and scheduled posting.",
  },
  {
    question: "Are Meta Ads ad-spends included in the package?",
    answer:
      "Ad management and creative setup are handled by our team; paid ad budget is billed directly on your Meta Ads account for full transparency.",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    company: "Fitness Studio",
    review:
      "Social Upliftt completely transformed our Instagram presence. Engagement and inquiries increased significantly.",
    rating: 5,
  },
  {
    id: 2,
    name: "Priya Verma",
    company: "Fashion Brand",
    review:
      "Professional team with creative ideas. Their content strategy helped us reach thousands of new customers.",
    rating: 5,
  },
  {
    id: 3,
    name: "Amit Singh",
    company: "Restaurant",
    review:
      "Highly recommended! Their reels and social media management helped us grow our local audience.",
    rating: 5,
  },
];

export const contactInfo: ContactInfoItem[] = [
  {
    id: 1,
    title: "Call Us",
    value: "+91 7256087576",
    href: "tel:+917256087576",
    whatsapp: "917256087576",
    iconName: "phone",
  },
  {
    id: 2,
    title: "Email",
    value: "entertanmentspot513@gmail.com",
    href: "mailto:entertanmentspot513@gmail.com",
    iconName: "mail",
  },
  {
    id: 3,
    title: "Location",
    value: "India",
    iconName: "mapPin",
  },
  {
    id: 4,
    title: "Working Hours",
    value: "Mon - Sat | 9 AM - 7 PM",
    iconName: "clock",
  },
];

export const footerLinks = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    "Social Media Management",
    "Content Creation",
    "Video Editing",
    "Paid Advertising",
  ],
  socials: [
    { name: "Instagram", url: "https://www.instagram.com/social_upliftt/" },
    { name: "WhatsApp", url: "https://wa.me/917256087576" },
  ],
};
