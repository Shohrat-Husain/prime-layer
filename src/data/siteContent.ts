export const SITE_CONFIG = {
  brandName: "PrimeLayer",
  brandSuffix: "IT",
  tagline: "Reliable IT. Clear Solutions. Corporate Tech Support.",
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

export const MARQUEE_STACK = [
  "microsoft 365",
  "corporate helpdesk",
  "endpoint security",
  "network & cloud",
  "entra id / active directory",
  "intune & patching",
  "vpn & firewalls",
  "laptop onboarding",
  "backup & recovery",
  "amc support",
];

export const METRICS_STRIP = [
  { value: "5+ Yrs", label: "Corporate IT Experience" },
  { value: "99.9%", label: "Target System Uptime" },
  { value: "2–4h", label: "Fast Response SLA" },
  { value: "24/7", label: "AMC Support Coverage" },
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
  variant: "it";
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
];

export const PROCESS_STEPS = [
  {
    step: "01",
    tag: "// audit",
    title: "Understand",
    description:
      "We review your current IT setup, user count, Microsoft 365 environment, and support goals.",
  },
  {
    step: "02",
    tag: "// plan",
    title: "Agree a plan",
    description:
      "We confirm the SLA response hours, AMC tier, pricing, and security access before starting.",
  },
  {
    step: "03",
    tag: "// execute",
    title: "Stabilize",
    description:
      "We resolve immediate IT bottlenecks and standardize onboarding, email, and endpoint security.",
  },
  {
    step: "04",
    tag: "// govern",
    title: "Support & improve",
    description:
      "We run proactive maintenance, track tickets clearly, and continuously optimize your IT operations.",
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
};
