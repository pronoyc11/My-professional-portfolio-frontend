import type { Project, ProjectsSection } from "@/types/portfolio";

export const projectsSection: ProjectsSection = {
  eyebrow: "Projects",
  title: "Selected work with room to grow",
  description:
    "Each project stored here can be the path to a new milestone in future with a bigger opportunity.",
  detailButtonText: "View Details",
  codeButtonText: "Code",
  backLinkText: "Back to projects",
  liveButtonText: "Live Preview",
  sourceButtonText: "Source Code",
  serverButtonText: "Server",
  challengesTitle: "Challenges",
  futurePlansTitle: "Future Plans",
};

export const projectsData: Project[] = [
  {
    id: 1,
    slug: "plm-messenger",
    title: "PLM Messenger",
    shortDescription: "A lightweight real-time web chat app where users can create accounts, connect through unique 4-digit codes, and send private messages instantly.",
    description:
      "PLM messenger is a real-time web messaging application designed for simple, private conversations between users. The platform allows people to create accounts, connect with others through a unique 4-digit code, and start one-on-one chats instantly. It includes core messaging features such as account registration, login, friend/request handling, and live message exchange, making it suitable for quick communication in a lightweight and accessible format.",
    image: "/images/projects/plm-messenger.png",
    gallery: ["/images/projects/plm-messenger.png"],
    technology: ["Node.js", "Express", "Socket.IO", "MongoDB", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/pronoyc11/web_chat_app-whatsapp-style-.git",
    live: "https://plm-coding-kgn0.onrender.com/",
    futurePlans: ["Add enhanced user profiles", "group chats", "message notifications", "media sharing", "better security", "authentication features."],
    challenges: ["Real-time messaging reliability", "handling concurrent users", "managing database consistency", "ensuring smooth performance and scalability"],
    featured: true,
  },
  {
    id: 2,
    slug: "gear-up",
    title: "GearUp",
    shortDescription:
      "A role-aware sports and outdoor equipment rental marketplace with browsing, ordering, payments, and management workflows.",
    description:
      "GearUp is a full-stack sports and outdoor equipment rental marketplace. Customers can browse gear, manage a cart, place multi-item rental orders, pay through Stripe, and review returned items. Providers manage inventory and rental fulfillment, while administrators manage users, categories, gear, rentals, and payments.",
    image: "/images/projects/gear-up.png",
    gallery: ["/images/projects/gear-up.png"],
    technology: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Axios",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Stripe"
    ],
    github: "https://github.com/pronoyc11/gearup_fast.git",
    serverGithub: "https://github.com/pronoyc11/gearup-backend.git",
    live: "https://gearup-fast.vercel.app/",
    futurePlans: [
      "Expand rental and provider workflows",
      "Improve marketplace discovery and filtering",
      "Add more analytics for administrators and providers"
    ],
    challenges: [
      "Managing multi-item rental orders across multiple providers",
      "Keeping authentication, inventory, rental status, and payment state synchronized",
      "Supporting separate customer, provider, and administrator workflows"
    ],
    featured: true
  },
  {
    id: 3,
    slug: "developer-assessment-platform",
    title: "Developer Assessment Platform",
    shortDescription:
      "A role-based platform for creating, delivering, and evaluating technical developer assessments.",
    description:
      "Developer Assessment Platform (DAP) is a full-stack role-based system where recruiters create problem banks and assessments, invite candidates, review submissions, and evaluate written answers. Candidates complete timed assessments and view results, while administrators manage users, recruiter applications, dashboards, and audit records.",
    image: "/images/projects/dap.png",
    gallery: ["/images/projects/dap.png"],
    technology: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "TanStack Form",
      "Zod",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Stripe",
      "Cloudinary",
      "Nodemailer"
    ],
    github: "https://github.com/pronoyc11/dap-frontend-updated-.git",
    serverGithub: "https://github.com/pronoyc11/Developer_Assesment_platform.git",
    live: "https://dap-frontend-updated.vercel.app/",
    futurePlans: [
      "Expand assessment authoring and evaluation capabilities",
      "Improve candidate and recruiter reporting",
      "Add more integrations for assessment delivery and communication"
    ],
    challenges: [
      "Supporting distinct candidate, recruiter, and administrator workflows",
      "Coordinating assessment invitations, timed attempts, submissions, and evaluations",
      "Combining authentication, payments, file uploads, email, and role-based authorization"
    ],
    featured: false
  }
];
