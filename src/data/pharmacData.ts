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

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  date: string;
  author: string;
  category: 'Industry Insights' | 'Schedule M & Compliance' | 'Media Coverage';
  tags: string[];
  summary: string;
  content: string[];
  pdfAttachment?: string;
}

export const EVENT_DETAILS = {
  brandName: 'Pharmac South',
  editionLabel: 'Upcoming Edition',
  tagline: "South India's Premier Pharmaceutical, Nutraceutical & Contract Manufacturing Exhibition & Conference",
  dates: '08 – 09 July 2027',
  startDateISO: '2027-07-08T10:00:00+05:30',
  timings: '10:00 AM – 6:00 PM IST',
  venue: 'Hall 3A & 3B, Chennai Trade Centre (CTC Complex)',
  venueAddress: 'Nandambakkam, Chennai – 600089, Tamil Nadu, India',
  venueMapUrl: 'https://maps.app.goo.gl/LRiWRYNTHyNTAjRa9',
  organizer: 'Orbit Exhibitions Pvt. Ltd.',
  organizerWebsite: 'https://orbitexhibitions.com/',
  organizerAddress: '103, Navyug Industrial Estate, T. J. Road, Sewri (W), Mumbai – 400 015',
  associationPartner: "Indian Drug Manufacturers' Association (IDMA) – TNPKSB",
  founderName: 'Mr. Rupen Vikamsey',
  founderTitle: 'Managing Director, Orbit Exhibitions Pvt. Ltd.',
  email: 'info@orbitexhibitions.com',
  phone: '+91 9322037955',
  social: {
    linkedin: 'https://www.linkedin.com/company/orbit-exhibitions/',
    youtube: 'https://www.youtube.com/',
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
 * Primary hero & visitor registration use 08–09 July 2027; subpages on the legacy WordPress
 * site contained conflicting 2025 and June 2026 dates. Flagged here for organizer confirmation.
 */
export const DATA_DISCREPANCY_NOTES = [
  'Homepage hero, countdown, and Visitor Registration state 08–09 July 2027 (standardized across this site).',
  'Legacy WordPress Exhibitor page and 2026 Brochure PDF reference 4th & 5th June 2026 (11th Edition).',
  'Legacy WordPress Sponsorships page still referenced July 4–5, 2025 (10th Anniversary Edition).',
  'Speaker names and team profiles on the legacy WordPress site contained unreplaced template placeholders and have been omitted rather than fabricated.',
];

export const KEY_METRICS = [
  { value: '200+', label: 'Exhibitors', detail: 'Pharma, Nutra, Machinery & CDMO' },
  { value: '5,000 sqm', label: 'Air-Conditioned Hall', detail: 'Hall 3A & 3B, Chennai Trade Centre' },
  { value: '10,000+', label: 'B2B Visitors', detail: 'Decision-Makers, R&D & Procurement' },
  { value: '8 Seminars', label: 'IDMA (TNPKSB) Conference', detail: 'Conference of Knowledge & Innovation' },
];

export const STALL_RATES = {
  shellPerSqm: 11500,
  barePerSqm: 11000,
  gstRate: 0.18,
  sizes: [9, 12, 18, 36, 72],
  builtUpInclusions: [
    'Partition walls with neighboring booths',
    'Wall-to-wall stand carpeting',
    '1 table, 2 chairs, and 1 waste bin',
    'Standard English fascia with exhibitor name (excluding logo)',
    '1 spotlight for every 3 sqm',
    'One 15-amp power socket',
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
  { year: '2014', dates: '18th & 19th July, 2014', note: 'Inaugural Edition' },
  { year: '2015', dates: '3rd & 5th July, 2015', note: '2nd Edition' },
  { year: '2017', dates: '6th & 7th July, 2017', note: '3rd Edition' },
  { year: '2018', dates: '06th & 07th July, 2018', note: '4th Edition' },
  { year: '2019', dates: '28th & 29th June, 2019', note: '5th Edition' },
  { year: '2020', dates: '12th & 13th June, 2020', note: '6th Edition' },
  { year: '2022', dates: '08th & 09th July, 2022', note: '7th Edition' },
  { year: '2023', dates: '14th & 15th July, 2023', note: '8th Edition • 170+ Exhibitors' },
  { year: '2024', dates: '24th & 25th May, 2024', note: '9th Edition • 147 Exhibitors' },
  { year: '2025', dates: '04th & 05th July, 2025', note: '10th Anniversary Edition' },
  { year: '2026', dates: '04th & 05th June, 2026', note: '11th Edition • Post-Show Report Available' },
];

export const VERIFIED_TESTIMONIALS = [
  {
    company: 'Akums Drugs & Pharmaceuticals Ltd',
    quote: "We at Akums take this opportunity to thank IDMA & Orbit for organizing such a great exhibition along with conference. We are associated with Orbit Team & Pharmac South since 2014. We have good leads and quality visitors during the show.",
  },
  {
    company: 'Rehoboth Enviro Systems Pvt Ltd',
    quote: "This is our 4th edition of Pharmac South exhibiting. The response was good with quite good prospects received. Very good opportunity to network with the industry.",
  },
  {
    company: 'R.K. Dewan & Co.',
    quote: "We would like to convey our sense of gratitude to platforms such as Pharmac South and their organizers. It is essential and a pleasure to meet various stakeholders of innovation to understand their needs, challenges, and opportunities.",
  },
  {
    company: 'MM Pharma',
    quote: "We are a regular exhibitor of Pharmac South since the 1st Edition. This year's show was excellent with quality and quantity of visitors from all over India. Thanks to IDMA TNPKSB & Orbit Exhibitions.",
  },
  {
    company: 'SS Pharma',
    quote: "Good experience to meet new and existing customers with excellent quality of visitors.",
  },
  {
    company: 'Neo Science',
    quote: "Excellent services & exhibition nicely organized. Good number of visitors visited our stall and we will increase our stall size next year.",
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
    summary: 'Extensive coverage across 8 print publications totaling 1,112 sq. cm and ₹38,71,960 in PR value, 14 live TV channels, and 10 online publications.',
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
    summary: '13 print entries across major dailies totaling ₹87,84,810 in PR value, plus 22 online media coverages including The Times of India, Dinamalar, and Pharma Biz India.',
    pdf: '/assets/pdfs/media-coverage-2023.pdf',
    prValue: '₹87,84,810',
  },
};

export const FAQS = [
  {
    q: 'Is there on-site parking available at Chennai Trade Centre?',
    a: 'Yes, ample parking space is available at the Chennai Trade Centre for visitors. Charges may apply based on the duration of your stay.',
  },
  {
    q: 'Are food and beverage options available at the venue?',
    a: 'Yes, the Chennai Trade Centre has food courts and vendors offering a variety of dining options during the event.',
  },
  {
    q: 'Can I bring my child to the expo?',
    a: 'No, Pharmac South is strictly a B2B exhibition for industry professionals, and children are not permitted inside the exhibition halls.',
  },
  {
    q: 'What should I carry to the expo?',
    a: 'Bring your entry pass, a government-issued photo ID, and business cards for networking. Comfortable footwear is recommended.',
  },
  {
    q: 'How much does an exhibition stall cost?',
    a: 'Shell Space is INR 11,500/- per sqm and Bare Space is INR 11,000/- per sqm (+ 18% GST). Eligible MSMEs may also apply for reimbursement under the Ministry of MSME PMS Scheme (subject to official government norms).',
  },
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
    date: 'March 27, 2026',
    author: 'Orbit Exhibitions',
    category: 'Industry Insights',
    tags: ['Contract Manufacturing', 'Nutraceutical', 'Pharma ROI', 'Networking'],
    summary: 'How a Hub-and-Spoke exhibition strategy pairs national mega-shows with focused South Indian hubs like Pharmac South for higher conversion rates and lower cost per lead.',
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
    date: 'March 18, 2026',
    author: 'Orbit Exhibitions',
    category: 'Schedule M & Compliance',
    tags: ['Schedule M', 'CDMO', 'Nutraceuticals', 'HVAC', 'QA/QC'],
    summary: 'Examining the three primary capital expenditure drivers in South India: revised Schedule M compliance, high-value CDMO specialization (Biologics, ADCs, Peptides), and science-backed Nutraceuticals.',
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
    date: 'June 18, 2025',
    author: 'Orbit Exhibitions',
    category: 'Industry Insights',
    tags: ['MSME', 'PMS Scheme', 'Reimbursement', 'Tamil Nadu'],
    summary: "How domestic MSME exhibitors have leveraged the Ministry of MSME's Procurement and Marketing Support (PMS) Scheme for stall rental reimbursement.",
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
    date: 'March 20, 2026',
    author: 'Orbit Exhibitions',
    category: 'Industry Insights',
    tags: ['Pharma Exhibitions', 'CPhI', 'P-MEC', 'Pharmac South'],
    summary: 'A strategic calendar overview spanning global platforms (CPhI Worldwide, ACHEMA, Pharmapack Europe, BIO) and South India’s dedicated pharma hub, Pharmac South.',
    content: [
      'Mapping your annual exhibition calendar balances global reach with focused regional sourcing. Global heavyweights include CPhI Worldwide, P-MEC India, ACHEMA, Pharmapack Europe, BIO International Convention, and CPhI Southeast Asia.',
      'For the Southern Indian pharma corridor (Tamil Nadu, Karnataka, Telangana, Andhra Pradesh, Kerala), Pharmac South in Chennai stands out as the dedicated Pharmaceutical, Nutraceutical, and Contract Manufacturing Exhibition supported by IDMA knowledge seminars.',
    ],
  },
  {
    id: 'blog-5',
    slug: 'media-coverage-highlights-pharmac-south-2025',
    title: 'Media Coverage Highlights from Pharmac South 2025',
    date: 'June 5, 2025',
    author: 'Orbit Exhibitions',
    category: 'Media Coverage',
    tags: ['Media Coverage', 'The Hindu', 'PharmaBiz', 'IDMA'],
    summary: 'Recap of Pharmac South 2025 print placement in The Hindu and 10 featured PharmaBiz reports covering CDSCO iCOeR, automation, and MSME growth.',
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
    date: 'July 15, 2024',
    author: 'Orbit Exhibitions',
    category: 'Media Coverage',
    tags: ['Media Coverage', 'PR Value', 'Times of India', 'Dinamalar'],
    summary: 'Comprehensive PR report for the 9th edition (2024): 8 print publications (₹38,71,960 PR value), 14 live TV channels, and 10 online news portals.',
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
    date: 'July 14, 2024',
    author: 'Orbit Exhibitions',
    category: 'Media Coverage',
    tags: ['Media Coverage', 'PR Value', '2023 Edition'],
    summary: 'Full recap of the 8th edition media impact: 13 print placements totaling ₹87,84,810 in PR value and 22 online publications.',
    content: [
      'Pharmac South 2023 recorded ₹87,84,810 in print PR value across The Times of India, The New Indian Express, Dinamalar, Dinamani, Malai Malar, Trinity Mirror, Rajasthan Pathrika, Sakshi, Vaartha, Andhra Jyothi, and Daily Thanthi.',
      '22 online publications including Pharma Biz India and Express News Asia highlighted the participation of 5,000+ business delegates.',
    ],
    pdfAttachment: '/assets/pdfs/media-coverage-2023.pdf',
  },
];
