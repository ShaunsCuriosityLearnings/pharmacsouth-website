export interface ExhibitorRecord {
  id: string;
  name: string;
  slug: string;
  sector: string;
  stall?: string;
}

export interface SponsorshipTier {
  id: string;
  name: string;
  priceInr: number;
  priceDisplay: string;
  gstNote: string;
  stallSize: string;
  promotionalLogos: boolean;
  directoryAd: string;
  onsiteBranding: boolean;
  websiteRecognition: string;
  emailPromotions: string;
  marketingVisibility: string;
}

export interface AddonSponsorship {
  id: string;
  title: string;
  priceInr: number;
  priceDisplay: string;
  deliverables: string[];
  bestFor: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogFaqItem {
  q: string;
  a: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  seoTitle?: string;
  metaDescription?: string;
  date: string;
  author: string;
  readTime?: string;
  category: 'Industry Insights' | 'Schedule M & Compliance' | 'Media Coverage';
  tags: string[];
  summary: string;
  image?: string;
  imageCaption?: string;
  pullQuote?: string;
  keyTakeaways?: string[];
  sections?: BlogSection[];
  faq?: BlogFaqItem[];
  ctaType?: 'exhibitor' | 'visitor';
  content: string[];
  pdfAttachment?: string;
}

export const EVENT_DETAILS = {
  brandName: 'Pharmac South',
  editionLabel: '09 – 10 July 2027',
  tagline: "South India's Premier Pharmaceutical, Nutraceutical & Contract Manufacturing Exhibition & Conference",
  dates: '09 – 10 July 2027',
  startDateISO: '2027-07-09T10:00:00+05:30',
  timings: '10:00 AM – 6:00 PM IST',
  venue: 'Hall 3, Chennai Trade Centre (CTC Complex)',
  venueAddress: 'Nandambakkam, Chennai – 600089, Tamil Nadu, India',
  venueMapUrl: 'https://maps.app.goo.gl/LRiWRYNTHyNTAjRa9',
  organizer: 'Orbit Exhibitions Pvt. Ltd.',
  organizerWebsite: 'https://orbitexhibitions.com/',
  organizerAddress: '103, Navyug Industrial Estate, T. J. Road, Sewri (W), Mumbai – 400 015',
  associationPartner: "Indian Drug Manufacturers' Association — IDMA (TNPKSB)",
  founderName: 'Mr. Rupen Vikamsey',
  founderTitle: 'Managing Director, Orbit Exhibitions Pvt. Ltd.',
  email: 'info@orbitexhibitions.com',
  social: {
    linkedin: 'https://www.linkedin.com/company/orbit-exhibitions/',
    youtube: 'https://www.youtube.com/@orbitexhibitions7463',
  },
  pdfs: {
    brochure: '/assets/pdfs/pharmac-south-brochure.pdf',
    postShowReport2026: '/assets/pdfs/post-show-report-2026.pdf',
    mediaCoverage2024: '/assets/pdfs/media-coverage-2024.pdf',
    mediaCoverage2023: '/assets/pdfs/media-coverage-2023.pdf',
    hinduAd2025: '/assets/pdfs/hindu-ad-2025.pdf',
  },
};

/**
 * Centralized record of date/copy discrepancies observed during the audit of pharmacsouth.com.
 * Primary hero & visitor registration use 09–10 July 2027; subpages on the legacy WordPress
 * site contained conflicting 2025 and June 2026 dates. Flagged here for organizer confirmation.
 */
export const DATA_DISCREPANCY_NOTES = [
  'Homepage hero, countdown, and Visitor Registration state 09–10 July 2027 (standardized across this site).',
  'Legacy WordPress Exhibitor page and 2026 Brochure PDF reference 4th & 5th June 2026 (11th Edition).',
  'Legacy WordPress Sponsorships page still referenced July 4–5, 2025 (10th Anniversary Edition).',
  'Speaker names and team profiles on the legacy WordPress site contained unreplaced template placeholders and have been omitted rather than fabricated.',
];

export const KEY_METRICS = [
  { value: '150+', label: 'Exhibitors', detail: 'Pharma, Nutra, Machinery & CDMO' },
  { value: '4,000+', label: 'Visitors', detail: 'Decision-Makers, R&D & Procurement' },
  { value: '5,000 sqm', label: 'AC Hall', detail: 'Hall 3, Chennai Trade Centre' },
  { value: 'Exclusive Conference', label: 'by IDMA (TNPKSB)', detail: 'Conference of Knowledge & Innovation' },
];

export const STALL_RATES = {
  shellPerSqm: 11500,
  barePerSqm: 11000,
  gstRate: 0.18,
  sizes: [9, 12, 18, 24, 36],
  builtUpInclusions: [
    'A standard octanorm shell scheme with rear & side walls',
    'Stand no. and company name on fascia',
    'Wall-to-wall carpeting inside stall',
    '1 Power point (5 amps)',
    '1 standard table & 2 standard chairs',
    '3 Spot lights',
    '1 Waste bin',
  ],
};

export const EXHIBITOR_PROFILE_CATEGORIES = [
  {
    title: 'Pharmaceutical Products & Services',
    items: [
      'Pharmaceutical Bulk Drugs, Veterinary Drugs, Additives & Intermediates',
      'Pharmaceutical Formulations & Active Pharmaceutical Ingredients (APIs)',
      'Ayurvedic & Herbal Products',
      'Nutraceutical Products & Dietary Supplements',
      'Biologics & Biotech Products',
      'Contract Manufacturers (CDMOs)',
      'Contract Research Organizations (CROs)',
      'Software for Pharmaceutical Industry & Management',
    ],
  },
  {
    title: 'Pharmaceutical Machinery & Support',
    items: [
      'Pharmaceutical Machinery, Printing & Packaging',
      'Pharmaceutical Engineering, Refrigeration & Clean Room Technology',
      'Analytical Laboratory Supplies (Instruments, Glassware, Lab Reagents & Chemicals)',
      'Pharmaceutical Packaging Solutions',
      'Bio-Pharmaceuticals & Bio Lab Instruments & Equipment',
      'Pharma Ancillary, Utility Services & Maintenance (Water & HVAC Systems)',
    ],
  },
  {
    title: 'Business, Regulatory & Legal Services',
    items: [
      'Banks & Financial Institutions Focusing on Pharma Industry',
      'Patent & Trademark Lawyers',
      'Pharma Compliance Specialists',
      'Corporate Legal Advisors',
      'Licensing & Certification Agencies',
      'Regulatory Affairs Consultants',
      'Customs & Trade Facilitation Experts',
      'Trade Promotion Bodies, Technical Publications & Trade Associations',
    ],
  },
];

export const VISITOR_PROFILE_GROUPS = [
  {
    title: 'Industry Leadership & Policy',
    roles: [
      'Decision-makers and senior professionals from pharmaceutical companies',
      'Top management, Managing Directors & CEOs',
      'Promoters of start-ups and MSME pharma enterprises',
      'Regulators, researchers, and policy-makers',
      'Industry associations and key board members',
    ],
  },
  {
    title: 'Operations, R&D & Commercial',
    roles: [
      'Marketing, purchase, and export professionals across India',
      'Pharma distributors, wholesalers, and traders',
      'Research & Development (R&D) managers',
      'Quality Control (QC) & Quality Assurance (QA) managers',
      'Financial institutions & banks focusing on pharma',
    ],
  },
];

export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    id: 'gold',
    name: 'Gold Sponsorship',
    priceInr: 1500000,
    priceDisplay: 'INR 15,00,000',
    gstNote: '+ 18% GST Extra',
    stallSize: '18 sqm (shell or bare space)',
    promotionalLogos: true,
    directoryAd: 'Front inside cover (left side)',
    onsiteBranding: true,
    websiteRecognition: 'Listed as Gold Sponsor',
    emailPromotions: 'Featured in 2 email campaigns',
    marketingVisibility: '80%',
  },
  {
    id: 'silver',
    name: 'Silver Sponsorship',
    priceInr: 1000000,
    priceDisplay: 'INR 10,00,000',
    gstNote: '+ 18% GST Extra',
    stallSize: '9 sqm (standard booth)',
    promotionalLogos: true,
    directoryAd: 'Full-page inside',
    onsiteBranding: true,
    websiteRecognition: 'Listed as Silver Sponsor',
    emailPromotions: 'Not included',
    marketingVisibility: '60%',
  },
];

export const ADDON_SPONSORSHIPS: AddonSponsorship[] = [
  {
    id: 'speaker-sponsor',
    title: 'Speaker Sponsored Sponsorship',
    priceInr: 500000,
    priceDisplay: '₹5,00,000',
    deliverables: [
      'Logo displayed on conference hall screens',
      'Featured on marketing materials and conference agenda',
      'Branding inside the conference room',
    ],
    bestFor: 'Companies seeking direct VIP exposure',
  },
  {
    id: 'visitor-lanyard',
    title: 'Visitor Lanyard',
    priceInr: 500000,
    priceDisplay: '₹5,00,000',
    deliverables: [
      'Logo placement on 5,000+ lanyards distributed to visitors',
      'Continuous visibility across all attendees',
    ],
    bestFor: 'Long-lasting attendee brand recall',
  },
  {
    id: 'gate-sponsorship',
    title: 'Gate Sponsorship (Entrance & Exit)',
    priceInr: 500000,
    priceDisplay: '₹5,00,000',
    deliverables: [
      'Logo branding on main entrance and exit gates',
      'First and last impression for every visitor',
    ],
    bestFor: 'High-impact arrival & departure visibility',
  },
  {
    id: 'registration-counter',
    title: 'Visitor Registration Counter',
    priceInr: 300000,
    priceDisplay: '₹3,00,000',
    deliverables: [
      'Branding on all registration panels alongside Pharmac South logo',
      'Exclusive visibility at high-traffic registration desks',
    ],
    bestFor: 'High-traffic visitor touchpoint',
  },
  {
    id: 'badge-partner',
    title: 'Badge Partner Sponsorship',
    priceInr: 250000,
    priceDisplay: '₹2,50,000',
    deliverables: [
      'Logo displayed on 10,000 visitor badges',
      'Prominent branding carried by every delegate',
    ],
    bestFor: 'High-frequency delegate engagement',
  },
  {
    id: 'carry-bags',
    title: 'Visitor Carry Bags',
    priceInr: 200000,
    priceDisplay: '₹2,00,000',
    deliverables: [
      'Logo placement on 5,000 carry bags',
      'Pamphlets / brochure distributed to all visitors',
    ],
    bestFor: 'Mass exhibition-floor visibility',
  },
  {
    id: 'pathway-branding',
    title: 'Pathway Branding',
    priceInr: 45000,
    priceDisplay: '₹45,000 / board',
    deliverables: [
      'Flexible placement along exhibition walkways',
      'Sponsor provides artwork',
    ],
    bestFor: 'Targeted directional visibility',
  },
  {
    id: 'standee-sponsorship',
    title: 'Standee Sponsorship',
    priceInr: 25000,
    priceDisplay: '₹25,000 / standee',
    deliverables: [
      'Flexible standee placement inside venue',
      'Sponsor provides standees',
    ],
    bestFor: 'Focused, cost-effective visibility',
  },
];

export const IDMA_MILESTONES = [
  {
    year: '1961',
    title: 'IDMA Founded',
    description: "Indian Drug Manufacturers' Association (IDMA) was formed to champion indigenous pharmaceutical manufacturing.",
  },
  {
    year: '2011',
    title: '50 Years of Service',
    description: 'Completed 50 years of providing affordable, quality medicines to India and global healthcare markets.',
  },
  {
    year: '2019+',
    title: 'National & State Presence',
    description: 'Membership of ~750 wholly-Indian large, medium, and small companies with State Boards across Gujarat, Himachal Pradesh & Uttaranchal, Haryana, Tamil Nadu, and West Bengal.',
  },
];

export const INDIAN_PHARMA_ACCOMPLISHMENTS = [
  { label: 'Industry Turnover', value: 'US$ 21B+', detail: 'Grown from Rs. 10 crore (US$ 2M) in 1948 to ~Rs. 1,00,000 crore (>15% growth).' },
  { label: 'Domestic Market Share', value: '75% – 85%', detail: '~75% share in formulations and ~85% in bulk drugs domestically.' },
  { label: 'Export Contribution', value: '~65%', detail: "Accounts for ~65% of India's total drugs and pharmaceutical exports." },
  { label: 'Global Volume Rank', value: '3rd Globally', detail: 'Contributes 10% of global pharmaceutical output by volume (14th in value at 1.5%).' },
  { label: 'US FDA Approved Sites', value: '170+', detail: 'Alongside 150+ EDQM-approved sites and UK-MCA, Australia, South Africa & WHO-GMP certifications.' },
  { label: 'International MoUs', value: 'CPIA & KPMA', detail: 'Strategic partnerships with China & Korea Pharmaceutical Industry Associations.' },
];

export const PAST_EDITIONS = [
  { year: '2014', dates: '18th & 19th July, 2014', note: 'Inaugural Edition', image: '/assets/images/6-1.webp' },
  { year: '2015', dates: '3rd & 5th July, 2015', note: '2nd Edition', image: '/assets/images/7-1.webp' },
  { year: '2017', dates: '6th & 7th July, 2017', note: '3rd Edition', image: '/assets/images/pavilion-02.jpg' },
  { year: '2018', dates: '06th & 07th July, 2018', note: '4th Edition', image: '/assets/images/5-1.webp' },
  { year: '2019', dates: '28th & 29th June, 2019', note: '5th Edition', image: '/assets/images/pavilion-03.jpg' },
  { year: '2020', dates: '12th & 13th June, 2020', note: '6th Edition', image: '/assets/images/pavilion-04.jpg' },
  { year: '2022', dates: '08th & 09th July, 2022', note: '7th Edition', image: '/assets/images/editions/2022/01.jpg' },
  { year: '2023', dates: '14th & 15th July, 2023', note: '8th Edition • 170+ Exhibitors', image: '/assets/images/editions/2023/03.jpg' },
  { year: '2024', dates: '24th & 25th May, 2024', note: '9th Edition • 147 Exhibitors', image: '/assets/images/editions/2024/01.jpg' },
  { year: '2025', dates: '04th & 05th July, 2025', note: '10th Anniversary Edition', image: '/assets/images/editions/2025/01.jpg' },
  { year: '2026', dates: '04th & 05th June, 2026', note: '11th Edition • Post-Show Report Available', image: '/assets/images/10-1.webp' },
];

export const VERIFIED_TESTIMONIALS = [
  {
    company: 'Herbo Nutra',
    quote: "We have been in a long standing partnership with Pharmac South since years and all I'd have to say is the exposure has been great.",
  },
  {
    company: 'Allyone',
    quote: "We have been coming to Pharmac South for years and the experience has always been fullfiling. Hope to see it grow more over the years!",
  },
  {
    company: 'Rehoboth',
    quote: "It's always a great exposure at Pharmac South. Good for meeting new potential clients and networking.",
  },
  {
    company: 'Sathwin',
    quote: "Pharmac South is the best platform for people who want growth in their career. Participating in exhibitions like these makes the company grow, because you get to see your competition and make your network larger.",
  },
  {
    company: 'Ipsons',
    quote: "We have been coming to Pharmac South for years now and the exhibition has always met our expectation. We are already looking forward to the next year.",
  },
  {
    company: 'Labtop',
    quote: "My father has been participating in Pharmac South for years and I'm the second generation participating. The event has been Interesting, we met and intaracted with a lot of potential clients and hope to see this exhibition grow further down the lane.",
  },
];

export const MEDIA_COVERAGE_DATA = {
  2025: {
    summary: 'Full-page print advertisement in The Hindu (Coimbatore South, May 27, 2025, Page 5) alongside 10 featured editorial articles in PharmaBiz covering CDSCO iCOeR, IPA/IDMA/BDMA/Pharmexcil participation, Tamil Nadu MSME support, 150+ exhibitors, and 8,000+ visitors.',
    pdf: '/assets/pdfs/hindu-ad-2025.pdf',
    highlights: [
      'CDSCO launches iCOeR platform to facilitate coordination among stakeholders for regulatory framework of new drugs',
      'IPA, IDMA, BDMA, Pharmexcil participate in Pharmac South Expo in Chennai',
      'Tamil Nadu govt extends support to promote MSME pharma sector',
      'Industry leaders emphasize automation, digitalization, biotech, and R&D growth',
    ],
  },
  2024: {
    summary: 'Extensive coverage across 8 print publications, 14 live TV channels, and 10 online publications.',
    pdf: '/assets/pdfs/media-coverage-2024.pdf',
    prValue: '₹38,71,960',
    printPublications: [
      { name: 'The Times of India', date: '25.05.2024', sqCm: 112, prValue: '₹15,20,960' },
      { name: 'The New Indian Express', date: '28.05.2024', sqCm: 90, prValue: '₹2,02,500' },
      { name: 'Dinamalar', date: '25.05.2024', sqCm: 300, prValue: '₹11,25,000' },
      { name: 'Dinamani', date: '25.05.2024', sqCm: 120, prValue: '₹3,06,000' },
      { name: 'Malai Malar', date: '25.05.2024', sqCm: 75, prValue: '₹1,31,250' },
      { name: 'Rajasthan Patrika', date: '26.05.2024', sqCm: 95, prValue: '₹1,66,250' },
      { name: 'Andhra Jyothi', date: '25.05.2024', sqCm: 45, prValue: '₹45,000' },
      { name: 'Trinity Mirror', date: '27.05.2024', sqCm: 375, prValue: '₹3,75,000' },
    ],
    tvChannels: [
      'M Nadu TV', 'News Tamil 24x7', 'Sathyam News', 'Raj TV', 'Jaya TV',
      'Puthiya Thalaimurai TV', 'Polimer News', 'Velicham TV', 'News 18 Tamil Nadu',
      'DD Podhigai', 'Moon TV', 'Kalainjar TV', 'Malai Murasu TV', 'Janam News',
    ],
  },
  2023: {
    summary: '13 print entries across major dailies, plus 22 online media coverages including The Times of India, Dinamalar, and Pharma Biz India.',
    pdf: '/assets/pdfs/media-coverage-2023.pdf',

  },
};

export interface FaqItem {
  q: string;
  a: string;
  category: 'General' | 'Exhibitors' | 'Visitors' | 'Venue & Timings';
}

export const FAQS: FaqItem[] = [
  {
    q: 'Is there on-site parking available at Chennai Trade Centre?',
    a: 'Yes, ample parking space is available at the Chennai Trade Centre for visitors. Charges may apply based on the duration of your stay.',
    category: 'Venue & Timings',
  },
  {
    q: 'Are food and beverage options available at the venue?',
    a: 'Yes, the Chennai Trade Centre has food courts and vendors offering a variety of dining options during the event.',
    category: 'Venue & Timings',
  },
  {
    q: 'Can I bring my child to the expo?',
    a: 'No, Pharmac South is strictly a B2B exhibition for industry professionals, and children are not permitted inside the exhibition halls.',
    category: 'Visitors',
  },
  {
    q: 'What should I carry to the expo?',
    a: 'Bring your entry pass, a government-issued photo ID, and business cards for networking. Comfortable footwear is recommended.',
    category: 'Visitors',
  },
  {
    q: 'What stall options are available at Pharmac South 2027?',
    a: 'Shell Space (minimum 9 sqm) includes a standard octanorm shell scheme with rear and side walls, fascia, carpeting, 1 power point (5 amps), 1 table, 2 chairs, 3 spotlights, and 1 waste bin. Bare Space (minimum 18 sqm) provides open floor space for custom stand construction. Submit an exhibitor enquiry for floor plan and tariff details.',
    category: 'Exhibitors',
  },
  {
    q: 'What are the exhibition dates, timings, and venue?',
    a: 'Pharmac South 2027 takes place on 09 – 10 July 2027 from 10:00 AM to 6:00 PM IST at Hall 3, Chennai Trade Centre, Nandambakkam, Chennai – 600089.',
    category: 'General',
  },
];

export const VISITOR_PAGE_FAQS: FaqItem[] = [
  {
    q: 'How do I register for a complimentary B2B visitor pass?',
    a: 'Pre-register online using the Visitor Pass form on this page or via the Visitor Pass modal. Once submitted, Orbit Exhibitions confirms your registration for trade entry on 09 – 10 July 2027.',
    category: 'Visitors',
  },
  {
    q: 'Who can attend Pharmac South 2027?',
    a: 'Pharmac South is strictly a B2B trade exhibition for pharmaceutical, nutraceutical, CDMO, cleanroom, analytical lab, and allied healthcare professionals aged 18 and above.',
    category: 'Visitors',
  },
  ...FAQS.filter((item) => item.category !== 'Exhibitors'),
];

export const VERIFIED_EXHIBITORS_FOR_INVITES: ExhibitorRecord[] = [
  { id: 'ps-01', name: 'Akums Drugs & Pharmaceuticals Ltd', slug: 'akums', sector: 'Contract Manufacturing (CDMO)' },
  { id: 'ps-02', name: 'Rehoboth Enviro Systems Pvt Ltd', slug: 'rehoboth', sector: 'Cleanroom & Environmental Systems' },
  { id: 'ps-03', name: 'R.K. Dewan & Co.', slug: 'rk-dewan', sector: 'Patent & IP Legal Advisory' },
  { id: 'ps-04', name: 'MM Pharma', slug: 'mm-pharma', sector: 'Pharmaceutical Formulations' },
  { id: 'ps-05', name: 'SS Pharma', slug: 'ss-pharma', sector: 'Pharmaceutical Products' },
  { id: 'ps-06', name: 'Neo Science', slug: 'neo-science', sector: 'Analytical & Lab Equipment' },
  { id: 'ps-07', name: 'Apex Laboratories', slug: 'apex-labs', sector: 'Pharmaceutical Formulations' },
  { id: 'ps-08', name: 'Tablets India', slug: 'tablets-india', sector: 'Formulations & Nutraceuticals' },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'national-scale-vs-regional-focus-choosing-your-best-pharma-roi',
    title: 'National Scale vs. Regional Focus: Choosing Your Best Pharma ROI',
    subtitle:
      'Pairing national exhibitions with focused Southern Indian hubs like Pharmac South in Chennai for higher decision-maker density and stronger conversion.',
    seoTitle: 'National Scale vs. Regional Focus: Choosing Your Best Pharma ROI | PHARMAC SOUTH',
    metaDescription:
      'How a Hub-and-Spoke exhibition strategy pairs national mega-shows with focused South Indian hubs like Pharmac South in Chennai for higher B2B pharma conversion.',
    date: 'March 27, 2026',
    author: 'Orbit Exhibitions',
    readTime: '4 min read',
    category: 'Industry Insights',
    tags: ['Contract Manufacturing', 'Nutraceutical', 'Pharma ROI', 'Networking'],
    image: '/assets/images/10-1.webp',
    imageCaption: 'IDMA (TNPKSB) conference & exhibition floor at Chennai Trade Centre.',
    pullQuote:
      'Focused regional hubs like Pharmac South in Chennai deliver high decision-maker density — attracting CEOs, MDs, and Plant Heads across five Southern states.',
    ctaType: 'exhibitor',
    summary:
      'How a Hub-and-Spoke exhibition strategy pairs national mega-shows with focused South Indian hubs like Pharmac South for higher conversion rates and lower cost per lead.',
    keyTakeaways: [
      'Revised Schedule M compliance is actively driving capital equipment and cleanroom procurement across Indian pharma.',
      'South India (Chennai, Hyderabad, Bengaluru) anchors CDMO specialization and standardized botanical nutraceuticals.',
      'A Hub-and-Spoke strategy pairs national mega-shows for export visibility with Pharmac South for regional B2B conversion.',
    ],
    sections: [
      {
        heading: 'Why Regional Decision-Maker Density Matters',
        paragraphs: [
          'With revised Schedule M compliance driving active procurement across Indian pharma manufacturing, every exhibition on your calendar must deliver measurable return on investment.',
          'National mega-shows like CPhI & P-MEC India provide broad international export visibility, whereas focused regional hubs like [Pharmac South](/for-exhibitors) in Chennai deliver high decision-maker density — attracting CEOs, MDs, and Plant Heads from Tamil Nadu, Karnataka, Telangana, Andhra Pradesh, and Kerala.',
        ],
      },
      {
        heading: 'The Hub-and-Spoke Strategy for CDMO & Nutraceuticals',
        paragraphs: [
          'South India (Chennai, Hyderabad, and Bengaluru) is an innovation engine for CDMO specialization and standardized botanical/herbal nutraceuticals.',
          'A balanced Hub-and-Spoke portfolio uses [Pharmac South 2027](/for-visitors) (09 – 10 July 2027, Hall 3A & 3B, Chennai Trade Centre) to lock in high-conversion regional MSME and CDMO contracts.',
        ],
      },
    ],
    faq: [
      {
        q: 'Which states do Pharmac South visitors primarily attend from?',
        a: 'Pharmac South attracts decision-makers, plant heads, and procurement teams across Tamil Nadu, Karnataka, Telangana, Andhra Pradesh, and Kerala.',
      },
      {
        q: 'How can companies reserve stall space for Pharmac South 2027?',
        a: 'You can request the Hall 3A & 3B floor plan and Shell or Bare space options directly on the For Exhibitors page.',
      },
    ],
    content: [
      'With revised Schedule M compliance driving active procurement across Indian pharma manufacturing, every exhibition on your calendar must deliver measurable return on investment.',
      'National mega-shows like CPhI & P-MEC India provide broad international export visibility, whereas focused regional hubs like Pharmac South in Chennai deliver high decision-maker density — attracting CEOs, MDs, and Plant Heads from Tamil Nadu, Karnataka, Telangana, Andhra Pradesh, and Kerala.',
      'South India (Chennai, Hyderabad, and Bengaluru) is an innovation engine for CDMO specialization and standardized botanical/herbal nutraceuticals. A balanced Hub-and-Spoke portfolio uses Pharmac South to lock in high-conversion regional MSME and CDMO contracts.',
    ],
  },
  {
    id: 'blog-2',
    slug: 'compliance-specialization-and-wellness-south-indian-pharma-drivers',
    title: 'Compliance, Specialization, and Wellness: 3 Urgent Investment Drivers in South Indian Pharma',
    subtitle:
      'Revised Schedule M alignment, high-value CDMO capabilities, and science-backed nutraceuticals are reshaping plant capex across Southern India.',
    seoTitle: '3 Urgent Investment Drivers in South Indian Pharma | Schedule M, CDMO & Nutraceuticals',
    metaDescription:
      'Explore the three primary capital expenditure drivers in South India: revised Schedule M compliance, CDMO specialization (Biologics, ADCs, Peptides), and compliant nutraceuticals.',
    date: 'March 18, 2026',
    author: 'Orbit Exhibitions',
    readTime: '4 min read',
    category: 'Schedule M & Compliance',
    tags: ['Schedule M', 'CDMO', 'Nutraceuticals', 'HVAC', 'QA/QC'],
    image: '/assets/images/pharma-automation.jpg',
    imageCaption: 'Cleanroom engineering, WFI loops, and validated plant systems at Pharmac South.',
    pullQuote:
      "CDSCO's mandate aligning MSMEs with India's WHO-GMP standards has triggered large-scale upgrades in validated machinery, modern HVAC, and advanced QA/QC laboratories.",
    ctaType: 'visitor',
    summary:
      'Examining the three primary capital expenditure drivers in South India: revised Schedule M compliance, high-value CDMO specialization (Biologics, ADCs, Peptides), and science-backed Nutraceuticals.',
    keyTakeaways: [
      'Revised Schedule M is accelerating plant upgrades in cleanroom HVAC, water systems, QA/QC labs, and digital documentation.',
      'CDMO demand is shifting toward sterile fill-finish lines, high-potency API handling, Biologics, ADCs, and Peptides.',
      'Nutraceutical manufacturers are investing in standardized botanical extracts and FSSAI-compliant testing.',
    ],
    sections: [
      {
        heading: '1. Revised Schedule M Compliance',
        paragraphs: [
          "CDSCO's mandate aligning MSMEs with India's WHO-GMP standards has triggered large-scale upgrades in validated machinery, modern HVAC systems, advanced QA/QC laboratories, and digital documentation.",
          'Plant heads and QA/QC teams can evaluate cleanroom and machinery OEMs side-by-side at [Pharmac South 2027](/for-visitors) in Chennai.',
        ],
      },
      {
        heading: '2. High-Value CDMO Specialization & 3. Nutraceutical Science',
        paragraphs: [
          'Global innovators are seeking partners for Biologics, Antibody-Drug Conjugates (ADCs), and Peptides, requiring sterile fill-finish lines, high-potency API handling, and AI-driven process control.',
          'Meanwhile, rising wellness demand requires certified, standardized botanical extracts, novel delivery systems (gummies, micro-encapsulation), and lab testing for FSSAI compliance. Solution providers can [book exhibition space](/for-exhibitors) to reach these active buyers.',
        ],
      },
    ],
    faq: [
      {
        q: 'What compliance-related technologies are showcased at Pharmac South?',
        a: 'Exhibitors showcase WHO-GMP aligned processing machinery, cleanroom HVAC, WFI water systems, analytical QA/QC lab instruments, and sterile fill-finish equipment.',
      },
    ],
    content: [
      "Driver 1 — Revised Schedule M Compliance: CDSCO's mandate aligning MSMEs with India's WHO-GMP standards has triggered large-scale upgrades in validated machinery, modern HVAC systems, advanced QA/QC laboratories, and digital documentation.",
      'Driver 2 — High-Value CDMO Specialization: Global innovators are seeking partners for Biologics, Antibody-Drug Conjugates (ADCs), and Peptides, requiring sterile fill-finish lines, high-potency API handling, and AI-driven process control.',
      'Driver 3 — Nutraceuticals Quality & Science: Rising wellness demand requires certified, standardized botanical extracts, novel delivery systems (gummies, micro-encapsulation), and lab testing for FSSAI compliance.',
    ],
  },
  {
    id: 'blog-3',
    slug: 'msme-exhibitors-at-pharmac-south-expo-reimbursement',
    title: 'MSME Exhibitors at Pharmac South Expo: Up to 80%–100% Reimbursement Under PMS Scheme',
    subtitle:
      'How eligible domestic MSMEs leverage the Ministry of MSME Procurement and Marketing Support (PMS) Scheme for stall rental reimbursement.',
    seoTitle: 'MSME PMS Scheme Stall Reimbursement at Pharmac South | 80%–100% Support',
    metaDescription:
      'Learn how eligible domestic MSMEs have qualified for up to 80%–100% stall rental reimbursement under the Ministry of MSME PMS Scheme at Pharmac South.',
    date: 'June 18, 2025',
    author: 'Orbit Exhibitions',
    readTime: '3 min read',
    category: 'Industry Insights',
    tags: ['MSME', 'PMS Scheme', 'Reimbursement', 'Tamil Nadu'],
    image: '/assets/images/7-1.webp',
    imageCaption: 'MSME exhibitors and pharma decision-makers at Chennai Trade Centre.',
    pullQuote:
      'Eligible general category MSMEs have qualified for up to 80% reimbursement on stall rental charges, and up to 100% for eligible women, SC/ST (NER), and PwD entrepreneurs.',
    ctaType: 'exhibitor',
    summary:
      "How domestic MSME exhibitors have leveraged the Ministry of MSME's Procurement and Marketing Support (PMS) Scheme for stall rental reimbursement.",
    keyTakeaways: [
      'General category MSMEs have qualified for up to 80% stall rental and applicable GST reimbursement under PMS norms.',
      'Women, SC/ST (NER), PwD, and aspirational district entrepreneurs have qualified for up to 100% reimbursement.',
      'Exact caps and approvals remain governed by current Ministry of MSME PMS guidelines.',
    ],
    sections: [
      {
        heading: 'Stall Rental Support Under the PMS Scheme',
        paragraphs: [
          "Under the Ministry of MSME's Procurement and Marketing Support (PMS) Scheme, eligible general category MSME participants at domestic exhibitions have qualified for up to 80% reimbursement on stall rental charges and applicable GST.",
          'MSMEs owned by women, Scheduled Castes (SC) and Scheduled Tribes (ST) entrepreneurs from the North Eastern Region, persons with disabilities (PwD), and enterprises from aspirational districts have qualified for up to 100% reimbursement of stall rental charges.',
        ],
      },
      {
        heading: 'Verification & Stall Booking',
        paragraphs: [
          'Exact reimbursement percentages, caps, and claim approvals are governed by current Ministry of MSME PMS guidelines and official verification.',
          'To check stall availability and Shell or Bare space configurations for 2027, visit the [For Exhibitors](/for-exhibitors) page.',
        ],
      },
    ],
    content: [
      "Under the Ministry of MSME's Procurement and Marketing Support (PMS) Scheme, eligible general category MSME participants at domestic exhibitions have qualified for up to 80% reimbursement on stall rental charges and applicable GST.",
      'MSMEs owned by women, Scheduled Castes (SC) and Scheduled Tribes (ST) entrepreneurs from the North Eastern Region, persons with disabilities (PwD), and enterprises from aspirational districts have qualified for up to 100% reimbursement of stall rental charges.',
      'Note: Exact reimbursement percentages, caps, and claim approvals are governed by current Ministry of MSME PMS guidelines and official verification.',
    ],
  },
  {
    id: 'blog-4',
    slug: 'top-10-must-attend-pharma-exhibitions',
    title: 'Top 10 Must-Attend Pharma Exhibitions for Sourcing & CDMO Partnerships',
    subtitle:
      'Balancing global mega-platforms with South India’s dedicated Pharmaceutical, Nutraceutical, and Contract Manufacturing hub in Chennai.',
    seoTitle: 'Top Pharma Exhibitions for Sourcing & CDMO Partnerships | PHARMAC SOUTH',
    metaDescription:
      'A strategic pharma exhibition calendar overview spanning global platforms and South India’s dedicated pharma, nutraceutical, and CDMO hub, Pharmac South.',
    date: 'March 20, 2026',
    author: 'Orbit Exhibitions',
    readTime: '3 min read',
    category: 'Industry Insights',
    tags: ['Pharma Exhibitions', 'CPhI', 'P-MEC', 'Pharmac South'],
    image: '/assets/images/1-1.webp',
    imageCaption: 'Entrance arch at Chennai Trade Centre for Pharmac South.',
    ctaType: 'visitor',
    summary:
      'A strategic calendar overview spanning global platforms (CPhI Worldwide, ACHEMA, Pharmapack Europe, BIO) and South India’s dedicated pharma hub, Pharmac South.',
    sections: [
      {
        heading: 'Global Platforms vs. Southern India’s Dedicated Corridor',
        paragraphs: [
          'Mapping your annual exhibition calendar balances global reach with focused regional sourcing. Global heavyweights include CPhI Worldwide, P-MEC India, ACHEMA, Pharmapack Europe, BIO International Convention, and CPhI Southeast Asia.',
          'For the Southern Indian pharma corridor (Tamil Nadu, Karnataka, Telangana, Andhra Pradesh, Kerala), [Pharmac South](/for-visitors) in Chennai stands out as the dedicated Pharmaceutical, Nutraceutical, and Contract Manufacturing Exhibition supported by IDMA knowledge seminars.',
        ],
      },
    ],
    content: [
      'Mapping your annual exhibition calendar balances global reach with focused regional sourcing. Global heavyweights include CPhI Worldwide, P-MEC India, ACHEMA, Pharmapack Europe, BIO International Convention, and CPhI Southeast Asia.',
      'For the Southern Indian pharma corridor (Tamil Nadu, Karnataka, Telangana, Andhra Pradesh, Kerala), Pharmac South in Chennai stands out as the dedicated Pharmaceutical, Nutraceutical, and Contract Manufacturing Exhibition supported by IDMA knowledge seminars.',
    ],
  },
  {
    id: 'blog-5',
    slug: 'media-coverage-highlights-pharmac-south-2025',
    title: 'Media Coverage Highlights from Pharmac South 2025',
    subtitle:
      'Print placement in The Hindu and 10 featured PharmaBiz reports covering CDSCO iCOeR, automation, and MSME growth.',
    seoTitle: 'Media Coverage Highlights from Pharmac South 2025 | The Hindu & PharmaBiz',
    metaDescription:
      'Recap of Pharmac South 2025 print placement in The Hindu and 10 featured PharmaBiz reports covering CDSCO iCOeR, IPA/IDMA participation, 150+ exhibitors, and 8,000+ visitors.',
    date: 'June 5, 2025',
    author: 'Orbit Exhibitions',
    readTime: '3 min read',
    category: 'Media Coverage',
    tags: ['Media Coverage', 'The Hindu', 'PharmaBiz', 'IDMA'],
    image: '/assets/images/4-1.webp',
    imageCaption: 'Exhibitor interactions and industry leaders during Pharmac South.',
    ctaType: 'exhibitor',
    summary:
      'Recap of Pharmac South 2025 print placement in The Hindu and 10 featured PharmaBiz reports covering CDSCO iCOeR, automation, and MSME growth.',
    sections: [
      {
        heading: 'Print & Trade Press Highlights (2025)',
        paragraphs: [
          'Pharmac South 2025, organized by IDMA – Tamil Nadu & Pondicherry State Board and Orbit Exhibitions, featured a full-page advertisement in The Hindu (Coimbatore South, May 27, 2025, Page 5).',
          'PharmaBiz published 10 dedicated reports covering CDSCO’s iCOeR coordination platform, participation of IPA, IDMA, BDMA, and Pharmexcil, Tamil Nadu MSME support, 150+ exhibitors, and 8,000+ visitors. Explore more past coverage in the [Media & Press Archive](/media).',
        ],
      },
    ],
    content: [
      'Pharmac South 2025, organized by IDMA – Tamil Nadu & Pondicherry State Board and Orbit Exhibitions, featured a full-page advertisement in The Hindu (Coimbatore South, May 27, 2025, Page 5).',
      'PharmaBiz published 10 dedicated reports covering CDSCO’s iCOeR coordination platform, participation of IPA, IDMA, BDMA, and Pharmexcil, Tamil Nadu MSME support, 150+ exhibitors, and 8,000+ visitors.',
    ],
    pdfAttachment: '/assets/pdfs/hindu-ad-2025.pdf',
  },
  {
    id: 'blog-6',
    slug: 'media-coverage-highlights-pharmac-south-2024',
    title: 'Media Coverage Highlights from Pharmac South 2024',
    subtitle:
      'Audited 9th edition PR dossier: 8 print publications totaling ₹38,71,960 in PR value, 14 live TV channels, and 10 digital portals.',
    seoTitle: 'Media Coverage Highlights from Pharmac South 2024 | Audited PR Dossier',
    metaDescription:
      'Comprehensive PR report for the 9th edition of Pharmac South (2024): 8 print publications (₹38,71,960 PR value), 14 live TV channels, and 10 online news portals.',
    date: 'July 15, 2024',
    author: 'Orbit Exhibitions',
    readTime: '3 min read',
    category: 'Media Coverage',
    tags: ['Media Coverage', 'PR Value', 'Times of India', 'Dinamalar'],
    image: '/assets/images/pavilion-02.jpg',
    imageCaption: 'Machinery showcase and broadcast coverage at Pharmac South 2024.',
    ctaType: 'exhibitor',
    summary:
      'Comprehensive PR report for the 9th edition (2024): 8 print publications (₹38,71,960 PR value), 14 live TV channels, and 10 online news portals.',
    sections: [
      {
        heading: 'Print, Television & Digital Reach',
        paragraphs: [
          'The 9th edition of Pharmac South (2024) achieved ₹38,71,960 in print PR value across 1,112 sq. cm in The Times of India, The New Indian Express, Dinamalar, Dinamani, Malai Malar, Rajasthan Patrika, Andhra Jyothi, and Trinity Mirror.',
          '14 live television channels and 10 digital publications covered discussions on India’s path to a US$ 130 billion pharmaceutical market by 2030 and expanding exports to Latin America. View the full tables on the [Media & Press Archive](/media).',
        ],
      },
    ],
    content: [
      'The 9th edition of Pharmac South (2024) achieved ₹38,71,960 in print PR value across 1,112 sq. cm in The Times of India, The New Indian Express, Dinamalar, Dinamani, Malai Malar, Rajasthan Patrika, Andhra Jyothi, and Trinity Mirror.',
      '14 live television channels and 10 digital publications covered discussions on India’s path to a US$ 130 billion pharmaceutical market by 2030 and expanding exports to Latin America.',
    ],
    pdfAttachment: '/assets/pdfs/media-coverage-2024.pdf',
  },
  {
    id: 'blog-7',
    slug: 'media-coverage-highlights-pharmac-south-2023',
    title: 'Media Coverage Highlights from Pharmac South 2023',
    subtitle:
      'Audited 8th edition media report: 13 print placements totaling ₹87,84,810 in PR value and 22 online publications.',
    seoTitle: 'Media Coverage Highlights from Pharmac South 2023 | Audited PR Report',
    metaDescription:
      'Full recap of the 8th edition of Pharmac South (2023) media impact: 13 print placements totaling ₹87,84,810 in PR value and 22 online publications.',
    date: 'July 14, 2024',
    author: 'Orbit Exhibitions',
    readTime: '3 min read',
    category: 'Media Coverage',
    tags: ['Media Coverage', 'PR Value', '2023 Edition'],
    image: '/assets/images/9-1.webp',
    imageCaption: 'Delegate attendance and conference sessions during Pharmac South 2023.',
    ctaType: 'visitor',
    summary:
      'Full recap of the 8th edition media impact: 13 print placements totaling ₹87,84,810 in PR value and 22 online publications.',
    sections: [
      {
        heading: 'Regional & National Press Coverage (2023)',
        paragraphs: [
          'Pharmac South 2023 recorded ₹87,84,810 in print PR value across The Times of India, The New Indian Express, Dinamalar, Dinamani, Malai Malar, Trinity Mirror, Rajasthan Pathrika, Sakshi, Vaartha, Andhra Jyothi, and Daily Thanthi.',
          '22 online publications including Pharma Biz India and Express News Asia highlighted the participation of 5,000+ business delegates. Explore past edition photos in the [Media Archive](/media?edition=2023).',
        ],
      },
    ],
    content: [
      'Pharmac South 2023 recorded ₹87,84,810 in print PR value across The Times of India, The New Indian Express, Dinamalar, Dinamani, Malai Malar, Trinity Mirror, Rajasthan Pathrika, Sakshi, Vaartha, Andhra Jyothi, and Daily Thanthi.',
      '22 online publications including Pharma Biz India and Express News Asia highlighted the participation of 5,000+ business delegates.',
    ],
    pdfAttachment: '/assets/pdfs/media-coverage-2023.pdf',
  },
];

export const EXHIBITOR_BENEFITS = [
  {
    num: '01',
    title: 'Reach a Targeted Audience',
    description:
      "Showcase your innovations to South India's largest gathering of pharmaceutical, nutraceutical, and healthcare decision-makers.",
    points: ['Tamil Nadu, Karnataka, Telangana & AP buyers', 'Plant heads & QA/QC directors', 'Direct procurement inquiries'],
  },
  {
    num: '02',
    title: 'Forge Valuable Connections',
    description:
      'Create lasting commercial partnerships with contract manufacturers, API suppliers, CDMO buyers, and regional distributors.',
    points: ['10,000+ B2B visitors', 'Structured buyer-seller meetings', 'High-intent regional sourcing'],
  },
  {
    num: '03',
    title: 'Highlight Industry Leadership',
    description:
      'Demonstrate validated machinery, Revised Schedule M cleanroom systems, and automated packaging lines through live floor demos.',
    points: ['Live equipment demonstrations', 'Technical seminar alignment', 'WHO-GMP & Schedule M focus'],
  },
  {
    num: '04',
    title: 'Maximize Brand Visibility',
    description:
      'Position your brand across show directories, pre-event digital campaigns, and 5,000 sqm of dedicated exhibition floor space.',
    points: ['200+ leading exhibitors', 'Print & digital trade coverage', 'MSME PMS reimbursement eligible'],
  },
];

export const VISITOR_BENEFITS = [
  {
    num: '01',
    title: 'Explore the Industry',
    description:
      'Discover the entire pharmaceutical and nutraceutical production value chain showcased by 200+ leading manufacturers and OEMs.',
  },
  {
    num: '02',
    title: 'Expand Your Network',
    description:
      'Connect directly with plant engineers, CDMO partners, regulatory specialists, and packaging innovators in Chennai.',
  },
  {
    num: '03',
    title: 'Build Business Strategies',
    description:
      'Evaluate Revised Schedule M upgrades, cleanroom HVAC solutions, and validated machinery side-by-side.',
  },
  {
    num: '04',
    title: 'Gain Market Insights',
    description:
      'Attend 8 impactful seminars at the IDMA (TNPKSB) Conference of Knowledge & Innovation for actionable regulatory takeaways.',
  },
];

export interface MediaGalleryItem {
  id: string;
  src: string;
  category: 'Exhibition Floor' | 'Conference' | 'Venue & Entrance';
  caption: string;
  edition: string;
}

export const MEDIA_ITEMS: MediaGalleryItem[] = [
  {
    id: 'm-1',
    src: '/assets/images/10-1.webp',
    category: 'Conference',
    caption: 'Keynote address at the IDMA (TNPKSB) Conference of Knowledge & Innovation',
    edition: 'Conference',
  },
  {
    id: 'm-2',
    src: '/assets/images/7-1.webp',
    category: 'Conference',
    caption: 'Full auditorium of pharmaceutical executives, plant heads, and QA delegates',
    edition: 'Conference',
  },
  {
    id: 'm-3',
    src: '/assets/images/pavilion-02.jpg',
    category: 'Exhibition Floor',
    caption: 'Sterile injectable and aseptic vial filling isolator lines',
    edition: 'Stall Floor',
  },
  {
    id: 'm-4',
    src: '/assets/images/1-1.webp',
    category: 'Venue & Entrance',
    caption: 'Main exhibition arch welcoming trade visitors at Chennai Trade Centre',
    edition: 'Past Editions',
  },
  {
    id: 'm-5',
    src: '/assets/images/5-1.webp',
    category: 'Conference',
    caption: 'Inaugural dais featuring IDMA (TNPKSB), regulatory authorities, and Orbit leadership',
    edition: 'Conference',
  },
  {
    id: 'm-6',
    src: '/assets/images/pavilion-04.jpg',
    category: 'Exhibition Floor',
    caption: 'Automated pharmaceutical blister and amber-vial vision inspection lines',
    edition: 'Stall Floor',
  },
  {
    id: 'm-7',
    src: '/assets/images/6-1.webp',
    category: 'Conference',
    caption: 'Ceremonial lamp lighting inaugurating Pharmac South at Chennai Trade Centre',
    edition: 'Conference',
  },
  {
    id: 'm-8',
    src: '/assets/images/pavilion-03.jpg',
    category: 'Exhibition Floor',
    caption: 'HPLC chromatography, stability testing, and QA/QC analytical instrumentation',
    edition: 'Stall Floor',
  },
  {
    id: 'm-9',
    src: '/assets/images/4-1.webp',
    category: 'Conference',
    caption: 'Executive B2B roundtable and leadership dialogue in the VIP delegate lounge',
    edition: 'Conference',
  },
  {
    id: 'm-10',
    src: '/assets/images/pharma-automation.jpg',
    category: 'Exhibition Floor',
    caption: 'Turnkey WFI water purification skids, process vessels, and cleanroom HVAC systems',
    edition: 'Stall Floor',
  },
  {
    id: 'm-11',
    src: '/assets/images/9-1.webp',
    category: 'Conference',
    caption: 'Industry leaders and state pharmaceutical association dignitaries on the main stage',
    edition: 'Conference',
  },
  {
    id: 'm-12',
    src: '/assets/images/3-1.webp',
    category: 'Venue & Entrance',
    caption: 'Exhibitor brand hoardings along the Chennai Trade Centre arrival promenade',
    edition: 'Past Editions',
  },
  {
    id: 'm-13',
    src: '/assets/images/pavilion-01.jpg',
    category: 'Exhibition Floor',
    caption: 'Formulation science, APIs, excipients, and standardized botanical extracts',
    edition: 'Stall Floor',
  },
  {
    id: 'm-14',
    src: '/assets/images/2-1.webp',
    category: 'Venue & Entrance',
    caption: 'Hall 3 welcome fascia at Chennai Trade Centre Complex, Nandambakkam',
    edition: 'Past Editions',
  },
  {
    id: 'm-15',
    src: '/assets/images/pavilion-09.jpg',
    category: 'Exhibition Floor',
    caption: 'Cleanroom containment, laminar airflow, and sustainable plant engineering',
    edition: 'Stall Floor',
  },
];

export const MEDIA_VIDEOS = [
  {
    id: 'vid-1',
    title: 'Pharmac South Official Exhibition Highlights',
    description: 'Walkthrough of the exhibition floor, machinery demonstrations, and B2B buyer meetings at Chennai Trade Centre.',
    thumbnail: '/assets/images/1-1.webp',
    url: 'https://www.youtube.com/@orbitexhibitions7463',
  },
  {
    id: 'vid-2',
    title: 'IDMA (TNPKSB) Conference of Knowledge & Innovation',
    description: 'Highlights from keynotes, Revised Schedule M sessions, and regulatory panels with industry leaders.',
    thumbnail: '/assets/images/10-1.webp',
    url: 'https://www.youtube.com/@orbitexhibitions7463',
  },
  {
    id: 'vid-3',
    title: 'Exhibitor Testimonials & Floor Experiences',
    description: 'Hear directly from formulation, packaging, and cleanroom exhibitors on lead quality at Pharmac South.',
    thumbnail: '/assets/images/7-1.webp',
    url: 'https://www.youtube.com/@orbitexhibitions7463',
  },
];

export interface PartnerLogoItem {
  id: string;
  name: string;
  category: string;
  logoUrl?: string;
}

export const EXHIBITOR_LOGO_ROWS: [PartnerLogoItem[], PartnerLogoItem[], PartnerLogoItem[]] = [
  [
    { id: 'logo-akums', name: 'Akums Drugs & Pharmaceuticals Ltd', category: 'Contract Manufacturing' },
    { id: 'logo-tablets', name: 'Tablets India', category: 'Formulations & Nutra' },
    { id: 'logo-apex', name: 'Apex Laboratories', category: 'Pharmaceutical Formulations' },
    { id: 'logo-rehoboth', name: 'Rehoboth Enviro Systems', category: 'Cleanroom Engineering' },
    { id: 'logo-neo', name: 'Neo Science', category: 'Analytical Instruments' },
    { id: 'logo-rkdewan', name: 'R.K. Dewan & Co.', category: 'Patent & IP Advisory' },
  ],
  [
    { id: 'logo-idma', name: 'IDMA (TNPKSB)', category: 'Association Partner' },
    { id: 'logo-orbit', name: 'Orbit Exhibitions Pvt. Ltd.', category: 'Organizer' },
    { id: 'logo-mm', name: 'MM Pharma', category: 'Formulations' },
    { id: 'logo-ss', name: 'SS Pharma', category: 'Pharma Products' },
    { id: 'logo-ctc', name: 'Chennai Trade Centre', category: 'Official Venue' },
    { id: 'logo-hindu', name: 'The Hindu', category: 'Media Partner' },
  ],
  [
    { id: 'logo-api', name: 'Bulk Drugs & APIs', category: 'Exhibition Pavilion' },
    { id: 'logo-machinery', name: 'Pharma Machinery & Packaging', category: 'Processing & Automation' },
    { id: 'logo-hvac', name: 'HVAC & Water Systems', category: 'Revised Schedule M' },
    { id: 'logo-nutra', name: 'Nutraceuticals & Herbal', category: 'Ayush & Supplements' },
    { id: 'logo-biotech', name: 'Biologics & Lab Equipment', category: 'QA / QC & R&D' },
    { id: 'logo-msme', name: 'MSME PMS Eligible Exhibitors', category: 'Domestic Manufacturers' },
  ],
];

export interface ExhibitorPavilion {
  id: string;
  number: string;
  title: string;
  motive: string;
  image?: string;
  items: string[];
}

export const EXHIBITOR_PAVILIONS: ExhibitorPavilion[] = [
  {
    id: 'pav-ingredients',
    number: '01',
    title: 'Pharmaceutical Ingredients & Specialised Materials',
    motive: 'Core excipients, KSMs, fine chemicals, botanical extracts & formulation inputs.',
    image: '/assets/images/pavilion-01.jpg',
    items: [
      'Excipients, Functional Ingredients & Pharmaceutical Additives',
      'Key Starting Materials (KSMs)',
      'Fine Chemicals & Specialty Chemicals',
      'Fermentation Products & Biochemical Ingredients',
      'Natural Extracts, Botanical Ingredients & Plant-Based Compounds',
      'Pharmaceutical Solvents & Reagents',
      'Drug Delivery Systems & Formulation Technologies',
    ],
  },
  {
    id: 'pav-manufacturing',
    number: '02',
    title: 'Advanced Pharmaceutical Manufacturing',
    motive: 'Sterile injectables, OSD lines, lyophilisation, granulation & aseptic filling.',
    image: '/assets/images/pavilion-02.jpg',
    items: [
      'Injectable, Sterile & Parenteral Manufacturing Technologies',
      'Tablet, Capsule & Oral Solid Dosage Manufacturing',
      'Ophthalmic & Topical Formulation Technologies',
      'Lyophilisation & Freeze-Drying Technologies',
      'Process Filtration & Separation Systems',
      'Fluid Handling, Pumps, Valves & Process Piping',
      'Mixing, Blending, Granulation & Homogenisation Equipment',
      'Pharmaceutical Filling, Sealing & Sterilisation Systems',
    ],
  },
  {
    id: 'pav-quality',
    number: '03',
    title: 'Quality, Testing & Validation',
    motive: 'QA/QC analytics, microbiology, stability chambers, calibration & data integrity.',
    image: '/assets/images/pavilion-03.jpg',
    items: [
      'Quality Assurance & Quality Control Solutions',
      'Pharmaceutical Testing & Analytical Services',
      'Microbiology & Sterility Testing',
      'Stability Testing & Accelerated Testing Systems',
      'Environmental Monitoring Solutions',
      'Calibration, Qualification & Validation Services',
      'GMP Auditing & Quality Management Solutions',
      'Data Integrity & Laboratory Information Management Systems',
    ],
  },
  {
    id: 'pav-packaging',
    number: '04',
    title: 'Pharmaceutical Packaging & Drug Delivery',
    motive: 'Primary vials & blisters, tamper-evident closures, serialization & eco-packs.',
    image: '/assets/images/pavilion-04.jpg',
    items: [
      'Primary, Secondary & Tertiary Packaging',
      'Pharmaceutical Glass, Vials, Ampoules & Containers',
      'Blister Packaging & Strip Packaging',
      'Caps, Closures, Rubber Stoppers & Seals',
      'Sustainable & Eco-Friendly Pharmaceutical Packaging',
      'Anti-Counterfeiting & Tamper-Evident Packaging',
      'Serialization, Track & Trace & RFID Solutions',
      'Medical Packaging & Advanced Drug Delivery Devices',
    ],
  },
  {
    id: 'pav-engineering',
    number: '05',
    title: 'Plant Engineering & Industrial Infrastructure',
    motive: 'Turnkey EPC plants, WFI water purification, cleanroom utilities & energy systems.',
    image: '/assets/images/pharma-automation.jpg',
    items: [
      'Turnkey Pharmaceutical Plant Solutions',
      'EPC Contractors & Pharmaceutical Project Consultants',
      'Process Plant Design & Engineering',
      'Pharmaceutical Electrical Systems',
      'Industrial Instrumentation & Process Control',
      'Compressed Air, Gas & Utility Systems',
      'Pharmaceutical Water Purification & WFI Systems',
      'Effluent Treatment & Waste Management',
      'Energy Efficiency & Sustainable Manufacturing Solutions',
    ],
  },
  {
    id: 'pav-automation',
    number: '06',
    title: 'Automation & Digital Pharmaceutical Technologies',
    motive: 'Pharma 4.0 robotics, MES, ERP, LIMS, electronic batch records & IIoT.',
    image: '/assets/images/pharma-rd.jpg',
    items: [
      'Pharma 4.0 & Smart Manufacturing',
      'Industrial Automation, Robotics & Control Systems',
      'Artificial Intelligence & Machine Learning in Pharma',
      'Manufacturing Execution Systems (MES)',
      'Enterprise Resource Planning (ERP) & Pharma Management Software',
      'Laboratory Information Management Systems (LIMS)',
      'Electronic Batch Records & Digital Documentation',
      'Serialization Software & Supply Chain Traceability',
      'Data Analytics, Cloud Solutions & Industrial IoT',
    ],
  },
  {
    id: 'pav-biotech',
    number: '07',
    title: 'Biotechnology & Advanced Therapeutics',
    motive: 'Vaccines, biosimilars, single-use bioprocessing, cell & gene therapy systems.',
    image: '/assets/images/pharma-biotech.jpg',
    items: [
      'Vaccine Development & Manufacturing',
      'Biosimilars & Biological Products',
      'Cell Culture & Fermentation Technologies',
      'Bioprocess Equipment & Single-Use Technologies',
      'Gene & Cell Therapy Technologies',
      'Bioanalytical Instruments & Research Systems',
      'Biopharmaceutical Purification & Separation',
      'Nanotechnology & Advanced Drug Formulation',
    ],
  },
  {
    id: 'pav-logistics',
    number: '08',
    title: 'Pharmaceutical Logistics & Supply Chain',
    motive: 'Cold-chain warehousing, 3PL/4PL, temperature mapping & global sourcing.',
    image: '/assets/images/pharma-distribution.jpg',
    items: [
      'Pharmaceutical Cold Chain & Temperature-Controlled Logistics',
      'Refrigerated Storage & Warehousing',
      'Pharmaceutical 3PL & 4PL Services',
      'Supply Chain Monitoring & Temperature Mapping',
      'Pharmaceutical Distribution & Stock Management',
      'Importers, Exporters & Global Sourcing',
      'Packaging and Transportation Validation',
      'Inventory Planning & Procurement Solutions',
    ],
  },
  {
    id: 'pav-sustainability',
    number: '09',
    title: 'Safety, Environment & Sustainability',
    motive: 'EHS compliance, hazardous handling, clean air, green chemistry & water saving.',
    image: '/assets/images/pharma-nutra.jpg',
    items: [
      'Industrial Safety Equipment & PPE',
      'Environmental Health & Safety (EHS) Solutions',
      'Hazardous Material Handling',
      'Pharmaceutical Waste Management',
      'Clean Air & Pollution Control Technologies',
      'Occupational Health & Industrial Hygiene',
      'Green Chemistry & Sustainable Manufacturing',
      'Water Conservation & Energy Management',
    ],
  },
  {
    id: 'pav-clinical',
    number: '10',
    title: 'Clinical Research & Pharmaceutical Services',
    motive: 'CRO trials, pharmacovigilance, BA/BE studies, IP transfer & training.',
    image: '/assets/images/pharma-innovation.jpg',
    items: [
      'Clinical Trial Management & CRO Services',
      'Clinical Trial Supplies & Logistics',
      'Pharmacovigilance & Drug Safety',
      'Medical Writing & Scientific Documentation',
      'Bioequivalence & Bioavailability Testing',
      'Drug Discovery & Research Services',
      'Intellectual Property & Technology Transfer',
      'Pharmaceutical Training & Professional Development',
    ],
  },
];

export interface VisitorRoleCard {
  id: string;
  number: string;
  role: string;
  focus: string;
  image: string;
}

export const VISITOR_ROLE_CARDS: VisitorRoleCard[] = [
  { id: 'vr-01', number: '01', role: 'CEO / Managing Director', focus: 'Strategic alliances & CDMO partnerships', image: '/assets/images/visitor-profiles/visitor-11.png' },
  { id: 'vr-02', number: '02', role: 'Pharmaceutical Business Owner', focus: 'Plant expansion & franchise growth', image: '/assets/images/visitor-profiles/visitor-02.jpg' },
  { id: 'vr-03', number: '03', role: 'Plant Head', focus: 'Turnkey lines & WHO-GMP compliance', image: '/assets/images/visitor-profiles/visitor-17.jpg' },
  { id: 'vr-04', number: '04', role: 'Production Manager', focus: 'OSD, sterile & filling equipment', image: '/assets/images/visitor-profiles/visitor-16.jpg' },
  { id: 'vr-05', number: '05', role: 'Pharmaceutical R&D Scientist', focus: 'Novel excipients & delivery systems', image: '/assets/images/visitor-profiles/visitor-06.jpg' },
  { id: 'vr-06', number: '06', role: 'Formulation Scientist', focus: 'APIs, botanicals & bioavailability', image: '/assets/images/visitor-profiles/visitor-25.jpg' },
  { id: 'vr-07', number: '07', role: 'Quality Assurance Manager', focus: 'Revised Schedule M & GMP audits', image: '/assets/images/visitor-profiles/visitor-28.jpg' },
  { id: 'vr-08', number: '08', role: 'Quality Control Manager', focus: 'Analytical HPLC, stability & QC labs', image: '/assets/images/visitor-profiles/visitor-18.jpg' },
  { id: 'vr-09', number: '09', role: 'Regulatory Affairs Manager', focus: 'Dossier compliance & CDSCO standards', image: '/assets/images/visitor-profiles/visitor-21.jpg' },
  { id: 'vr-10', number: '10', role: 'Procurement / Purchase Manager', focus: 'Vendor qualification & bulk sourcing', image: '/assets/images/visitor-profiles/visitor-27.jpg' },
  { id: 'vr-11', number: '11', role: 'Supply Chain Manager', focus: 'Cold-chain & inventory resilience', image: '/assets/images/visitor-profiles/visitor-24.jpg' },
  { id: 'vr-12', number: '12', role: 'Pharmaceutical Engineer', focus: 'Cleanroom HVAC, WFI & utilities', image: '/assets/images/visitor-profiles/visitor-04.jpg' },
  { id: 'vr-13', number: '13', role: 'Laboratory Manager', focus: 'LIMS, calibration & sterility testing', image: '/assets/images/visitor-profiles/visitor-01.jpg' },
  { id: 'vr-14', number: '14', role: 'Export Manager', focus: 'Global dossiers & regulated markets', image: '/assets/images/visitor-profiles/visitor-14.jpg' },
  { id: 'vr-15', number: '15', role: 'Business Development Manager', focus: 'Third-party & contract manufacturing', image: '/assets/images/visitor-profiles/visitor-08.jpg' },
  { id: 'vr-16', number: '16', role: 'Pharmaceutical Marketing Manager', focus: 'Brand launches & specialty portfolios', image: '/assets/images/visitor-profiles/visitor-09.jpg' },
  { id: 'vr-17', number: '17', role: 'Pharma Distributor', focus: 'Regional distribution & formulations', image: '/assets/images/visitor-profiles/visitor-22.jpg' },
  { id: 'vr-18', number: '18', role: 'Pharmaceutical Wholesaler', focus: 'High-volume trade & stockist tie-ups', image: '/assets/images/visitor-profiles/visitor-03.jpg' },
  { id: 'vr-19', number: '19', role: 'Pharmaceutical Trader', focus: 'APIs, intermediates & fine chemicals', image: '/assets/images/visitor-profiles/visitor-05.jpg' },
  { id: 'vr-20', number: '20', role: 'Contract Manufacturing Manager', focus: 'CDMO capacity & tech transfer', image: '/assets/images/visitor-profiles/visitor-23.jpg' },
  { id: 'vr-21', number: '21', role: 'Biotechnology Researcher', focus: 'Bioprocessing, biosimilars & vaccines', image: '/assets/images/visitor-profiles/visitor-15.jpg' },
  { id: 'vr-22', number: '22', role: 'Pharmacovigilance Specialist', focus: 'Drug safety & post-market surveillance', image: '/assets/images/visitor-profiles/visitor-12.jpg' },
  { id: 'vr-23', number: '23', role: 'Pharmaceutical Consultant', focus: 'EPC projects & regulatory advisory', image: '/assets/images/visitor-profiles/visitor-26.jpg' },
  { id: 'vr-24', number: '24', role: 'Pharmaceutical Startup Founder', focus: 'Nutra, Ayush & D2C formulation scale', image: '/assets/images/visitor-profiles/visitor-02.jpg' },
  { id: 'vr-25', number: '25', role: 'Pharmaceutical Packaging Manager', focus: 'Blisters, vials, serialization & seals', image: '/assets/images/visitor-profiles/visitor-28.jpg' },
  { id: 'vr-26', number: '26', role: 'Automation / Technical Manager', focus: 'Pharma 4.0, MES & robotics lines', image: '/assets/images/visitor-profiles/visitor-07.jpg' },
  { id: 'vr-27', number: '27', role: 'Pharmaceutical Logistics Manager', focus: '3PL/4PL & temperature mapping', image: '/assets/images/visitor-profiles/visitor-10.jpg' },
  { id: 'vr-28', number: '28', role: 'Clinical Research Manager', focus: 'CRO trials, BA/BE & documentation', image: '/assets/images/visitor-profiles/visitor-13.jpg' },
  { id: 'vr-29', number: '29', role: 'Pharmaceutical Chemist', focus: 'Solvents, reagents & synthesis', image: '/assets/images/visitor-profiles/visitor-06.jpg' },
  { id: 'vr-30', number: '30', role: 'Pharmaceutical Operations Manager', focus: 'EHS safety, green chemistry & yield', image: '/assets/images/visitor-profiles/visitor-19.jpg' },
];
