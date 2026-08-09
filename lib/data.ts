export const COMPANY = {
  name: "AS CAD Outsourcing",
  tagline: "The Precision of Engineering & The Art of Design",
  description:
    "Your trusted B2B CAD outsourcing partner for Architecture, Engineering, Construction, Manufacturing, and Interior Design firms worldwide.",
  founded: "2005",
  email: "info@ascadoutsourcing.com",
  phone: "+1 (800) 000-0000",
  address: "Global Delivery Center",
  stats: [
    { value: "500+", label: "Projects Delivered" },
    { value: "60%", label: "Cost Savings" },
    { value: "40+", label: "Countries Served" },
    { value: "98%", label: "Client Satisfaction" },
  ],
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES = [
  {
    id: "architectural",
    title: "Architectural Services",
    icon: "Building2",
    description:
      "Precise CAD drafting and documentation for architectural projects of every scale.",
    items: [
      "Architectural CAD Drafting",
      "Floor Plans",
      "Elevations & Sections",
      "Construction Documentation",
      "As-Built Drawings",
      "CAD Conversion",
    ],
    image: "/arch-services.png",
  },
  {
    id: "structural",
    title: "Structural Services",
    icon: "Layers",
    description:
      "Detailed structural drafting and steel detailing for robust engineering solutions.",
    items: [
      "Structural Drafting",
      "Steel Detailing",
      "Rebar Detailing",
      "Shop Drawings",
      "Fabrication Drawings",
    ],
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  },
  {
    id: "mep",
    title: "MEP Services",
    icon: "Zap",
    description:
      "Comprehensive mechanical, electrical, and plumbing design coordination.",
    items: [
      "Mechanical Drafting",
      "Electrical Drafting",
      "Plumbing Drafting",
      "HVAC Drafting",
      "MEP Coordination",
    ],
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&q=80",
  },
  {
    id: "bim",
    title: "BIM Services",
    icon: "Box",
    description:
      "Advanced BIM modeling and coordination for next-generation construction workflows.",
    items: [
      "BIM Modeling",
      "Revit Modeling",
      "Clash Detection",
      "BIM Coordination",
      "LOD Development",
      "Scan to BIM",
    ],
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  },
  {
    id: "cad-conversion",
    title: "CAD Conversion",
    icon: "RefreshCw",
    description:
      "Accurate conversion of any format into precise, editable CAD files.",
    items: [
      "PDF to CAD",
      "Paper to CAD",
      "Scan to CAD",
      "Image to CAD",
      "2D to 3D Conversion",
    ],
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    icon: "Settings",
    description:
      "Product design and manufacturing drafting for industrial and commercial clients.",
    items: [
      "SolidWorks Modeling",
      "Product Drafting",
      "Assembly Drawings",
      "Millwork Drafting",
      "Furniture Drafting",
    ],
    image:
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800&q=80",
  },
];

export const INDUSTRIES = [
  { label: "Architecture Firms", icon: "Building" },
  { label: "Construction Companies", icon: "HardHat" },
  { label: "Civil Engineering", icon: "MapPin" },
  { label: "Structural Engineering", icon: "Triangle" },
  { label: "MEP Consultants", icon: "Zap" },
  { label: "Manufacturing", icon: "Factory" },
  { label: "Interior Designers", icon: "Palette" },
  { label: "Real Estate Developers", icon: "Home" },
  { label: "Fabricators", icon: "Wrench" },
  { label: "Contractors", icon: "Hammer" },
];

export const SOFTWARE = [
  { name: "AutoCAD", logo: "/logos/autocad.svg" },
  { name: "Autodesk Revit", logo: "/logos/revit.svg" },
  { name: "SolidWorks", logo: "/logos/solidworks.svg" },
  { name: "Tekla Structures", logo: "/logos/tekla.svg" },
  { name: "SketchUp", logo: "/logos/sketchup.svg" },
  { name: "Navisworks", logo: "/logos/navisworks.svg" },
  { name: "3ds Max", logo: "/logos/3dsmax.svg" },
  { name: "Civil 3D", logo: "/logos/civil3d.svg" },
];

export const VALUE_PROPS = [
  {
    number: "01",
    title: "Up to 60% Cost Savings",
    description:
      "Dramatically reduce overhead by leveraging our expert offshore team without sacrificing quality.",
  },
  {
    number: "02",
    title: "Dedicated CAD Team",
    description:
      "A dedicated team of experienced drafters assigned exclusively to your projects.",
  },
  {
    number: "03",
    title: "Fast Turnaround",
    description:
      "Time-zone advantage ensures your projects progress while you sleep — 24/7 productivity.",
  },
  {
    number: "04",
    title: "Quality Assurance",
    description:
      "Rigorous multi-level QA process ensures every deliverable meets the highest standards.",
  },
  {
    number: "05",
    title: "NDA & Confidentiality",
    description:
      "Your intellectual property is protected with strict non-disclosure agreements on every project.",
  },
  {
    number: "06",
    title: "Scalable Resources",
    description:
      "Scale your team up or down based on project demand — no long-term commitments required.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Receive Requirements",
    description: "Share your project scope, drawings, and specifications with our team.",
  },
  {
    step: "02",
    title: "Review & Quote",
    description: "We analyze requirements and provide a detailed, transparent quote within 24 hours.",
  },
  {
    step: "03",
    title: "Project Kickoff",
    description: "Dedicated team assigned, timelines set, and communication channels established.",
  },
  {
    step: "04",
    title: "Drafting & Modeling",
    description: "Skilled drafters begin precision work using your preferred software and standards.",
  },
  {
    step: "05",
    title: "Internal QA",
    description: "Every drawing passes our rigorous multi-level quality assurance review.",
  },
  {
    step: "06",
    title: "Client Review",
    description: "You receive the first draft for review and feedback.",
  },
  {
    step: "07",
    title: "Revisions",
    description: "We incorporate your feedback with zero compromise on turnaround time.",
  },
  {
    step: "08",
    title: "Final Delivery",
    description: "Clean, organized deliverables in your required format — DWG, RVT, IFC, PDF.",
  },
];

export const PORTFOLIO_ITEMS = [
  {
    id: "residence-floor-plan",
    title: "Residence Working Drawings",
    category: "Architectural",
    description: "Complete set of working drawings for a luxury residence including floor plans, elevations, sections and construction details.",
    image: "/portfolio/res-wd-01.jpg",
    tags: ["AutoCAD", "Working Drawings", "Residential"],
  },
  {
    id: "residence-elevations",
    title: "Residential Elevations & Sections",
    category: "Architectural",
    description: "Detailed architectural elevations and cross-sections for residential construction documentation.",
    image: "/portfolio/res-wd-02.jpg",
    tags: ["AutoCAD", "Elevations", "Sections"],
  },
  {
    id: "residence-site-plan",
    title: "Site Plan & Layout",
    category: "Architectural",
    description: "Site layout plan with detailed dimensions, setbacks, and site annotations for residential project approval.",
    image: "/portfolio/res-wd-03.jpg",
    tags: ["AutoCAD", "Site Plan", "Layout"],
  },
  {
    id: "residence-construction-details",
    title: "Construction Detail Drawings",
    category: "Architectural",
    description: "Comprehensive construction detail drawings covering foundation, wall sections, and joinery specifications.",
    image: "/portfolio/res-wd-04.jpg",
    tags: ["AutoCAD", "Details", "Construction Docs"],
  },
  {
    id: "residence-structural-layout",
    title: "Structural Layout Plan",
    category: "Structural",
    description: "Structural framing and column layout plans coordinated with architectural drawings.",
    image: "/portfolio/res-wd-05.jpg",
    tags: ["AutoCAD", "Structural", "Framing"],
  },
  {
    id: "residence-roof-plan",
    title: "Roof Plan & Drainage",
    category: "Architectural",
    description: "Detailed roof plan with slope annotations, drainage layout, and material specifications.",
    image: "/portfolio/res-wd-06.jpg",
    tags: ["AutoCAD", "Roof Plan", "Drainage"],
  },
  {
    id: "residence-interior-layout",
    title: "Interior Layout & Furniture Plan",
    category: "Architectural",
    description: "Furniture layout plan with room dimensions, interior elevations and finish schedules.",
    image: "/portfolio/res-wd-07.jpg",
    tags: ["AutoCAD", "Interior", "Furniture Plan"],
  },
  {
    id: "residence-door-window",
    title: "Door & Window Schedule",
    category: "Architectural",
    description: "Complete door and window schedule with detailed jamb sections and hardware specifications.",
    image: "/portfolio/res-wd-08.jpg",
    tags: ["AutoCAD", "Schedules", "Details"],
  },
  {
    id: "residence-electrical-plan",
    title: "Electrical Layout Plan",
    category: "MEP",
    description: "Electrical point layout with lighting plan, power distribution and panel schedules.",
    image: "/portfolio/res-wd-09.jpg",
    tags: ["AutoCAD", "Electrical", "MEP"],
  },
  {
    id: "residence-plumbing-plan",
    title: "Plumbing & Drainage Plan",
    category: "MEP",
    description: "Detailed plumbing layout showing supply lines, drainage, fixtures and isometric drawings.",
    image: "/portfolio/res-wd-10.jpg",
    tags: ["AutoCAD", "Plumbing", "MEP"],
  },
];

export const DELIVERABLES = [
  "DWG Files",
  "RVT Files",
  "IFC Models",
  "PDF Drawings",
  "Shop Drawings",
  "Construction Documents",
  "Fabrication Drawings",
  "3D Models",
  "BIM Models",
];
