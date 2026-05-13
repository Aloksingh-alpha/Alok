import { Service, NavItem, Project } from "./types";

export const SERVICES: Service[] = [
  {
    id: "ai-agents",
    title: "AI Agent Ecosystems",
    description: "Custom-built autonomous agents that handle your operations, sales, and support 24/7 with zero latency.",
    icon: "Bot",
    category: "AI",
    features: ["Natural Language Processing", "Autonomous Task Execution", "Memory-Persistent Agents"],
    pricing: {
      starter: "$2,500",
      professional: "$7,500",
      enterprise: "Custom"
    },
    technologies: ["OpenAI", "Gemini", "LangChain", "Pinecone", "Python"],
    faqs: [
      { q: "How long does deployment take?", a: "Standard agents are deployed within 2-3 weeks." },
      { q: "Can they integrate with my CRM?", a: "Yes, we support all major CRMs like Salesforce and HubSpot." }
    ]
  },
  {
    id: "web-dev",
    title: "Next-Gen Web Apps",
    description: "High-performance, cinematic web experiences built with Next.js and high-frequency animations.",
    icon: "Layout",
    category: "Development",
    features: ["SEO Optimized", "Edge Runtime Deployment", "Responsive Fluidity"],
    pricing: {
      starter: "$4,000",
      professional: "$10,000",
      enterprise: "Custom"
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    faqs: [
      { q: "Do you use templates?", a: "Never. Every project is built from raw code for maximum performance." },
      { q: "Is the site SEO friendly?", a: "We target 95+ Lighthouse scores for all SEO metrics." }
    ]
  },
  {
    id: "branding",
    title: "Futuristic Branding",
    description: "Visual identities that resonate with the digital-first era and future-proof your brand presence.",
    icon: "Zap",
    category: "Design",
    features: ["Logo Design", "Design Systems", "Motion Brand Assets"],
    pricing: {
      starter: "$3,000",
      professional: "$8,000",
      enterprise: "Custom"
    },
    technologies: ["Figma", "Adobe CC", "Blender", "After Effects"],
    faqs: [
      { q: "What's in the brand book?", a: "Typography, color theory, usage guidelines, and motion principles." }
    ]
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    description: "Data-driven growth strategies powered by AI to dominate search results and social landscapes.",
    icon: "Search",
    category: "Marketing",
    features: ["AI-Driven SEO", "Conversion Optimization", "Smart Campaign Management"],
    pricing: {
      starter: "$2,000/mo",
      professional: "$5,000/mo",
      enterprise: "Custom"
    },
    technologies: ["Google Ads", "Meta Ads", "Ahrefs", "HubSpot"],
    faqs: [
      { q: "How do you track results?", a: "Real-time dashboards showing conversion, ROAS, and CAC." }
    ]
  },
  {
    id: "ui-ux",
    title: "Elite UI/UX Design",
    description: "Breathtaking interfaces that blend aesthetics with technical precision for maximum engagement.",
    icon: "PenTool",
    category: "Design",
    features: ["Prototyping", "User Behavior Analysis", "Cinematic Animations"],
    pricing: {
      starter: "$3,500",
      professional: "$9,000",
      enterprise: "Custom"
    },
    technologies: ["Framer", "Figma", "Principle", "Spline"],
    faqs: [
      { q: "Do you provide Figma files?", a: "Absolutely. Full source files and design systems are included." }
    ]
  },
  {
    id: "automation",
    title: "SaaS Automation",
    description: "Streamline complex business processes through intelligent neural workflows and API orchestration.",
    icon: "Cpu",
    category: "AI",
    features: ["Neural Workflows", "API Integration", "Process Mining"],
    pricing: {
      starter: "$3,000",
      professional: "$12,000",
      enterprise: "Custom"
    },
    technologies: ["Make.com", "Zapier", "Node.js", "Python"],
    faqs: [
      { q: "Can you automate legacy software?", a: "Yes, through custom API wrappers and RPA where necessary." }
    ]
  },
  {
    id: "content",
    title: "Visual Assets",
    description: "High-end 3D renders, banners, and digital assets crafted to elevate your brand storytelling.",
    icon: "Image",
    category: "Design",
    features: ["3D Renders", "Social Kits", "Premium Banners"],
    pricing: {
      starter: "$1,500",
      professional: "$4,500",
      enterprise: "Custom"
    },
    technologies: ["Cinema 4D", "Redshift", "Photoshop", "Lightroom"],
    faqs: [
      { q: "What is the turnaround?", a: "High-end renders usually take 4-7 business days." }
    ]
  }
];

export const NAV_ITEMS: NavItem[] = [
  { title: "Services", href: "/services" },
  { title: "Portfolio", href: "/portfolio" },
  { title: "Pulse Portal", href: "/dashboard" },
  { title: "Free Audit", href: "/free-audit" },
  { title: "Proposal Engine", href: "/proposal" }
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Nebula AI Dashboard",
    category: "AI-Development",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    client: "Nebula Systems",
    year: "2026",
    challenge: "Managing million-point data streams in real-time was causing UI lag and user fatigue.",
    solution: "We implemented an edge-computed visualization layer and an AI agent to pre-summarize critical alerts.",
    metrics: ["40ms Latency", "92% Efficiency Gain"],
    tags: ["Next.js", "AI Agent", "Tailwind"]
  },
  {
    id: "2",
    title: "Astra Finance",
    category: "Website-Development",
    imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop",
    client: "Astra Corp",
    year: "2025",
    challenge: "High checkout abandonment due to slow legacy infrastructure.",
    solution: "A complete rebuild on Next.js with edge functions and cinematic transitions for better perceived performance.",
    metrics: ["14% Conversion Lift", "0.4s LCP"],
    tags: ["Next.js", "PostgreSQL", "Fintech"]
  },
  {
    id: "3",
    title: "Vogue AI",
    category: "Branding",
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2670&auto=format&fit=crop",
    client: "Vogue Global",
    year: "2026",
    challenge: "Traditional fashion assets felt static and disconnected from Gen-Z audiences.",
    solution: "A dynamic AI-generated visual identity that shifts according to seasonal trends.",
    metrics: ["400% Social Growth"],
    tags: ["Generative AI", "Blender", "Design System"]
  },
  {
    id: "4",
    title: "Chef Automate",
    category: "AI-Development",
    imageUrl: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2670&auto=format&fit=crop",
    client: "Culinara",
    year: "2026",
    challenge: "Inventory management was prone to human error and waste.",
    solution: "A vision-based AI agent that tracks stock in real-time and auto-orders from suppliers.",
    metrics: ["30% Waste Reduction"],
    tags: ["Computer Vision", "Node.js", "Python"]
  },
  {
    id: "5",
    title: "Estate Nexus",
    category: "Website-Development",
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2573&auto=format&fit=crop",
    client: "Nexus Realty",
    year: "2025",
    challenge: "Property browsing was slow and lacked immersive visuals.",
    solution: "Integration of 3D tours and high-speed image delivery with Next.js optimization.",
    metrics: ["3x More Leads", "99 Lighthouse Score"],
    tags: ["Real Estate", "3D Web", "SEO"]
  },
  {
    id: "6",
    title: "Crypto Vault UI",
    category: "UI-UX-Design",
    imageUrl: "https://images.unsplash.com/photo-1639322537231-2f206e06af84?q=80&w=2532&auto=format&fit=crop",
    client: "BlockChain Inc",
    year: "2026",
    challenge: "Complexity hindered user entry into DeFi ecosystems.",
    solution: "A simplified, glassmorphic UI that simplifies transaction signing and asset tracking.",
    metrics: ["50% Reduced User Friction"],
    tags: ["Framer", "DeFi", "Glassmorphism"]
  }
];
