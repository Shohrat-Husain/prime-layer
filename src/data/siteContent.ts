export const SITE_CONFIG = {
  brandName: "PrimeLayer",
  brandSuffix: "IT & AI",
  tagline: "Reliable IT. Clear Solutions. Corporate Tech & Apps.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@primelayer.in",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "7905017003",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  tag: string;
  deliverables: string[];
  icon: "monitor" | "mail" | "server" | "clock" | "shield" | "activity";
}

export const IT_SERVICES: ServiceItem[] = [
  {
    id: "remote-support",
    index: "01",
    tag: "// L1-L2 helpdesk",
    title: "Remote IT Support",
    description:
      "Fast troubleshooting for Windows, macOS, corporate applications, VPN connectivity, printers and everyday employee IT issues.",
    deliverables: ["Windows & macOS troubleshooting", "VPN & Wi-Fi diagnostics", "Software & printer setup"],
    icon: "monitor",
  },
  {
    id: "microsoft-365",
    index: "02",
    tag: "// m365 & identity",
    title: "Microsoft 365 & Email",
    description:
      "End-to-end Outlook, Exchange Online, Teams, SharePoint, license management, MFA security and authorized account troubleshooting.",
    deliverables: ["Exchange & Outlook migration", "Teams & SharePoint permissions", "MFA & conditional access"],
    icon: "mail",
  },
  {
    id: "onboarding",
    index: "03",
    tag: "// provisioning",
    title: "IT Setup & Onboarding",
    description:
      "Structured zero-touch setup for new employees, laptop imaging, corporate apps, access policies and secure offboarding.",
    deliverables: ["New hire laptop provisioning", "Role-based access & SSO", "Asset inventory tracking"],
    icon: "server",
  },
  {
    id: "helpdesk",
    index: "04",
    tag: "// sla ticketing",
    title: "Helpdesk & Ticket Support",
    description:
      "Organized incident handling, SLA-backed response updates, root-cause logging and resolution tracking for your team.",
    deliverables: ["SLA-tracked ticket queues", "Clear status reporting", "Escalation & vendor coordination"],
    icon: "clock",
  },
  {
    id: "onsite",
    index: "05",
    tag: "// field ops",
    title: "On-site & Maintenance",
    description:
      "Planned office check-ins, patch management, endpoint health reviews and on-site hands-on support for critical systems.",
    deliverables: ["Scheduled monthly office visits", "OS & security patching", "Meeting room & AV checks"],
    icon: "shield",
  },
  {
    id: "infrastructure",
    index: "06",
    tag: "// network & servers",
    title: "Infrastructure Support",
    description:
      "Reliable administration for office networks, firewalls, backups, cloud servers and routine infrastructure tasks within agreed scope.",
    deliverables: ["Firewall & switch hygiene", "Automated backup audits", "Server & cloud uptime checks"],
    icon: "activity",
  },
];

export type ExpertiseCategory = "frontend" | "backend-ai";

export interface ExpertiseItem {
  id: string;
  number: string;
  category: ExpertiseCategory;
  badge: string;
  title: string;
  description: string;
  tags: string[];
}

export const FULLSTACK_AI_EXPERTISE: ExpertiseItem[] = [
  {
    id: "fe-webapps",
    number: "01",
    category: "frontend",
    badge: "APPS & FRONTEND",
    title: "Mobile & Web App Development",
    description:
      "Custom iOS, Android, React Native, and Next.js Web Applications engineered with secure auth, offline sync, and modern corporate UIs.",
    tags: ["React Native", "iOS & Android", "Next.js", "TypeScript"],
  },
  {
    id: "fe-3d-motion",
    number: "02",
    category: "frontend",
    badge: "MODERN FRONTEND UI",
    title: "Fast, Interactive Corporate Web Platforms",
    description:
      "Clean, mobile-first web platforms and client portals engineered with GSAP micro-interactions, accessible UIs, and top Core Web Vitals.",
    tags: ["Next.js", "GSAP Motion", "Tailwind CSS", "Core Web Vitals"],
  },
  {
    id: "be-apis",
    number: "03",
    category: "backend-ai",
    badge: "BACKEND & CLOUD",
    title: "Scalable APIs & Cloud Backends",
    description:
      "Production REST & GraphQL backends, database architecture, SSO authentication, and cloud deployments built for corporate reliability.",
    tags: ["Node.js", "Python / FastAPI", "PostgreSQL", "Docker & Cloud"],
  },
  {
    id: "be-ai-agents",
    number: "04",
    category: "backend-ai",
    badge: "AI & AUTOMATION",
    title: "Custom AI Agents, RAG & Helpdesk Bots",
    description:
      "LLM-powered internal knowledge search (RAG), WhatsApp & Email AI assistants, and automated IT ticket triage workflows.",
    tags: ["LLM APIs", "RAG & Vector DB", "IT Ticket AI", "WhatsApp Bots"],
  },
];

export const MARQUEE_STACK = [
  "microsoft 365",
  "corporate helpdesk",
  "endpoint security",
  "network & cloud",
  "ios & android apps",
  "next.js",
  "python / fastapi",
  "node.js",
  "ai & rag bots",
  "amc support",
];

export const METRICS_STRIP = [
  { value: "5+ Yrs", label: "Corporate IT Experience" },
  { value: "99.9%", label: "Target System Uptime" },
  { value: "2–4h", label: "Fast Response SLA" },
  { value: "24/7", label: "AMC & AI Support" },
];

export interface CorporateExperienceItem {
  period: string;
  role: string;
  environment: string;
  impact: string;
  skills: string[];
}

export const CORPORATE_EXPERIENCE: CorporateExperienceItem[] = [
  {
    period: "ACTIVE · CORPORATE OPERATIONS",
    role: "Enterprise IT Service Desk & Infrastructure Lead",
    environment: "Multi-site Corporate Offices & Hybrid Teams",
    impact:
      "Currently working in corporate IT environments managing L1–L3 escalations, Microsoft 365 tenant security, Active Directory/Entra ID onboarding, and vendor SLAs for 100+ endpoints.",
    skills: ["Microsoft 365 Admin", "Entra ID / AD", "SLA Governance", "Endpoint Security"],
  },
  {
    period: "CORPORATE WORKPLACE & NETWORKING",
    role: "Senior Systems & Network Support Engineer",
    environment: "Enterprise Cloud, VPN & Office Infrastructure",
    impact:
      "Hands-on corporate experience configuring VPNs, firewalls, automated backups, employee laptop rollouts, and zero-downtime email migrations.",
    skills: ["Exchange Online", "VPN & Firewalls", "Backup Audits", "Zero-Touch Onboarding"],
  },
  {
    period: "DIGITAL PRODUCTS & AI ENGINEERING",
    role: "Full-Stack, Mobile Apps & AI Solutions Architect",
    environment: "Internal Corporate Portals, Mobile Apps & Automation",
    impact:
      "Building custom internal dashboards, iOS/Android mobile apps, Next.js 3D experiences, and AI helpdesk automation bots that cut manual IT ticket volume.",
    skills: ["Next.js & React Native", "Three.js & GSAP", "Python / FastAPI", "LLM RAG Automation"],
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  featured?: boolean;
  badge?: string;
  features: string[];
  serviceOption: string;
}

export const AMC_PLANS: PricingPlan[] = [
  {
    id: "silver",
    name: "Silver",
    price: "₹15,000",
    period: "/month",
    features: [
      "Up to 10 users",
      "Remote support (9 AM – 6 PM)",
      "Email & chat support",
      "Basic system health checks",
    ],
    serviceOption: "IT AMC - Silver Plan",
  },
  {
    id: "gold",
    name: "Gold",
    price: "₹30,000",
    period: "/month",
    featured: true,
    badge: "MOST POPULAR",
    features: [
      "Up to 25 users",
      "Priority remote support (8 AM – 8 PM)",
      "Email, chat & phone support",
      "Monthly on-site visit",
      "Microsoft 365 management",
    ],
    serviceOption: "IT AMC - Gold Plan",
  },
  {
    id: "platinum",
    name: "Platinum",
    price: "₹50,000",
    period: "/month",
    features: [
      "Unlimited users",
      "24/7 priority support",
      "Dedicated account manager",
      "Weekly on-site visits",
      "Infrastructure & server management",
    ],
    serviceOption: "IT AMC - Platinum Plan",
  },
];

export interface TeamMember {
  role: string;
  experience: string;
  summary: string;
  image: string;
  variant: "it" | "ai";
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    role: "Founder & Lead IT Consultant",
    experience: "5+ Yrs Corporate Experience",
    summary:
      "Currently working in corporate IT operations—leading service desk architecture, M365 governance, and IT strategy.",
    image: "/images/lead-portrait.jpg",
    variant: "it",
  },
  {
    role: "Senior Systems & Network Engineer",
    experience: "Corporate Infrastructure",
    summary:
      "Experienced in enterprise Microsoft 365, Entra ID, endpoint security, firewalls, and office network reliability.",
    image: "/images/engineer-portrait.jpg",
    variant: "it",
  },
  {
    role: "IT Support & Onboarding Specialist",
    experience: "Corporate Service Desk",
    summary:
      "Focused on fast remote troubleshooting, laptop provisioning, SLA ticket resolution, and employee onboarding.",
    image: "/images/specialist-portrait.jpg",
    variant: "it",
  },
  {
    role: "Mobile Apps & Frontend Lead",
    experience: "Full-Stack & Apps",
    summary:
      "Builds iOS/Android React Native apps, Next.js corporate portals, and crisp mobile-first interfaces.",
    image: "/images/mobile-lead-portrait.jpg",
    variant: "ai",
  },
  {
    role: "Backend & AI Automation Architect",
    experience: "Cloud & AI Systems",
    summary:
      "Engineers Python/FastAPI & Node.js backends, RAG knowledge assistants, and WhatsApp/Email automation.",
    image: "/images/architect-portrait.jpg",
    variant: "ai",
  },
];

export interface CarouselSlide {
  id: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
  image: string;
  alt: string;
  highlights: string[];
}

export const SHOWCASE_SLIDES: CarouselSlide[] = [
  {
    id: "slide-helpdesk",
    tag: "CORPORATE HELPDESK & L1–L3",
    title: "Responsive Remote & On-Site IT Support",
    description:
      "Our corporate-experienced engineers resolve daily Windows, macOS, VPN, Outlook, and peripheral issues quickly—keeping your employees focused on work.",
    metric: "2–4h SLA Response",
    image: "/images/it-engineer.jpg",
    alt: "Senior IT systems engineer working with dual monitors in a corporate office",
    highlights: ["Windows & macOS Endpoints", "VPN & Wi-Fi Diagnostics", "Ticket Tracking"],
  },
  {
    id: "slide-m365",
    tag: "MICROSOFT 365 & COLLABORATION",
    title: "Seamless Email, Teams & Entra ID Security",
    description:
      "From Exchange Online migrations and SharePoint governance to conditional access and MFA enforcement, we manage your Microsoft 365 tenant end-to-end.",
    metric: "100% M365 Managed",
    image: "/images/corporate-office.jpg",
    alt: "Corporate team collaborating around laptops in a modern office",
    highlights: ["Exchange & Outlook", "Teams & SharePoint", "MFA & Access Policies"],
  },
  {
    id: "slide-infra",
    tag: "INFRASTRUCTURE & DATA OPERATIONS",
    title: "Proactive Servers, Firewalls & Backups",
    description:
      "Scheduled health reviews, automated cloud/local backup verification, network switch & firewall hygiene, and planned on-site office maintenance.",
    metric: "99.9% Uptime Focus",
    image: "/images/server-infra.jpg",
    alt: "Enterprise server infrastructure racks with fiber cabling",
    highlights: ["Backup Verification", "Firewall & Switch Ops", "Scheduled Audits"],
  },
  {
    id: "slide-apps",
    tag: "MOBILE APPS, WEB & AI AUTOMATION",
    title: "Custom iOS, Android Apps & AI Helpdesk Bots",
    description:
      "Need an internal employee app, customer mobile platform, or WhatsApp/RAG AI assistant? Our full-stack team builds production apps integrated with your stack.",
    metric: "iOS · Android · Web",
    image: "/images/app-team.jpg",
    alt: "Software and app engineers collaborating in a bright corporate office",
    highlights: ["React Native Apps", "Next.js Portals", "WhatsApp & AI Bots"],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    tag: "// audit",
    title: "Understand",
    description:
      "We review your current IT setup, user count, Microsoft 365 environment, or App/AI project goals.",
  },
  {
    step: "02",
    tag: "// plan",
    title: "Agree a plan",
    description:
      "We confirm the SLA response hours, AMC tier or sprint scope, pricing, and security access before starting.",
  },
  {
    step: "03",
    tag: "// execute",
    title: "Stabilize & build",
    description:
      "We resolve immediate IT bottlenecks, standardize onboarding/security, or ship your Mobile/Web App & AI systems.",
  },
  {
    step: "04",
    tag: "// govern",
    title: "Support & improve",
    description:
      "We run proactive maintenance, track tickets clearly, and continuously optimize your IT & engineering stack.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Do your engineers have real corporate IT experience?",
    a: "Yes. Our core team is actively working in corporate IT environments—handling Microsoft 365 administration, Entra ID/Active Directory, endpoint security, employee onboarding, and SLA-governed service desks.",
  },
  {
    q: "What IT services are included in your AMC plans?",
    a: "Remote L1–L2 helpdesk support, Microsoft 365 & Outlook troubleshooting, new employee laptop setup, patch/health checks, and scheduled on-site visits in Gold & Platinum plans.",
  },
  {
    q: "Do you also build Mobile Apps, Websites, and AI tools?",
    a: "Yes! Alongside corporate IT support, we build iOS & Android Mobile Apps, Next.js 3D web platforms, scalable APIs, and custom AI chatbots/RAG automation.",
  },
  {
    q: "How quickly can we get started or connect on WhatsApp?",
    a: "Click WhatsApp Connect anywhere on the site for an instant chat, or submit the Email Inquiry form—we typically respond within 2–4 business hours.",
  },
];

export const SERVICE_OPTIONS = {
  itSupport: [
    "Remote IT support",
    "Microsoft 365 & email",
    "IT setup & onboarding",
    "Helpdesk & ticket support",
    "IT maintenance & on-site",
    "Infrastructure & network support",
    "IT AMC - Silver Plan",
    "IT AMC - Gold Plan",
    "IT AMC - Platinum Plan",
  ],
  fullStackAi: [
    "Mobile & Web App Development (iOS / Android / Next.js)",
    "Frontend & 3D Web App (Next.js / Three.js / GSAP)",
    "Backend API & Cloud Architecture",
    "Custom AI Chatbot / RAG / Automation",
    "Full-Stack Web, Apps & AI Development",
  ],
};
