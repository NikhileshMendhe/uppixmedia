import heroVisual from '../assets/hero-visual.jpg'
import aboutStudio from '../assets/about-studio.jpg'
import workSocial from '../assets/work-social.jpg'
import workVideo from '../assets/work-video.jpg'
import workBranding from '../assets/work-branding.jpg'
import workEvent from '../assets/work-event.jpg'
import workAds from '../assets/work-ads.jpg'
import workInstagram from '../assets/work-instagram.jpg'

/**
 * =============================================================================
 * UPPIXMEDIA — CENTRALIZED SITE CONFIGURATION
 * Update contact details, social URLs, portfolio projects, and client feedback
 * below. No code changes required anywhere else in the application.
 * =============================================================================
 */
export const SITE_CONFIG = {
  brandName: 'UppixMedia',
  positioning: "We Don't Just Market Brands. We Make Them Impossible to Ignore.",
  tagline: 'Creative Thinking. Strategic Marketing. Digital Growth.',
  location: 'Gadge Nagar, near Deshmukh Market, Amravati, 444604',
  locationShort: 'Amravati, Maharashtra, India',

  // Real contact details from UppixMedia brand card:
  phoneDisplay: '+91 7385616376',
  phoneHref: 'tel:+917385616376',
  emailDisplay: 'uppixservices@gmail.com',
  emailHref: 'mailto:uppixservices@gmail.com',
  whatsappNumber: '917385616376',
  instagramUrl: 'https://www.instagram.com/uppixmedia?knvt=ZDNlZDc0MzIxNw==',
  instagramLabel: '@uppixmedia',
  facebookUrl: '',
  facebookLabel: '[ADD FACEBOOK URL]',

  agencyProfilePdf: {
    url: '/UppixMedia-Agency-Profile.pdf',
    fileName: 'UppixMedia-Agency-Profile.pdf',
    title: 'UppixMedia Agency Profile',
    meta: '4-Page PDF · 377 KB',
    description:
      'Download or preview our client-ready agency deck covering our capabilities, 360° services, brand experience, growth approach, and commitment.',
  },

  media: {
    heroVisual,
    aboutStudio,
  },
}

export function getWhatsAppUrl(message: string): string | null {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/\D/g, '')
  if (!cleanNumber) return null
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export const CAPABILITIES_MARQUEE = [
  'BRANDING',
  'SOCIAL MEDIA',
  'META ADS',
  'VIDEO EDITING',
  'CONTENT STRATEGY',
  'DIGITAL GROWTH',
]

export interface ServiceItem {
  number: string
  title: string
  description: string
  includes: string[]
  icon: 'share' | 'target' | 'film' | 'layers' | 'compass' | 'sparkles'
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Social Media Management',
    description:
      'Build a consistent, professional, and engaging social media presence for your business.',
    includes: [
      'Instagram & Facebook management',
      'Content planning',
      'Post and carousel designs',
      'Daily/regular stories',
      'Profile optimization',
      'Content calendar',
    ],
    icon: 'share',
  },
  {
    number: '02',
    title: 'Meta Ads & Paid Marketing',
    description:
      'Reach the right audience and generate meaningful business opportunities.',
    includes: [
      'Facebook & Instagram ads (Meta Ads)',
      'Google Ads management',
      'Lead generation & conversion campaigns',
      'Audience research & retargeting',
      'Pixel & Conversion API setup',
      'A/B testing, ROAS & CPA reporting',
    ],
    icon: 'target',
  },
  {
    number: '03',
    title: 'Video Editing & Reels',
    description:
      'Turn ideas into engaging videos that capture attention and build your brand.',
    includes: [
      'Cinematic Instagram Reels',
      'Promotional & corporate videos',
      'Product photography & videography',
      'Podcast production & editing',
      'YouTube content production',
    ],
    icon: 'film',
  },
  {
    number: '04',
    title: 'Graphic Design & Creative Content',
    description:
      'Create a strong visual identity that makes your business recognizable.',
    includes: [
      'Social media creatives',
      'Promotional posters',
      'Carousel designs',
      'Campaign creatives',
      'Marketing banners',
    ],
    icon: 'layers',
  },
  {
    number: '05',
    title: 'Content Strategy & Planning',
    description:
      'Every post should have a purpose. We create content with a clear strategy.',
    includes: [
      'Monthly content strategy',
      'Content calendars',
      'Creative concepts',
      'Brand communication',
      'Campaign planning',
    ],
    icon: 'compass',
  },
  {
    number: '06',
    title: 'Brand Building & Digital Presence',
    description:
      'Build a recognizable brand that earns attention, trust, and customer confidence.',
    includes: [
      'Brand positioning & identity development',
      'Digital brand identity & social optimization',
      'Posters, banners & outdoor ad creatives',
      'Brochure design & business cards',
      'Promotional marketing & print materials',
    ],
    icon: 'sparkles',
  },
]

export const AGENCY_TRACK_RECORD = [
  {
    value: '₹50 LAKH+',
    label: 'Marketing budgets managed',
    sublabel: 'Cumulative; ₹5 million+',
  },
  {
    value: '₹10–15 LAKH+',
    label: 'Meta advertising spend executed',
    sublabel: '₹1–1.5 million+',
  },
  {
    value: 'MULTIPLE',
    label: 'Brands',
    sublabel: 'Across different industries',
  },
  {
    value: 'INDIA +',
    label: 'International',
    sublabel: 'Client exposure & collaboration',
  },
]

export const AGENCY_TRACK_RECORD_NOTE =
  'Budget and ad spend figures are money invested in marketing. They are not client revenue or profit.'

export const PRINTING_AND_BRANDING_ITEMS = [
  'Brand Identity Development',
  'Posters & Banners',
  'Brochure Design & Printing',
  'Business Cards',
  'Outdoor Advertising Creatives',
  'Promotional Marketing Materials',
]

export const CLIENT_EXPERIENCE_BRANDS = [
  {
    name: 'NYN Events',
    sector: 'Event Management & Luxury Celebrations',
  },
  {
    name: 'Jawed Habib Academy',
    sector: 'Beauty, Hair & Professional Education',
  },
  {
    name: 'Career With Abhishek',
    sector: 'Education & Personal Branding',
  },
  {
    name: 'Dhurandar Sir Career Point Academy',
    sector: 'Education & Coaching',
  },
  {
    name: 'Drone Bajar Marketplace',
    sector: 'Marketplace & Agricultural Technology',
  },
  {
    name: 'GTA Solar Solutions',
    sector: 'Solar Energy & Business Marketing',
  },
]

export const COMMITMENT_STATEMENT = {
  heading: 'Our Commitment',
  paragraphOne:
    'Every business needs a customized growth strategy. We combine market research, compelling creative, intelligent advertising, and continuous optimization to help you reach your next stage of growth.',
  paragraphTwo:
    'We begin by listening: what you sell, who you want to reach, and what success means to you. The plan is built from those answers.',
}

export const DIFFERENTIATORS = [
  {
    index: '01',
    title: 'Strategy Before Creativity',
    detail:
      'Every visual, reel, and campaign begins with a defined objective, audience insight, and clear brand direction.',
  },
  {
    index: '02',
    title: 'Creative Content That Connects',
    detail:
      'We design scroll-stopping visuals and narratives built around how real customers think, watch, and decide.',
  },
  {
    index: '03',
    title: 'Performance-Focused Campaigns',
    detail:
      'Structured Meta ad campaigns engineered to reach the right people and turn interest into genuine inquiries.',
  },
  {
    index: '04',
    title: 'Consistent Brand Communication',
    detail:
      'A unified voice, visual grid, and posting rhythm so your business looks established on every platform.',
  },
  {
    index: '05',
    title: 'One Team. Multiple Digital Solutions.',
    detail:
      'Strategy, design, reels editing, social management, and paid advertising aligned seamlessly under one roof.',
  },
  {
    index: '06',
    title: 'Transparent Communication',
    detail:
      'Clear scopes, honest deliverables, monthly reporting, and straightforward collaboration at every step.',
  },
]

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'DISCOVER',
    description: 'We understand your business, audience, goals, and competitors.',
    tag: 'Research & Audit',
  },
  {
    number: '02',
    title: 'STRATEGIZE',
    description: 'We create a customized digital marketing strategy for your brand.',
    tag: 'Roadmap & Concept',
  },
  {
    number: '03',
    title: 'CREATE & EXECUTE',
    description: 'We develop content, manage social media, and launch campaigns.',
    tag: 'Production & Launch',
  },
  {
    number: '04',
    title: 'OPTIMIZE & GROW',
    description: 'We analyze performance, improve campaigns, and focus on continuous growth.',
    tag: 'Review & Refine',
  },
]

export interface PortfolioProject {
  id: string
  index: string
  title: string
  category: string
  filterKey: string
  summary: string
  image: string
  imageAlt: string
  layout: 'wide' | 'standard'
  deliverables: string[]
  statusLabel: string
}

/**
 * Sample concept showcase entries.
 * Replace image imports and text below with genuine UppixMedia client projects
 * when ready. No fabricated client names, metrics, or outcomes are used.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'social-campaign',
    index: '01',
    title: 'Editorial Social Feed Direction',
    category: 'Social Media Campaigns',
    filterKey: 'Social Media',
    summary:
      'A cohesive grid, carousel system, and story rhythm designed to elevate brand perception across Instagram and Facebook. Placeholder showcase — replace with client work.',
    image: workSocial,
    imageAlt: 'Minimalist architectural smartphone mockups on matte plinths representing social media campaign design',
    layout: 'wide',
    deliverables: ['Feed Grid Direction', 'Carousel Templates', 'Story Systems'],
    statusLabel: 'Sample Concept',
  },
  {
    id: 'promotional-video',
    index: '02',
    title: 'Vertical Reels & Motion Ads',
    category: 'Promotional Videos',
    filterKey: 'Video & Reels',
    summary:
      'Short-form storytelling, sharp pacing, and high-retention editing tailored for modern Reels and paid video placements. Placeholder showcase — replace with client work.',
    image: workVideo,
    imageAlt: 'Dark minimalist cinema studio with vertical camera rig and magenta-violet accent light',
    layout: 'standard',
    deliverables: ['Instagram Reels', 'Product Spot', 'Ad Cutdowns'],
    statusLabel: 'Sample Concept',
  },
  {
    id: 'brand-creatives',
    index: '03',
    title: 'Visual Identity & Print Collateral',
    category: 'Brand Creatives',
    filterKey: 'Branding',
    summary:
      'Distinctive typography, layout standards, and tactile digital-to-print brand assets built for instant recall. Placeholder showcase — replace with client work.',
    image: workBranding,
    imageAlt: 'Minimalist black hardcover brand book and violet-magenta stationery on pale concrete',
    layout: 'standard',
    deliverables: ['Visual Direction', 'Brand Book Concept', 'Campaign Assets'],
    statusLabel: 'Sample Concept',
  },
  {
    id: 'event-marketing',
    index: '04',
    title: 'Launch & Event Activation Suite',
    category: 'Event Marketing',
    filterKey: 'Campaigns',
    summary:
      'Teaser sequences, digital invitations, countdown graphics, and post-event highlight edits for business launches and events. Placeholder showcase — replace with client work.',
    image: workEvent,
    imageAlt: 'Modern monochrome architectural gallery activation space with vertical magenta-violet LED lighting',
    layout: 'wide',
    deliverables: ['Event Teasers', 'Promo Posters', 'Highlight Reels'],
    statusLabel: 'Sample Concept',
  },
  {
    id: 'advertising-campaigns',
    index: '05',
    title: 'Performance Ad Creative Systems',
    category: 'Advertising Campaigns',
    filterKey: 'Campaigns',
    summary:
      'Purpose-built static and motion Meta ad creatives engineered for thumb-stopping clarity and strong inquiry intent. Placeholder showcase — replace with client work.',
    image: workAds,
    imageAlt: 'Abstract frosted glass blocks, black monoliths, and angled magenta-violet acrylic plane',
    layout: 'standard',
    deliverables: ['Static Ad Variations', 'Offer Creatives', 'Retargeting Visuals'],
    statusLabel: 'Sample Concept',
  },
  {
    id: 'instagram-content',
    index: '06',
    title: 'Curated Product Storytelling',
    category: 'Instagram Content',
    filterKey: 'Social Media',
    summary:
      'Art-directed visual compositions that position everyday products with editorial refinement and clear buyer confidence. Placeholder showcase — replace with client work.',
    image: workInstagram,
    imageAlt: 'Matte black artisanal bottle on travertine stone cubes with violet-magenta accent sphere',
    layout: 'standard',
    deliverables: ['Product Aesthetics', 'Launch Series', 'Caption Direction'],
    statusLabel: 'Sample Concept',
  },
]

export const PORTFOLIO_FILTERS = ['All', 'Social Media', 'Video & Reels', 'Branding', 'Campaigns']

export const PRICING_PLAN = {
  name: 'UppixMedia Digital Growth Plan',
  priceLabel: 'Starting From',
  price: '₹20,000',
  period: '/ MONTH ONWARDS',
  note: 'Plans start from ₹20,000/month onwards and are tailored to your brand’s deliverables and growth goals.',
  description:
    'Your complete digital marketing solution starting from ₹20,000/month onwards to build a powerful online presence and grow your business.',
  features: [
    'Social media account management',
    'Monthly content strategy',
    'Social media post designs',
    'Instagram stories',
    'Reels and video editing',
    'Facebook & Instagram page management',
    'Meta Ads campaign setup and management',
    'Audience research and targeting',
    'Ad performance monitoring',
    'Content calendar and planning',
    'Brand communication',
    'Monthly performance reporting',
  ],
  disclaimer:
    'Advertising budget paid to Meta platforms, professional shoots, influencer fees, and third-party costs are separate unless explicitly agreed in the proposal. Deliverable quantities and posting frequency will be finalized based on the brand’s requirements.',
}

export interface TestimonialSlot {
  slotNumber: string
  label: string
  quote: string
  author: string
  role: string
}

/**
 * Placeholder slots only. Do not publish fake reviews, names, or photos.
 * Replace each object with verified client feedback as it becomes available.
 */
export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    slotNumber: '01',
    label: 'Verified Client Feedback — Slot 01',
    quote:
      'This space is reserved for genuine feedback from an UppixMedia partner brand. We never publish fabricated reviews or borrowed results.',
    author: '[CLIENT NAME]',
    role: '[BUSINESS / FOUNDER — REPLACE IN SITEDATA.TS]',
  },
  {
    slotNumber: '02',
    label: 'Verified Client Feedback — Slot 02',
    quote:
      'Reserved for a real client testimonial highlighting social media management, creative production, and collaborative communication with our team.',
    author: '[CLIENT NAME]',
    role: '[BUSINESS / FOUNDER — REPLACE IN SITEDATA.TS]',
  },
  {
    slotNumber: '03',
    label: 'Verified Client Feedback — Slot 03',
    quote:
      'Reserved for verified partner feedback following Meta Ads campaign execution and brand growth initiatives. Ready to update once approved.',
    author: '[CLIENT NAME]',
    role: '[BUSINESS / FOUNDER — REPLACE IN SITEDATA.TS]',
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const FAQS: FaqItem[] = [
  {
    question: 'What services does UppixMedia provide?',
    answer:
      'UppixMedia offers end-to-end digital marketing and creative solutions including Social Media Management, Meta Ads & Paid Marketing, Video Editing & Reels, Graphic Design & Creative Content, Content Strategy & Planning, and Brand Building & Digital Presence.',
  },
  {
    question: 'What is included in plans starting from ₹20,000/month?',
    answer:
      'Our UppixMedia Digital Growth Plan starts from ₹20,000/month onwards and covers social media account management (Instagram & Facebook), monthly content strategy, post designs, Instagram stories, reels and video editing, Meta Ads setup and management, audience research, ad performance monitoring, content calendar planning, brand communication, and monthly performance reporting. Exact deliverable quantities, posting frequency, and final pricing scale based on your brand’s requirements.',
  },
  {
    question: 'Do you manage Instagram and Facebook accounts?',
    answer:
      'Yes. We handle planning, creative design, caption communication, scheduling, profile optimization, and ongoing page management for both Instagram and Facebook so your brand maintains a polished and consistent presence.',
  },
  {
    question: 'Do you create reels, stories, and promotional videos?',
    answer:
      'Yes. Our plan covers Instagram Reels, stories, promotional edits, business advertisements, product videos, and short-form video editing designed to capture attention and communicate your offer clearly. On-location professional shoots, if required, are quoted separately unless agreed otherwise.',
  },
  {
    question: 'Is the Meta Ads budget included in the monthly package?',
    answer:
      'No. Our monthly plans (starting from ₹20,000/month onwards) cover our strategy, creative direction, campaign setup, audience targeting, and ongoing ad management. The advertising spend paid directly to Meta platforms (Facebook & Instagram), along with professional shoots, influencer fees, and third-party costs, is separate unless explicitly agreed in the proposal.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Simply click “Let’s Talk” or submit the inquiry form with your business details and goals. We will schedule a short discovery conversation to understand your brand, finalize deliverable quantities and timelines, and outline your tailored digital growth roadmap before kick-off.',
  },
  {
    question: 'Do you work with businesses outside Amravati?',
    answer:
      'Yes. While UppixMedia is based in Amravati, Maharashtra, India, our entire strategy, content, design, video editing, and Meta Ads workflow runs smoothly online—allowing us to collaborate seamlessly with ambitious businesses across Maharashtra and India.',
  },
]
