import React from 'react';

export interface Service {
  id: number;
  slug: string;
  title: string;
  icon: React.ReactNode;
  /** One line, used on cards, the lobby board and meta descriptions. */
  description: string;
  /** Short scope words for the directory board. */
  features: string[];
  /** Opening paragraph on the service page. */
  intro: string;
  /** What the service covers, shown as a list on the service page. */
  scope: string[];
  /** Why buyers pick us for this service. Plain facts only. */
  strengths: string[];
  faq: { q: string; a: string }[];
  link: string;
}

const svg = (children: React.ReactNode) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const raw: Omit<Service, 'link'>[] = [
  {
    id: 1,
    slug: 'facility-management',
    title: 'Facility Management',
    icon: svg(<><rect x="4" y="2" width="16" height="20" /><path d="M12 22V12" /><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01M8 18h.01M16 18h.01" /></>),
    description: 'Maintenance, housekeeping and vendor work for your building, run by one team with one point of contact.',
    features: ['Maintenance', 'Operations', 'Vendors', 'Emergency response'],
    intro: 'We look after the day-to-day running of offices, institutions and commercial buildings. Your staff stop chasing electricians, plumbers and cleaning crews, because one YGE contact handles all of it and reports back to you.',
    scope: [
      'Building maintenance: HVAC, electrical and plumbing',
      'Day-to-day operations management',
      'Space management and planning',
      'Health and safety compliance',
      'Energy use monitoring',
      'Waste management',
      'Vendor management and coordination',
      '24/7 emergency response',
    ],
    strengths: ['ISO 9001:2015 certified', 'Scope set around your building and budget', 'An experienced team on the ground'],
    faq: [
      {
        q: 'What does facility management from YGE include?',
        a: 'Building maintenance (HVAC, electrical and plumbing), daily operations, space planning, health and safety compliance, energy monitoring, waste management, vendor coordination and 24/7 emergency response. You can contract the whole package or only the parts you need.',
      },
    ],
  },
  {
    id: 2,
    slug: 'general-order-supplies',
    title: 'General Order Supplies',
    icon: svg(<><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>),
    description: 'Bulk office, cleaning, safety and pantry supplies for offices and departments, delivered on schedule.',
    features: ['Office', 'Cleaning', 'PPE', 'Pantry'],
    intro: 'Departments, schools and companies order their recurring supplies from us in bulk: stationery, cleaning materials, safety gear and pantry stock. We can also source items to a specification you send us.',
    scope: [
      'Office supplies in bulk quantities',
      'Cleaning and maintenance supplies',
      'Safety equipment and PPE',
      'Pantry and kitchen supplies',
      'Stationery',
      'Custom orders to your specification',
      'Help with inventory planning',
      'Scheduled delivery',
    ],
    strengths: ['Bulk pricing', 'Registered on GeM for government buyers', 'Flexible payment terms'],
    faq: [
      {
        q: 'Can government departments order supplies from YGE through GeM?',
        a: 'Yes. Yuva Global Enterprises is registered on the Government e-Marketplace (GeM), so departments can place orders through the portal. Private buyers can order directly by phone, email or WhatsApp.',
      },
    ],
  },
  {
    id: 3,
    slug: 'security-services',
    title: 'Security Services',
    icon: svg(<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="m9 12 2 2 4-4" /></>),
    description: 'Trained guards, CCTV monitoring, access control and patrols for offices, sites and events.',
    features: ['Guards', 'CCTV', 'Access control', 'Patrols'],
    intro: 'We supply trained security guards and the systems that support them: CCTV, access control and patrol routes. Cover can run around the clock or only for the hours your site is open.',
    scope: [
      'Trained security guards',
      '24/7 surveillance and monitoring',
      'Access control systems',
      'CCTV installation and monitoring',
      'Emergency response teams',
      'Patrols and beat monitoring',
      'Event security',
      'Risk assessment',
    ],
    strengths: ['Licensed and trained staff', 'Cover available 24/7', 'Registered with the Labour Department'],
    faq: [
      {
        q: 'Does YGE provide security guards in Srinagar?',
        a: 'Yes. YGE provides trained security guards for offices, institutions, commercial sites and events in Srinagar, with CCTV monitoring, access control and patrols available alongside. Cover can be round the clock or for set hours.',
      },
    ],
  },
  {
    id: 4,
    slug: 'manpower-outsourcing',
    title: 'Manpower Outsourcing',
    icon: svg(<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>),
    description: 'Skilled and unskilled workers on contract, with payroll and compliance handled by us.',
    features: ['Skilled', 'Unskilled', 'Contract', 'Payroll'],
    intro: 'We place skilled and unskilled workers with you on temporary or long-term contracts. They stay on our payroll, and we handle the paperwork and labour compliance that comes with them.',
    scope: [
      'Skilled technical workers',
      'Unskilled labour',
      'Temporary and permanent staffing',
      'Payroll management',
      'Compliance and documentation',
      'Training for placed staff',
      'Performance monitoring',
      'Headcount that changes with your workload',
    ],
    strengths: ['Candidates screened before placement', 'Quick deployment', 'Registered with the Labour Department'],
    faq: [
      {
        q: 'Who handles payroll and compliance for outsourced staff?',
        a: 'YGE does. Workers we place stay on our payroll, and we take care of documentation and labour law compliance.',
      },
    ],
  },
  {
    id: 5,
    slug: 'hospitality-services',
    title: 'Hospitality Services',
    icon: svg(<><path d="M2 22h20M12 2v2M6 8V6a6 6 0 0 1 12 0v2M18 10v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6z" /><path d="M6 14h12" /></>),
    description: 'Front desk, housekeeping and service staff for hotels, guest houses and corporate events.',
    features: ['Front desk', 'Housekeeping', 'F&B staff', 'Events'],
    intro: 'Hotels, guest houses and offices hire our hospitality staff for reception, housekeeping and food service. We train them in guest service before they start.',
    scope: [
      'Front desk and reception',
      'Guest relations',
      'Concierge services',
      'Room service and housekeeping',
      'Food and beverage service',
      'Event hosting support',
      'Customer service training',
      'Regular quality checks',
    ],
    strengths: ['Staff trained in guest service', 'Flexible staffing levels', 'Regular quality checks'],
    faq: [
      {
        q: 'What hospitality staff can YGE provide?',
        a: 'Reception and front desk staff, guest relations, concierge, room service and housekeeping, food and beverage service, and hosts for events. Staffing can be permanent or for a season or single event.',
      },
    ],
  },
  {
    id: 6,
    slug: 'canteen-catering',
    title: 'Canteen & Catering',
    icon: svg(<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />),
    description: 'Staff canteens run day to day, plus catering for meetings and corporate events.',
    features: ['Canteens', 'Menus', 'Events', 'Hygiene'],
    intro: 'We run staff canteens and pantries for offices and institutions, and cater meetings and corporate events. Menus are planned with you, and kitchens follow FSSAI hygiene standards.',
    scope: [
      'Daily canteen operations',
      'Menu planning and nutrition advice',
      'Corporate event catering',
      'Food safety and hygiene',
      'Custom meal plans',
      'Vending machine services',
      'Pantry management',
      'Quality control',
    ],
    strengths: ['FSSAI certified', 'Menus planned with you', 'Competitive pricing'],
    faq: [
      {
        q: 'Is YGE catering FSSAI certified?',
        a: 'Yes. Our canteen and catering operations are FSSAI certified and follow its food safety and hygiene standards.',
      },
    ],
  },
  {
    id: 7,
    slug: 'infrastructural-facility',
    title: 'Infrastructural Facility Management',
    icon: svg(<><path d="M3 21h18" /><path d="M5 21V9l7-5 7 5v12" /><path d="M9 21v-6h6v6" /></>),
    description: 'Planned maintenance and repairs for building systems in large commercial and industrial sites.',
    features: ['HVAC', 'Electrical', 'Plumbing', 'Civil works'],
    intro: 'For large commercial and industrial sites we maintain the building systems themselves: HVAC, electrical, plumbing and civil works. Planned maintenance keeps breakdowns down, and we keep records of every asset we look after.',
    scope: [
      'Building systems management and automation',
      'Infrastructure maintenance and repairs',
      'Asset tracking',
      'Preventive maintenance schedules',
      '24/7 emergency response',
      'Energy efficiency work',
      'Lifecycle planning for equipment',
      'Technical documentation and reporting',
    ],
    strengths: ['Fewer breakdowns through planned maintenance', 'Longer equipment life', 'Written maintenance reports'],
    faq: [
      {
        q: 'What is the difference between facility management and infrastructural facility management?',
        a: 'Facility management covers the daily running of a building: cleaning, security, vendors and minor repairs. Infrastructural facility management is the engineering side: maintaining HVAC, electrical, plumbing and civil systems on large sites, with planned maintenance and asset records.',
      },
    ],
  },
  {
    id: 8,
    slug: 'it-support',
    title: 'IT Support & Technical Services',
    icon: svg(<><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /><polyline points="9 9 6 12 9 15" /><polyline points="15 9 18 12 15 15" /></>),
    description: 'Help desk, networks, hardware and annual maintenance contracts for offices.',
    features: ['Help desk', 'Networks', 'AMC', 'Backup'],
    intro: 'We keep office computers, networks and servers working. Support is on site or remote, and most clients take an annual maintenance contract (AMC) so problems are fixed before they stop work.',
    scope: [
      'Help desk and technical support, 24/7',
      'Network setup and management',
      'System installation and configuration',
      'Hardware and software troubleshooting',
      'Data backup and recovery',
      'Antivirus and security management',
      'IT infrastructure maintenance',
      'Remote and on-site support',
      'Annual maintenance contracts (AMC)',
      'Server management and monitoring',
      'Cloud setup and migration',
      'IT advice and planning',
    ],
    strengths: ['Certified IT technicians', 'Quick response times', 'On-site or remote'],
    faq: [
      {
        q: 'Does YGE offer annual maintenance contracts (AMC) for IT?',
        a: 'Yes. An AMC covers scheduled maintenance of your computers, network and servers, plus help desk and on-site visits when something breaks.',
      },
    ],
  },
  {
    id: 9,
    slug: 'admin-services',
    title: 'Administrative Services',
    icon: svg(<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><line x1="10" y1="9" x2="8" y2="9" /></>),
    description: 'Reception, data entry, records and mail handled by trained office staff.',
    features: ['Records', 'Data entry', 'Reception', 'Mail'],
    intro: 'Our office staff take on the routine paperwork: data entry, filing and archiving, reception, mail and appointments. Everything they handle stays confidential.',
    scope: [
      'Document management and archiving',
      'Data entry and processing',
      'Record keeping',
      'Office administration support',
      'Reception and front desk',
      'Mail and courier handling',
      'Appointment scheduling',
      'Database upkeep',
    ],
    strengths: ['Trained office staff', 'Confidential handling of records', 'Full-time or part-time cover'],
    faq: [
      {
        q: 'What administrative work can YGE take on?',
        a: 'Data entry, document management and archiving, record keeping, reception, mail and courier handling, appointment scheduling and database upkeep. Staff can work at your office full time or part time.',
      },
    ],
  },
  {
    id: 10,
    slug: 'mechanized-cleaning',
    title: 'Mechanized Cleaning & Housekeeping',
    icon: svg(<><path d="M3 21h18" /><path d="M12 3v10" /><path d="M7 21v-4a5 5 0 0 1 10 0v4" /><path d="M9 7h6" /></>),
    description: 'Machine floor scrubbing, deep cleaning, washrooms and daily housekeeping by trained crews.',
    features: ['Scrubbing', 'Deep cleaning', 'Washrooms', 'Waste'],
    intro: 'Our crews clean with floor scrubbers, polishers and carpet machines, which gets large floors done faster and cleaner than mops. We cover daily housekeeping as well as one-off deep cleans after construction or events.',
    scope: [
      'Floor scrubbing and polishing by machine',
      'Carpet and upholstery deep cleaning',
      'High-rise window cleaning',
      'Washroom sanitization',
      'Waste collection and disposal',
      'Deep cleaning and disinfection',
      'Facade cleaning',
      'Post-construction cleaning',
    ],
    strengths: ['Modern cleaning machines', 'Trained crews', 'Eco-friendly cleaning products'],
    faq: [
      {
        q: 'What is mechanized cleaning?',
        a: 'Mechanized cleaning uses machines such as floor scrubbers, polishers and carpet extractors in place of mops and brushes. It cleans large areas faster and more evenly, which suits offices, hospitals, malls and institutions.',
      },
    ],
  },
  {
    id: 11,
    slug: 'hr-recruitment',
    title: 'HR & Recruitment Services',
    icon: svg(<><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>),
    description: 'Hiring, onboarding, payroll and HR policy for organisations without a large HR team.',
    features: ['Hiring', 'Onboarding', 'Payroll', 'Compliance'],
    intro: 'We find, screen and onboard staff for you, then help run payroll, HR policy and labour law compliance afterwards. Most clients are organisations that need HR done properly but are too small for a full HR department.',
    scope: [
      'Recruitment from job description to offer',
      'Candidate sourcing',
      'Screening and assessment',
      'Interview scheduling',
      'Onboarding and orientation',
      'Payroll processing',
      'HR policy writing',
      'Performance review systems',
      'Staff training',
      'Labour law advice',
      'HR consulting',
      'Background verification',
    ],
    strengths: ['Experienced HR professionals', 'Quick turnaround on hiring', 'Confidential handling of candidate data'],
    faq: [
      {
        q: 'Can YGE handle recruitment from start to finish?',
        a: 'Yes. We write or refine the job description, source and screen candidates, run interviews with you, do background checks and onboard the person you choose. We can also run their payroll afterwards.',
      },
    ],
  },
  {
    id: 12,
    slug: 'event-management',
    title: 'Event Management',
    icon: svg(<><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /><path d="m9 16 2 2 4-4" /></>),
    description: 'Conferences, seminars, launches and staff events, planned and run on the day.',
    features: ['Venues', 'Catering', 'AV', 'On-site team'],
    intro: 'We plan and run corporate and social events in and around Srinagar: conferences, seminars, product launches and staff days. We book the venue and vendors, then manage everything on the day so you can host.',
    scope: [
      'Corporate event planning',
      'Conferences and seminars',
      'Product launches',
      'Team building days',
      'Social and cultural events',
      'Venue selection and booking',
      'Catering and hospitality',
      'Sound, lighting and AV',
    ],
    strengths: ['One team from planning to pack-down', 'Vendors booked and managed by us', 'A debrief after every event'],
    faq: [
      {
        q: 'What kind of events does YGE manage?',
        a: 'Conferences, seminars, product launches, team building days and social or cultural events. We handle venue booking, catering, sound and AV, and run the event on the day.',
      },
    ],
  },
  {
    id: 13,
    slug: 'pest-control',
    title: 'Beat Patrol & Pest Control',
    icon: svg(<><circle cx="12" cy="13" r="6" /><path d="M12 7V3M8 4l1.5 3M16 4l-1.5 3M6 13H2M22 13h-4M7 18l-3 2M17 18l3 2" /></>),
    description: 'Scheduled pest treatment and patrols that keep sites free of rodents, termites and insects.',
    features: ['Rodents', 'Termites', 'Fumigation', 'Patrols'],
    intro: 'We treat and monitor sites for rodents, termites and insects on a fixed schedule, using integrated pest management that keeps chemical use low. Regular patrols catch new activity early.',
    scope: [
      'Integrated pest management (IPM)',
      'Regular patrols and monitoring',
      'Rodent control',
      'Termite treatment',
      'Fumigation',
      'Preventive treatment schedules',
      'Eco-friendly treatments',
      'Compliance certificates',
    ],
    strengths: ['Certified technicians', 'Safe, low-chemical methods', 'Certificates for audits'],
    faq: [
      {
        q: 'Do you provide pest control certificates for audits?',
        a: 'Yes. After each treatment we issue a certificate you can file for health, food safety or building audits.',
      },
    ],
  },
  {
    id: 14,
    slug: 'corporate-gifting',
    title: 'Corporate Gifting',
    icon: svg(<><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13" /><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" /><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" /></>),
    description: 'Branded gifts, hampers and festival gifting for clients and staff, packed and delivered.',
    features: ['Branded', 'Hampers', 'Festivals', 'Awards'],
    intro: 'We put together gifts for clients and staff: branded merchandise, festival hampers and awards. Bulk orders are packed and delivered to one address or many.',
    scope: [
      'Custom gifts with your branding',
      'Gift hampers and baskets',
      'Branded merchandise',
      'Festival and occasion gifts',
      'Staff recognition and awards',
      'Client thank-you gifts',
      'Bulk order discounts',
      'Packing and delivery',
    ],
    strengths: ['Branding on most items', 'Bulk discounts', 'Delivered on the date you set'],
    faq: [
      {
        q: 'Can YGE brand corporate gifts with our logo?',
        a: 'Yes. Most items can carry your logo, and we handle packing and delivery for bulk orders, to one office or to many addresses.',
      },
    ],
  },
  {
    id: 15,
    slug: 'website-development',
    title: 'Website Design & Development',
    icon: svg(<><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /><path d="M7 8l-2 3 2 3" /><path d="M17 8l2 3-2 3" /><line x1="10" y1="14" x2="14" y2="7" /></>),
    description: 'Websites for local businesses and institutions: designed, built, optimised for search and maintained.',
    features: ['Design', 'Build', 'SEO', 'Upkeep'],
    intro: 'We design and build websites for businesses and institutions that need a proper presence online. Sites work on phones, are set up for search engines from day one, and we can maintain them after launch.',
    scope: [
      'Custom website design',
      'Mobile-friendly development',
      'Search engine optimisation (SEO)',
      'Content setup',
      'Hosting and domain setup',
      'Maintenance and updates',
    ],
    strengths: ['Built for phones first', 'SEO set up at launch', 'Ongoing maintenance available'],
    faq: [
      {
        q: 'Does YGE build websites for businesses in Kashmir?',
        a: 'Yes. We design and build websites for businesses and institutions, set up SEO at launch, and offer maintenance plans afterwards.',
      },
    ],
  },
];

export const services: Service[] = raw.map((s) => ({ ...s, link: `/services/${s.slug}` }));

export const getService = (slug: string) => {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
};

// Featured services for the home page
export const featuredServices: Service[] = ['facility-management', 'security-services', 'mechanized-cleaning', 'manpower-outsourcing', 'general-order-supplies', 'it-support'].map(getService);
