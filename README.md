# Jadebyte AI Tutor Platform 🚀

> An AI-powered learning platform landing page with an interactive **Socratic AI Tutor Chat Widget**, dynamic mindmaps, spaced repetition quizzes, dark mode, and fluid motion animations.

Built for the **Jadebyte AI Internship Candidate Showcase**, this platform showcases full-stack web engineering, intuitive UX design, and real-time AI integration using Google's Gemini models.

---

## 🌟 Highlights & Features

### 1. 🤖 Interactive Socratic AI Tutor Widget
* **Gemini 3.6 Integration**: Powered by Google's `@google/genai` SDK on the Express backend (`server.ts`).
* **Socratic Prompting**: Rather than giving direct answers, the AI guides students using real-world analogies, step-by-step intuition, bullet breakdowns, and interactive comprehension checks.
* **Fallback AI Engine**: Includes an offline/simulated learning engine for instant response even when an API key is unconfigured.
* **Interactive Active Recall Quiz Cards**: Embedded quiz components directly inside chat bubbles with instant answer verification.
* **Text-to-Speech (TTS)**: Built-in voice synthesis enabling students to listen to explanations on the go.
* **Starter Prompts**: One-click quick topic pills for instant demo testing (React Hooks, Machine Learning, Quantum Entanglement, Calculus).

### 2. 📚 Complete Landing Page Experience
* **Hero Section**: High-impact headlines, interactive tabbed preview card (Tutor, Mindmap, Quiz views), trust metrics, and starter prompt chips.
* **How It Works**: 4-step interactive tab breakdown (Upload, Mindmap Generation, Socratic Dialogue, Spaced Repetition Mastery).
* **Feature Grid & Modal Drawer**: 6 detailed feature cards featuring interactive modals to test specific tools in the chat widget.
* **Pricing Plans**: Interactive Monthly / Annual billing toggle (Scholar Free, Pro Learner 10x, Campus Team) with popular plan ribbon.
* **Student Testimonials**: Academic proof from students & interns across top CS programs.
* **Call To Action (CTA)**: Quick topic entry input launching directly into the Socratic AI Chat Widget.
* **Internship Showcase Modal**: Dedicated candidate portfolio modal highlighting technical choices, design philosophy, and candidate motivation.

### 3. 🎨 Design System & Accessibility
* **Dark / Light Mode**: Instant toggle with smooth transitions and persistent state via `localStorage`.
* **Tailwind CSS v4 & Motion**: Styled using modern utility classes and fluid element animations (`motion/react`).
* **Lucide React Icons**: Clean, modern visual icon set.

---

## 🛠️ Tech Stack

* **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Motion (`motion/react`), Lucide React Icons.
* **Backend**: Express.js (Node.js runtime), `@google/genai` TypeScript SDK, `dotenv`.
* **Bundling & Build**: `esbuild` for CJS backend compilation (`dist/server.cjs`), `vite build` for SPA static bundle (`dist/`).

---

## 📁 Project Structure

```text
├── server.ts                       # Express backend server with Gemini 3.6 API & fallback engine
├── src/
│   ├── main.tsx                    # React application entry point
│   ├── App.tsx                     # Main layout component & theme provider
│   ├── index.css                   # Global styles & Tailwind CSS setup
│   ├── types.ts                    # TypeScript interfaces for Chat, Features, Pricing, Testimonials
│   └── components/
│       ├── Navbar.tsx              # Navigation header with dark mode toggle & modal triggers
│       ├── Hero.tsx                # Hero section with interactive mini-preview
│       ├── InteractiveChatWidget.tsx# Live AI Tutor chat interface with TTS & embedded quizzes
│       ├── HowItWorks.tsx          # 4-step interactive learning framework
│       ├── Features.tsx            # Feature grid with detailed modal drawer
│       ├── Pricing.tsx             # Pricing cards with annual/monthly billing toggle
│       ├── Testimonials.tsx       # Student reviews & retention metrics
│       ├── CTA.tsx                 # Topic launch banner
│       ├── Footer.tsx              # Footer with tech stack & links
│       └── InternshipShowcaseModal.tsx # Candidate application modal
├── .env.example                    # Template for environment variables
├── .gitignore                      # Comprehensive git exclusion rules
├── package.json                    # Project dependencies & build/dev scripts
├── metadata.json                   # AI Studio applet configuration
├── tsconfig.json                   # TypeScript compiler configuration
└── vite.config.ts                  # Vite build configuration
```

---

## ⚡ Quick Start & Local Development

### Prerequisites
* **Node.js**: v18 or higher
* **npm**: v9 or higher

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/your-username/jadebyte-ai-tutor.git
cd jadebyte-ai-tutor
npm install
```

### 2. Environment Setup
Copy `.env.example` to `.env` and add your Gemini API Key (optional for local fallback):
```bash
cp .env.example .env
```
Edit `.env`:
```env
GEMINI_API_KEY="your_actual_gemini_api_key_here"
```

### 3. Development Mode
Start the full-stack server with Vite middleware on port `3000`:
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

---

## 🏗️ Production Build & Deployment

To build the application for production deployment (Cloud Run, Docker, Vercel, etc.):

```bash
# Compile client assets with Vite and bundle server.ts with esbuild
npm run build

# Start the production CommonJS server
npm start
```

### Build Commands Breakdown
* **`npm run dev`**: Runs `tsx server.ts` with Vite development middleware.
* **`npm run build`**: Builds static assets to `dist/` and bundles `server.ts` into `dist/server.cjs` via `esbuild`.
* **`npm start`**: Launches `node dist/server.cjs` on port `3000` (or `process.env.PORT`).
* **`npm run lint`**: Runs TypeScript type checking (`tsc --noEmit`).

---

## 🔐 Environment Variables

| Variable | Required | Description |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Optional | API Key for Google Gemini 3.6 Flash. If omitted, the platform falls back to the Jadebyte Socratic response engine. |
| `PORT` | Optional | Port for the server to bind to (defaults to `3000` or Cloud Run `PORT`). |
| `NODE_ENV` | Optional | Environment mode (`development` or `production`). |

---

## 🎓 Jadebyte Internship Showcase Notes

This project was built to demonstrate:
1. **Product Thinking**: Designing an application that addresses real student learning friction (dense reading vs. active recall).
2. **Full-Stack Architecture**: Server-side proxying for secret API key protection, clean ESM-to-CJS compilation, and robust fallbacks.
3. **UX & Design Craft**: Sophisticated typography hierarchy, responsive touch targets, dark/light mode execution, and non-intrusive micro-interactions.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
