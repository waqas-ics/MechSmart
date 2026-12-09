/**
 * Site copy and contact details taken from MechSmart_Website_Content.md.
 * Do not add claims, stats, clients, or certifications that are not in that file.
 */

export const company = {
  legalName: "MechSmart Engineering (Pvt.) Limited",
  shortName: "MechSmart",
  tagline: "Turnkey Plants. Real Engineering.",
  footerAbout:
    "MechSmart Engineering (Pvt.) Limited is a Pakistan-based EPC and turnkey engineering company delivering complete process plants, fabrication, HVAC, and automation solutions to the food, dairy, chemical, and plasticizer industries worldwide.",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/industries", label: "Industries" },
  { href: "/contact", label: "Contact" },
];

export const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/industries", label: "Industries" },
  { href: "/contact", label: "Contact Us" },
];

/** Service links in the footer column pointing directly to each service detail route. */
export const footerServices = [
  {
    href: "/services/turnkey-plant-manufacturing",
    label: "Turnkey EPC Plants",
  },
  {
    href: "/services/design-engineering-consultancy",
    label: "Design Consultancy",
  },
  { href: "/services/fabrication-mechanical-works", label: "Fabrication" },
  { href: "/services/hvac-utility-services", label: "HVAC & Utilities" },
  {
    href: "/services/electrical-automation-services",
    label: "Electrical & Automation",
  },
  { href: "/services/technical-parts-supply", label: "Parts Supply" },
];

/**
 * Homepage hero copy from Section 1.1 of MechSmart_Website_Content.md.
 *
 * The content document proposes four counters (9+ years, 40+ projects,
 * 8+ industries, 12+ plants) but marks them as adjustable pending client
 * confirmation. Until confirmed, the hero shows capability highlights
 * instead of numerical claims. To publish confirmed stats later, replace
 * `heroHighlights` with a `heroStats` array of { value, suffix, label }
 * and render it in Hero.js.
 */
export const hero = {
  heading: "Turnkey Industrial Plants. Engineered, Built, Delivered.",
  supporting:
    "MechSmart Engineering designs, fabricates, installs, and commissions complete process plants for the food, dairy, chemical, and plasticizer industries — from concept to stable production, under one roof.",
  primaryCta: { href: "/contact", label: "Contact Us" },
  secondaryCta: { href: "/services", label: "Explore Our Services" },
  highlights: [
    "Process Design & Engineering",
    "In-House Fabrication",
    "Installation & Commissioning",
    "After-Sales Support",
  ],
};

export const whoWeAre = {
  subheading: "Who We Are",
  heading: "An Engineering & Technology Group for Process Industries",
  paragraphs: [
    "MechSmart Engineering (Pvt.) Limited is an EPC and turnkey engineering company providing plants, systems, equipment, and services to the food, dairy, beverage, chemical, pharmaceutical, and FMCG industries.",
    "Our multidisciplinary team covers the full project lifecycle: process design, mechanical and structural engineering, stainless steel fabrication, piping, electrical and automation, installation, commissioning, and after-sales support. Whether you need a complete greenfield plant, a production line expansion, or a plant revamp that improves reliability and energy efficiency, we take single-point responsibility from first drawing to first product.",
  ],
  cta: { href: "/about", label: "About MechSmart" },
};

/** Section 1.2 — Trusted Partner */
export const trustedPartner = {
  subheading: "Your Engineering Partner",
  heading: "Trusted by Manufacturers Across Pakistan and Beyond",
  content:
    "From plasticizer plants for international petrochemical groups to milk powder, ketchup, and pasteurized egg plants for leading food producers, MechSmart delivers projects that run reliably for years — on budget, on schedule, and to international standards. We serve clients across Pakistan, the Middle East, Bangladesh, and Africa.",
};

/** Section 1.4 — Excellence (icon boxes) */
export const excellence = {
  subheading: "Why Work With Us",
  heading: "Engineering Excellence at Every Stage",
  items: [
    {
      title: "Single-Point Responsibility",
      text: "One partner for design, fabrication, installation, and commissioning. No coordination gaps, no divided accountability.",
    },
    {
      title: "Proven Process Expertise",
      text: "Hands-on experience in DOP/DOTP/TOTM plasticizer plants, dairy and milk powder systems, spray dryers, and food processing lines.",
    },
    {
      title: "In-House Fabrication",
      text: "Food-grade SS tanks, mixing vessels, heat exchangers, thermal oil heaters, and structural steel built to specification in our own facilities.",
    },
    {
      title: "On-Time, On-Budget Delivery",
      text: "Disciplined project management with controlled budgets, vendor networks, and realistic schedules that we actually meet.",
    },
  ],
};

/**
 * Sections 1.5 + 3 — Services.
 * `excerpt` is the homepage card text (Section 1.5).
 * `detail` carries the full documented content from Section 3 for the
 * Services overview page; individual service pages are a later milestone.
 */
export const services = [
  {
    id: "epc-turnkey",
    slug: "turnkey-plant-manufacturing",
    image: "/images/company/hero-industrial.jpg",
    icon: "Factory",
    title: "Turnkey Plant Manufacturing (EPC)",
    metaDescription:
      "Turnkey EPC process plants from process design and SS fabrication to installation, commissioning, and operator training.",
    excerpt:
      "Complete process plants delivered from concept to commissioning: design, fabrication, erection, startup, and handover.",
    tagline: "One plant. One partner. One point of responsibility.",
    detail:
      "MechSmart delivers complete process plants on a turnkey EPC basis — engineering, procurement, and construction under a single contract. We handle process design, equipment specification, fabrication, civil interface coordination, mechanical and electrical installation, automation, commissioning, and operator training, then hand you a plant that is producing at rated capacity.",
    scopeHeading: "Scope includes",
    scope: [
      "Process design and mass/energy balances",
      "Detailed mechanical, piping, structural, and electrical engineering",
      "Equipment fabrication and procurement",
      "Erection and installation at site",
      "Commissioning, performance testing, and startup",
      "Documentation, training, and after-sales maintenance support",
    ],
    note: "Typical plants we deliver: plasticizer plants (DOP/DOTP/TOTM), milk powder and dairy plants, spray dryers and fluid bed dryers, ketchup and sauce plants, pasteurized egg plants, beverage and juice lines, and bakery/confectionery facilities.",
    relatedProjectSlugs: [
      "dop-dotp-plasticizer-plant",
      "ketchup-plant",
      "milk-powder-plant-fauji-foods",
    ],
    relatedIndustries: ["Food & Beverage", "Dairy", "Chemicals & Plasticizers"],
  },
  {
    id: "design-consultancy",
    slug: "design-engineering-consultancy",
    image: "/images/company/about-blueprints.jpg",
    icon: "PenTool",
    title: "Design & Engineering Consultancy",
    metaDescription:
      "Plant layout, PFDs/P&IDs, machine sizing, fabrication drawings, heat transfer design, and debottlenecking studies.",
    excerpt:
      "Plant design, machine design, process engineering, and manufacturing drawings backed by real commissioning experience.",
    detail:
      "Good plants start on paper. Our consultancy team provides process and mechanical design services backed by real fabrication and commissioning experience — so our drawings are buildable, our specifications are practical, and our designs account for how plants actually run.",
    scopeHeading: "Services",
    scope: [
      "Plant layout and process design (PFDs, P&IDs)",
      "Machine design and equipment sizing",
      "Manufacturing and fabrication drawings",
      "Heat transfer system design (steam, thermal oil, chilled water)",
      "Feasibility studies and CAPEX estimation",
      "Plant revamp, retrofit, and debottlenecking studies",
    ],
    note: "Beyond new plants, we specialize in making existing plants perform — energy conversions (steam to thermal oil), evaporator efficiency upgrades, debottlenecking, preventive maintenance programs, and reliability improvements that have reduced clients' maintenance costs by up to 30%.",
    relatedProjectSlugs: [
      "dop-dotp-plasticizer-plant",
      "dotp-plant-reliability-upgrade",
      "milk-powder-plant-fauji-foods",
    ],
    relatedIndustries: ["Chemicals & Plasticizers", "Dairy", "Food & Beverage"],
  },
  {
    id: "fabrication",
    slug: "fabrication-mechanical-works",
    image: "/images/company/services-hero.jpg",
    icon: "Hammer",
    title: "Fabrication & Mechanical Works",
    metaDescription:
      "In-house fabrication of SS food-grade tanks, mixing vessels, heat exchangers, thermal oil heaters, piping, and steelwork.",
    excerpt:
      "Storage tanks, processing machinery, heat exchangers, thermal oil heaters, pipeline works, and structural fabrication.",
    detail:
      "Our fabrication capability is the backbone of our turnkey delivery. We manufacture process equipment and structures to client specifications or our own designs, in carbon steel and food-grade stainless steel.",
    scopeHeading: "We fabricate",
    scope: [
      "Storage tanks and silos",
      "SS food-grade tanks, mixing vessels, and balance tanks",
      "Heat exchangers and thermal oil heaters",
      "Powder handling systems",
      "Processing machinery and custom equipment",
      "Pipeline works and process piping (steam, hot water, chilled water, product lines)",
      "Structural steel fabrication and erection",
      "CIP systems — tanks, skids, and dosing",
      "Spray dryers and continuous fluid bed dryers",
    ],
    note: "Fabrication to approved drawings in carbon steel and food-grade SS 304/316L, with material traceability, weld quality inspection, hydrostatic testing, and hygienic finishes. Our team has designed and built spray dryers, corn dryers, silage packing machines, and complete DOP/DOTP process equipment now running in commercial production.",
    relatedProjectSlugs: [
      "ketchup-plant",
      "milk-powder-plant-fauji-foods",
      "milk-powder-plant-energy-conversion",
    ],
    relatedIndustries: ["Food & Beverage", "Dairy", "Oil, Gas & Energy"],
  },
  {
    id: "hvac-utilities",
    slug: "hvac-utility-services",
    image: "/images/company/who-we-are-factory.jpg",
    icon: "Wind",
    title: "HVAC & Utility Services",
    metaDescription:
      "Industrial HVAC, refrigeration, boilers, thermal oil, chilled water, and compressed air systems engineered and installed.",
    excerpt:
      "Air conditioning, refrigeration, ventilation systems, steam, hot water, chilled water, and compressed air — designed and installed.",
    detail:
      "A plant is only as reliable as its utilities. We design, supply, install, and maintain complete industrial HVAC and utility systems.",
    scopeHeading: "Services",
    scope: [
      "Industrial air conditioning and refrigeration",
      "Ventilation design and fabrication",
      "Chilled water systems and cold rooms",
      "Steam generation and distribution (boilers, PRS, condensate recovery)",
      "Hot water and thermal oil systems",
      "Compressed air systems",
      "Utility room design, integration, and energy optimization",
    ],
    relatedProjectSlugs: [
      "milk-powder-plant-energy-conversion",
      "pasteurized-egg-plant",
      "chocolate-line-installation",
    ],
    relatedIndustries: ["Dairy", "Pharmaceuticals", "FMCG & Manufacturing"],
  },
  {
    id: "electrical-automation",
    slug: "electrical-automation-services",
    image: "/images/company/control-room.jpg",
    icon: "Zap",
    title: "Electrical & Automation Services",
    metaDescription:
      "Electrical control panels, plant automation integration, PLC instrumentation specs, and industrial solar solutions.",
    excerpt:
      "Control panels, plant automation, instrumentation, and solar energy solutions for industrial facilities.",
    detail:
      "We integrate the electrical and control backbone of your plant so that mechanical, electrical, and automation systems work as one.",
    scopeHeading: "Services",
    scope: [
      "Electrical panels and distribution boards",
      "Plant automation and control system integration",
      "Instrumentation and functional descriptions for PLC programming",
      "Solar energy solutions for industrial facilities",
    ],
    relatedIndustries: [
      "Food & Beverage",
      "Chemicals & Plasticizers",
      "FMCG & Manufacturing",
    ],
  },
  {
    id: "parts-supply",
    slug: "technical-parts-supply",
    image: "/images/company/pipe-stack.jpg",
    icon: "Package",
    title: "Technical Parts Supply",
    metaDescription:
      "Specification-verified industrial valves, pumps, pressure/temperature gauges, and process equipment spare parts.",
    excerpt:
      "Valves, pumps, gauges, and machine parts sourced and supplied to keep your plant running.",
    detail:
      "Downtime is expensive. We source and supply quality technical parts with correct specifications, so your maintenance team gets what the plant actually needs.",
    scopeHeading: "Supply range",
    scope: [
      "Industrial valves",
      "Pumps",
      "Pressure and temperature gauges",
      "Machine parts and spares for process equipment",
    ],
    relatedIndustries: ["FMCG & Manufacturing", "Food & Beverage", "Dairy"],
  },
];

/** Section 1.6 — How We Deliver (process steps) */
export const process = {
  subheading: "How We Deliver",
  heading: "A Proven Project Execution Process",
  steps: [
    "Feasibility, process design & detailed engineering",
    "In-house fabrication & quality-controlled procurement",
    "Site installation, piping, electrical & automation",
    "Commissioning, performance testing & handover with training",
  ],
  supportText: "Need help scoping your project?",
};

/**
 * Section 4 — Projects / case studies.
 * Framing follows the document: delivered by MechSmart's engineering
 * team. Client names should be re-confirmed for publication rights
 * before launch.
 */
export const projects = {
  subheading: "Our Track Record",
  heading: "Projects That Prove Our Capability",
  intro: "Selected projects delivered by MechSmart's engineering team.",
  items: [
    {
      title: "DOP/DOTP Plasticizer Plant",
      slug: "dop-dotp-plasticizer-plant",
      image: "/images/company/industrial-pipes.jpg",
      client: "PAChem Global",
      industry: "Chemicals & Plasticizers",
      scope: "Full turnkey — process design to production startup",
      metaDescription:
        "Turnkey DOP/DOTP plasticizer plant for PAChem Global: process design, fabrication, installation, and commissioning.",
      summary:
        "Complete greenfield plasticizer plant delivered end-to-end: process design, equipment fabrication, installation, commissioning, and stable production of DOP/DOTP plasticizers.",
      scopeItems: [
        "Process design",
        "Equipment fabrication",
        "Installation",
        "Commissioning",
        "Stable production of DOP/DOTP plasticizers",
        "Single-point EPC responsibility from first drawing to first drum",
      ],
      relatedServiceSlugs: [
        "turnkey-plant-manufacturing",
        "design-engineering-consultancy",
        "fabrication-mechanical-works",
      ],
    },
    {
      title: "DOTP Plant Reliability Upgrade",
      slug: "dotp-plant-reliability-upgrade",
      image: "/images/company/services-hero.jpg",
      client: "Quality Flavors (Pvt.) Ltd.",
      industry: "Chemicals & Plasticizers",
      scope: "Process & mechanical modifications",
      metaDescription:
        "Process and mechanical upgrades for Quality Flavors' operating DOTP plant to improve reliability and throughput.",
      summary:
        "Targeted process and mechanical upgrades to an operating DOTP plant to enhance reliability, throughput, and product consistency — executed without extended shutdowns.",
      scopeItems: [
        "Process modifications",
        "Mechanical modifications",
        "Improved plant reliability",
        "Improved throughput",
        "Improved product consistency",
        "Execution without extended shutdowns",
      ],
      relatedServiceSlugs: [
        "design-engineering-consultancy",
        "fabrication-mechanical-works",
      ],
    },
    {
      title: "Milk Powder Plant Energy Conversion",
      slug: "milk-powder-plant-energy-conversion",
      image: "/images/company/who-we-are-factory.jpg",
      client: "Malmo Foods (Pvt.) Ltd.",
      industry: "Dairy",
      scope:
        "Steam-to-thermal-oil conversion & evaporator efficiency improvement",
      metaDescription:
        "Steam-to-thermal-oil heating conversion and evaporator upgrade for Malmo Foods' milk powder plant.",
      summary:
        "Converted the plant's heating system from steam to thermal oil and upgraded evaporator performance, reducing energy cost per ton of powder and improving process stability.",
      scopeItems: [
        "Steam-to-thermal-oil heating conversion",
        "Evaporator performance upgrade",
        "Reduced energy cost per ton of powder",
        "Improved process stability",
      ],
      relatedServiceSlugs: [
        "hvac-utility-services",
        "fabrication-mechanical-works",
        "design-engineering-consultancy",
      ],
    },
    {
      title: "Ketchup Plant",
      slug: "ketchup-plant",
      image: "/images/company/about-engineering.jpg",
      client: "Shangrila Foods",
      industry: "Food & Beverage",
      scope: "Full turnkey execution",
      metaDescription:
        "Turnkey ketchup processing plant for Shangrila Foods: process lines, SS vessels, utilities, and commissioning.",
      summary:
        "Complete ketchup processing plant delivered by our engineering team: process lines, SS tanks and vessels, utilities integration, installation, and commissioning through to stable production.",
      scopeItems: [
        "Process lines",
        "Stainless steel tanks and vessels",
        "Utilities integration",
        "Installation",
        "Commissioning through to stable production",
      ],
      relatedServiceSlugs: [
        "turnkey-plant-manufacturing",
        "fabrication-mechanical-works",
        "hvac-utility-services",
      ],
    },
    {
      title: "Milk Powder Plant",
      slug: "milk-powder-plant-fauji-foods",
      image: "/images/company/about-blueprints.jpg",
      client: "Fauji Foods",
      industry: "Dairy",
      scope: "Design, manufacturing, installation & commissioning",
      metaDescription:
        "Milk powder plant project for Fauji Foods covering design, equipment manufacturing, installation, and commissioning.",
      summary:
        "Powder plant project covering design, equipment manufacturing, site installation, and commissioning — including powder handling and utilities integration.",
      scopeItems: [
        "Design",
        "Equipment manufacturing",
        "Site installation",
        "Commissioning",
        "Powder handling",
        "Utilities integration",
      ],
      relatedServiceSlugs: [
        "turnkey-plant-manufacturing",
        "design-engineering-consultancy",
        "fabrication-mechanical-works",
      ],
    },
    {
      title: "Pasteurized Egg Plant",
      slug: "pasteurized-egg-plant",
      image: "/images/company/hero-industrial.jpg",
      client: "Batkhat / Frisian",
      industry: "Food & Beverage",
      scope: "Process plant installation & commissioning",
      metaDescription:
        "Pasteurized egg processing plant installation and commissioning including reception, pasteurization, CIP, and utilities.",
      summary:
        "Pasteurized egg processing plant including reception, pasteurization, CIP, and utilities — delivered by our engineering team from installation through commissioning.",
      scopeItems: [
        "Reception",
        "Pasteurization",
        "CIP",
        "Utilities",
        "Installation",
        "Commissioning",
      ],
      relatedServiceSlugs: [
        "turnkey-plant-manufacturing",
        "hvac-utility-services",
      ],
    },
    {
      title: "Chocolate Line Installation",
      slug: "chocolate-line-installation",
      image: "/images/company/pipe-stack.jpg",
      client: "English Biscuit Manufacturers (EBM), Hattar",
      industry: "Food & Beverage",
      scope: "Line installation & plant integration",
      metaDescription:
        "Chocolate production line mechanical erection, utilities tie-ins, and integration at EBM Hattar.",
      summary:
        "Installation and integration of a chocolate production line into an operating biscuit plant — mechanical erection, utilities tie-ins, and coordination with ongoing production.",
      scopeItems: [
        "Mechanical erection",
        "Utilities tie-ins",
        "Integration into an operating biscuit plant",
        "Coordination with ongoing production",
      ],
      relatedServiceSlugs: [
        "fabrication-mechanical-works",
        "hvac-utility-services",
      ],
    },
  ],
  cta: { href: "/projects", label: "View All Projects" },
};

/** Section 1.5 industries note + Section 5 — Industries We Serve */
export const industries = {
  subheading: "Industries We Serve",
  heading: "Deep Process Knowledge Across Industrial Sectors",
  intro:
    "Every industry has its own process logic, hygiene standards, and failure modes. We've worked deep inside these sectors — not just as contractors, but as the engineers responsible for keeping their plants running.",
  items: [
    {
      name: "Food & Beverage",
      text: "Ketchup and sauce plants, chocolate lines, juice and beverage lines, bakery and confectionery plants, fryer lines, and pasteurized egg processing.",
      relatedServiceSlugs: [
        "turnkey-plant-manufacturing",
        "fabrication-mechanical-works",
      ],
    },
    {
      name: "Dairy",
      text: "Milk reception, pasteurization, flavored milk, evaporators, spray dryers, milk powder plants, cheese plants, and CIP systems.",
      relatedServiceSlugs: [
        "turnkey-plant-manufacturing",
        "hvac-utility-services",
      ],
    },
    {
      name: "Chemicals & Plasticizers",
      text: "Complete DOP, DOTP, and TOTM plants; esterification process equipment; plant revamps and debottlenecking.",
      relatedServiceSlugs: [
        "turnkey-plant-manufacturing",
        "design-engineering-consultancy",
      ],
    },
    {
      name: "Pharmaceuticals",
      text: "Clean utilities, HVAC, purified water systems support, and process equipment fabrication.",
      relatedServiceSlugs: [
        "hvac-utility-services",
        "fabrication-mechanical-works",
      ],
    },
    {
      name: "FMCG & Manufacturing",
      text: "Production line installation, plant utilities, preventive maintenance programs, and energy efficiency projects.",
      relatedServiceSlugs: [
        "electrical-automation-services",
        "technical-parts-supply",
      ],
    },
    {
      name: "Oil, Gas & Energy",
      text: "Storage tanks, structural fabrication, piping works, and thermal systems.",
      relatedServiceSlugs: [
        "fabrication-mechanical-works",
        "hvac-utility-services",
      ],
    },
  ],
  cta: { href: "/industries", label: "Explore Industries" },
};

/** Section 1.8 — Our Clients (sector fallback per the document) */
export const clientSectors = {
  subheading: "Our Clients",
  heading: "Industry Leaders Who Trust MechSmart",
  sectors: ["Petrochemicals", "Dairy", "Food & Beverage", "FMCG", "Chemicals"],
};

/** Section 1.9 — Customized Quote CTA */
export const quoteCta = {
  subheading: "Start Your Project",
  heading: "Get a Customized Proposal for Your Plant",
  cta: { href: "/contact", label: "Contact Us" },
};

/** Section 1.10 — Newsletter (capture backend pending client decision) */
export const newsletter = {
  heading: "Insights from the Plant Floor",
  content:
    "Subscribe for practical updates on plant engineering, energy efficiency, and process technology.",
};

/** Section 2 — About Us page */
export const about = {
  intro: [
    "MechSmart Engineering (Pvt.) Limited is an industrial EPC and turnkey engineering company headquartered in Lahore, Pakistan. We provide complete plants, systems, equipment, and services to the food, dairy, beverage, chemical, plasticizer, pharmaceutical, and FMCG industries — serving clients across Pakistan, the Middle East, Bangladesh, and Africa.",
    "We were founded on a simple observation: most industrial projects in our region fail not because of technology, but because of fragmented execution — one company designs, another fabricates, a third installs, and nobody owns the result. MechSmart was built to close that gap. We take single-point responsibility for the entire project lifecycle, from process design and detailed engineering through fabrication, installation, commissioning, and stable production.",
  ],
  experienceHeading: "Our Experience",
  experienceIntro:
    "Our leadership team brings nearly a decade of hands-on experience across some of the most demanding process industries:",
  experience: [
    {
      area: "Plasticizer plants (DOP / DOTP / TOTM)",
      text: "Complete turnkey plants delivered from process design to production startup, including plants for international petrochemical groups, plus reliability and debottlenecking upgrades to existing plants.",
    },
    {
      area: "Dairy & milk powder",
      text: "Milk reception, pasteurization, evaporators, spray dryers, fluid bed dryers, CIP systems, and steam-to-thermal-oil conversions that cut energy costs.",
    },
    {
      area: "Food & beverage",
      text: "Ketchup plants, chocolate lines, pasteurized egg plants, juice and flavored milk lines, bakery and sweets facilities — turnkey, from civil interface to first product.",
    },
    {
      area: "Utilities & HVACR",
      text: "Boilers, chillers, thermal oil heaters, steam and condensate systems, compressed air, chilled water, and industrial ventilation.",
    },
  ],
  mission: {
    heading: "Mission",
    text: "To deliver process plants and engineering solutions that run reliably for decades — built to international standards, delivered on time, and supported for life.",
  },
  vision: {
    heading: "Vision",
    text: "To become the region's most trusted turnkey engineering partner for the food, dairy, and chemical process industries — the company manufacturers call first.",
  },
  valuesHeading: "Our Values",
  values: [
    {
      title: "Ownership",
      text: "We take responsibility for outcomes, not just tasks.",
    },
    {
      title: "Engineering Integrity",
      text: "We design what works, not just what sells.",
    },
    {
      title: "Transparency",
      text: "Clear scopes, honest schedules, controlled budgets.",
    },
    {
      title: "Long-Term Partnership",
      text: "Our job doesn't end at handover; it starts there.",
    },
  ],
  stats: [
    { value: "9+", label: "Years of Engineering Experience" },
    { value: "40+", label: "Projects Delivered" },
    { value: "12+", label: "Turnkey Plants Commissioned" },
    { value: "8+", label: "Industries Served" },
  ],
  leadershipHeading: "Engineering Leadership You Can Rely On",
  founder: {
    name: "Engr. Hassan Sher",
    role: "Founder & Chief Executive",
    credentials: "BEng Mechanical Engineering — UET Lahore",
    bio: "A mechanical engineering graduate of UET Lahore with nearly a decade of experience across FMCG, dairy, chemical, and plasticizer manufacturing, Hassan has led EPC and turnkey projects from first design sketch through commissioning and stable production. His career spans plant maintenance leadership, capital project engineering, and full turnkey delivery — including complete DOP/DOTP/TOTM plants, spray dryers and fluid bed dryers, milk powder plants, and food processing lines for some of Pakistan's leading manufacturers.",
    expertise: [
      "EPC / turnkey project management across food, dairy & chemical sectors",
      "DOP / DOTP / TOTM plant design & commissioning",
      "Dairy & powder processing — evaporators, spray dryers, CIP",
      "HVACR & utilities — steam, thermal oil, chilled water, compressed air",
      "Preventive maintenance & plant reliability programs",
    ],
  },
  cta: { href: "/contact", label: "Contact Us" },
};

/** Section 6 — Contact page */
export const contactPage = {
  heading: "Let's Talk About Your Project",
  intro:
    "Whether you're planning a new plant, expanding a line, or fixing a plant that isn't performing — tell us what you're trying to achieve, and we'll respond with a practical way to get there.",
  formHeading: "Send Us Your Requirements",
  submitLabel: "Send Inquiry",
  fallbackNote:
    "This form opens your email client with the inquiry pre-filled. For direct server-side delivery, an email provider integration is planned.",
};

export const contact = {
  headOffice: {
    label: "Head Office",
    address:
      "Chungi Amir Sidhu, DHA Road, Main Street Chandrai, Lahore, Pakistan",
  },
  fabricationFacility: {
    label: "Fabrication Facility",
    address:
      "Chungi Amir Sidhu, DHA Road, Main Street Chandrai, Lahore, Pakistan",
  },
  phone: "+92 321 9193748",
  phoneHref: "tel:+923219193748",
  emails: ["hassan@mechsmarteng.com", "info@mechsmarteng.com"],
  hours: "Monday – Saturday, 9:00 AM – 6:00 PM (PKT)",
};

/** Section 3 FAQ — services page */
export const servicesFaq = {
  heading: "Common Questions",
  items: [
    {
      question: "What does EPC turnkey delivery mean?",
      answer:
        "MechSmart takes single-point responsibility for your project — from process design and engineering consultancy through equipment fabrication, site installation, utilities integration, automation, and commissioning to stable production. You deal with one engineering partner instead of coordinating multiple contractors.",
    },
    {
      question: "Which industries does MechSmart serve?",
      answer:
        "Food & Beverage, Dairy, Chemicals & Plasticizers, Pharmaceuticals, FMCG & Manufacturing, and Oil, Gas & Energy.",
    },
    {
      question: "Do you work outside Pakistan?",
      answer:
        "Yes. In addition to projects across Pakistan, MechSmart has delivered work in the Middle East, Bangladesh, and Africa.",
    },
    {
      question: "Where are your facilities located?",
      answer:
        "Our head office and fabrication facility are both located in Lahore, Pakistan. Engineering, fabrication, erection, and site works are coordinated from the same facility.",
    },
    {
      question: "What does a typical project process look like?",
      answer:
        "Every engagement follows the same lifecycle: feasibility and process design, detailed engineering and equipment selection, fabrication and supply, site installation and utilities tie-ins, then commissioning through to stable production — with after-sales support available for existing plants.",
    },
  ],
};

export const copyright =
  "© 2026 MechSmart Engineering (Pvt.) Limited. All Rights Reserved.";
