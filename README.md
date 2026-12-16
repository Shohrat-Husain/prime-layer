# PrimeLayer IT & AI — Next.js Website

A mobile-first **Next.js (App Router, TypeScript, Tailwind CSS v4)** website for **PrimeLayer IT & AI**, featuring:

- **Interactive 3D WebGL Scenes** (`Three.js`): Hero 3D orbital core + constellation field (`src/components/HeroScene3D.tsx`) and Full-Stack & AI Neural Architecture core (`src/components/NeuralCore3D.tsx`).
- **Smooth Motion & Scroll Choreography** (`GSAP` + `ScrollTrigger`): Entrance timelines, floating 3D HUD cards, scroll progress indicator, and card stagger reveals.
- **Complete IT & Full-Stack AI Offerings**:
  - Core IT Support, Microsoft 365, Onboarding, Helpdesk, On-site Maintenance, Infrastructure Support
  - Frontend Expertise (Next.js, React, TypeScript, Three.js, GSAP, Mobile-First UI)
  - Backend & AI Expertise (Node.js, Python / FastAPI, PostgreSQL, LLM Agents, RAG Pipelines, WhatsApp & Email Automation)
  - Silver / Gold / Platinum AMC Plans + Custom Full-Stack & AI Studio quotes
- **Working Email & WhatsApp Flows**:
  - `POST /api/contact` (`src/app/api/contact/route.ts`) supports Direct SMTP (`nodemailer`), Web3Forms (`WEB3FORMS_ACCESS_KEY`), or automatic `mailto:` + Copy + WhatsApp fallback when running without `.env.local` credentials.
  - Direct WhatsApp integration across Hero, Pricing, Contact Form, and Floating WhatsApp widget.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. (Optional) Configure Email & WhatsApp in `.env.local` (see `.env.example`):
   ```bash
   NEXT_PUBLIC_CONTACT_EMAIL=support@primelayer.in
   NEXT_PUBLIC_WHATSAPP_NUMBER=919999999999
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   npm start
   ```
