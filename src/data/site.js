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

/** Service labels from the footer column. Destinations point to /services until individual pages exist. */
export const footerServices = [
  { href: "/services", label: "Turnkey EPC Plants" },
  { href: "/services", label: "Design Consultancy" },
  { href: "/services", label: "Fabrication" },
  { href: "/services", label: "HVAC & Utilities" },
  { href: "/services", label: "Electrical & Automation" },
  { href: "/services", label: "Parts Supply" },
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
    "MechSmart Engineering (Pvt.) Limited is a Lahore-based EPC and turnkey engineering company providing plants, systems, equipment, and services to the food, dairy, beverage, chemical, pharmaceutical, and FMCG industries.",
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
  },
  {
    id: "design-consultancy",
    slug: "design-engineering-consultancy",
    image: "/images/company/about-blueprints.jpg",
    icon: "PenTool",
    title: "Design & Engineering Consultancy",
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
  },
  {
    id: "fabrication",
    slug: "fabrication-mechanical-works",
    image: "/images/company/services-hero.jpg",
    icon: "Hammer",
    title: "Fabrication & Mechanical Works",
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
    ],
  },
  {
    id: "hvac-utilities",
    slug: "hvac-utility-services",
    image: "/images/company/who-we-are-factory.jpg",
    icon: "Wind",
    title: "HVAC & Utility Services",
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
  },
  {
    id: "electrical-automation",
    slug: "electrical-automation-services",
    image: "/images/company/about-engineering.jpg",
    icon: "Zap",
    title: "Electrical & Automation Services",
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
  },
  {
    id: "parts-supply",
    slug: "technical-parts-supply",
    image: "/images/company/hero-industrial.jpg",
    icon: "Package",
    title: "Technical Parts Supply",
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
      image: "/images/company/hero-industrial.jpg",
      client: "PAChem Global",
      scope: "Full turnkey — process design to production startup",
      summary:
        "Complete greenfield plasticizer plant delivered end-to-end: process design, equipment fabrication, installation, commissioning, and stable production of DOP/DOTP plasticizers.",
    },
    {
      title: "DOTP Plant Reliability Upgrade",
      slug: "dotp-plant-reliability-upgrade",
      image: "/images/company/services-hero.jpg",
      client: "Quality Flavors (Pvt.) Ltd.",
      scope: "Process & mechanical modifications",
      summary:
        "Targeted process and mechanical upgrades to an operating DOTP plant to enhance reliability, throughput, and product consistency — executed without extended shutdowns.",
    },
    {
      title: "Milk Powder Plant Energy Conversion",
      slug: "milk-powder-plant-energy-conversion",
      image: "/images/company/who-we-are-factory.jpg",
      client: "Malmo Foods (Pvt.) Ltd.",
      scope: "Steam-to-thermal-oil conversion & evaporator efficiency improvement",
      summary:
        "Converted the plant's heating system from steam to thermal oil and upgraded evaporator performance, reducing energy cost per ton of powder and improving process stability.",
    },
    {
      title: "Ketchup Plant",
      slug: "ketchup-plant",
      image: "/images/company/about-engineering.jpg",
      client: "Shangrila Foods",
      scope: "Full turnkey execution",
      summary:
        "Complete ketchup processing plant delivered by our engineering team: process lines, SS tanks and vessels, utilities integration, installation, and commissioning through to stable production.",
    },
    {
      title: "Milk Powder Plant",
      slug: "milk-powder-plant-fauji-foods",
      image: "/images/company/about-blueprints.jpg",
      client: "Fauji Foods",
      scope: "Design, manufacturing, installation & commissioning",
      summary:
        "Powder plant project covering design, equipment manufacturing, site installation, and commissioning — including powder handling and utilities integration.",
    },
    {
      title: "Pasteurized Egg Plant",
      slug: "pasteurized-egg-plant",
      image: "/images/company/hero-industrial.jpg",
      client: "Batkhat / Frisian",
      scope: "Process plant installation & commissioning",
      summary:
        "Pasteurized egg processing plant including reception, pasteurization, CIP, and utilities — delivered by our engineering team from installation through commissioning.",
    },
    {
      title: "Chocolate Line Installation",
      slug: "chocolate-line-installation",
      image: "/images/company/services-hero.jpg",
      client: "English Biscuit Manufacturers (EBM), Hattar",
      scope: "Line installation & plant integration",
      summary:
        "Installation and integration of a chocolate production line into an operating biscuit plant — mechanical erection, utilities tie-ins, and coordination with ongoing production.",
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
    },
    {
      name: "Dairy",
      text: "Milk reception, pasteurization, flavored milk, evaporators, spray dryers, milk powder plants, cheese plants, and CIP systems.",
    },
    {
      name: "Chemicals & Plasticizers",
      text: "Complete DOP, DOTP, and TOTM plants; esterification process equipment; plant revamps and debottlenecking.",
    },
    {
      name: "Pharmaceuticals",
      text: "Clean utilities, HVAC, purified water systems support, and process equipment fabrication.",
    },
    {
      name: "FMCG & Manufacturing",
      text: "Production line installation, plant utilities, preventive maintenance programs, and energy efficiency projects.",
    },
    {
      name: "Oil, Gas & Energy",
      text: "Storage tanks, structural fabrication, piping works, and thermal systems.",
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
    { title: "Ownership", text: "We take responsibility for outcomes, not just tasks." },
    { title: "Engineering Integrity", text: "We design what works, not just what sells." },
    { title: "Transparency", text: "Clear scopes, honest schedules, controlled budgets." },
    { title: "Long-Term Partnership", text: "Our job doesn't end at handover; it starts there." },
  ],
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
    address: "Chungi Amir Sidhu, DHA Road, Main Street Chandrai, Lahore, Pakistan",
  },
  fabricationFacility: {
    label: "Fabrication Facility",
    address: "Plot# A-104, Mian Industrial Road, Industrial Estate, Peshawar, Pakistan",
  },
  phone: "+92 321 9193748",
  phoneHref: "tel:+923219193748",
  emails: ["hassan@mechsmarteng.com", "info@mechsmarteng.com"],
  hours: "Monday – Saturday, 9:00 AM – 6:00 PM (PKT)",
};

export const copyright = "© 2026 MechSmart Engineering (Pvt.) Limited. All Rights Reserved.";
