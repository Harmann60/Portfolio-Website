export const PORTFOLIO_DATA = {
  name: "Harman",
  handle: "@Harmann60",
  role: "Creative Developer & Full-Stack Engineer",
  tagline: "Crafting immersive web experiences, high-craft interfaces, and scalable systems.",
  availability: "Open to exciting opportunities & collaborations",
  location: "India",
  timezone: "Asia/Kolkata",
  email: "harman@example.com", // Replace with your real email
  socials: {
    github: "https://github.com/Harmann60",
    linkedin: "https://linkedin.com/in/your-profile",
    twitter: "https://x.com/your-handle",
    resume: "#",
  },

  hero: {
    eyebrow: "PORTFOLIO // 2026",
    headlineLine1: "Building Digital",
    headlineLine2: "Experiences",
    headlineAccent: "That Feel Alive.",
    description:
      "I blend interactive 3D graphics, fluid motion design, and modern full-stack engineering to build products people remember.",
  },

  bento: {
    bioTitle: "Obsessed with the space where engineering meets motion.",
    bioDescription:
      "I'm a developer who cares deeply about the last 10% — crisp typography, 60fps micro-interactions, clean architecture, and interfaces that feel effortless to use.",
    stats: [
      { label: "Projects Shipped", value: 18, suffix: "+" },
      { label: "Years Coding", value: 3, suffix: "+" },
      { label: "Frame Rate Target", value: 60, suffix: "fps" },
    ],
    currentlyExploring: [
      "WebGL & GLSL Shaders",
      "AI-Native Interfaces",
      "Distributed Systems",
      "Design Engineering",
    ],
    principles: [
      {
        title: "Motion with Purpose",
        detail: "Animation should guide attention and clarify state, never slow the user down.",
      },
      {
        title: "Performance First",
        detail: "Beautiful visuals mean nothing if they stutter. Every frame counts.",
      },
      {
        title: "Craft in Details",
        detail: "Keyboard shortcuts, accessible contrast, and tactile feedback matter.",
      },
    ],
  },

  techStack: [
    { name: "React", category: "Frontend" },
    { name: "TypeScript", category: "Language" },
    { name: "Three.js / WebGL", category: "3D & Motion" },
    { name: "Framer Motion", category: "3D & Motion" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Python", category: "Language" },
    { name: "PostgreSQL", category: "Backend" },
    { name: "Docker", category: "Infra" },
    { name: "Git", category: "Infra" },
    { name: "Figma", category: "Design" },
  ],

  projects: [
    {
      id: "nebula-studio",
      title: "Nebula 3D Shader Studio",
      category: "3D & WebGL",
      year: "2026",
      tagline: "Real-time node-based GLSL shader playground in the browser.",
      description:
        "An interactive WebGL2 sandbox allowing creators to compose custom fragment shaders with live audio-reactive uniforms, instant parameter sliders, and 4K frame export.",
      highlights: [
        "Custom Three.js post-processing pipeline running at locked 60fps",
        "Zero-latency uniform bindings with state persistence",
        "Exportable standalone HTML/GLSL bundles",
      ],
      tags: ["Three.js", "React", "GLSL", "Tailwind CSS"],
      gradient: "from-indigo-500/20 via-purple-500/15 to-cyan-500/20",
      accent: "#818cf8",
      github: "https://github.com/Harmann60",
      live: "#",
      featured: true,
    },
    {
      id: "pulse-analytics",
      title: "Pulse Realtime Telemetry",
      category: "Full-Stack",
      year: "2025",
      tagline: "Sub-second event streaming dashboard for distributed apps.",
      description:
        "High-throughput observability platform built to visualize live WebSocket event streams, latency percentiles, and anomaly alerts with minimal memory footprint.",
      highlights: [
        "Handles 10k+ events/sec via WebSocket batching & Canvas charts",
        "Command-palette driven filtering and regex log search",
        "Dark-first UI with accessible keyboard navigation",
      ],
      tags: ["React", "Node.js", "WebSockets", "PostgreSQL"],
      gradient: "from-emerald-500/20 via-teal-500/15 to-sky-500/20",
      accent: "#34d399",
      github: "https://github.com/Harmann60",
      live: "#",
      featured: true,
    },
    {
      id: "synth-os",
      title: "SynthOS — Browser Workspace",
      category: "UI / Motion",
      year: "2025",
      tagline: "A tactile window-managed desktop environment on the web.",
      description:
        "Experimental spatial UI featuring draggable glassmorphic windows, spring-physics dock magnification, integrated terminal emulator, and persistent workspace layouts.",
      highlights: [
        "Custom physics-based window snapping & z-index management",
        "Built-in interactive CLI with custom command plugins",
        "Responsive layout adapting seamlessly to mobile & desktop",
      ],
      tags: ["Framer Motion", "TypeScript", "Vite", "Tailwind CSS"],
      gradient: "from-fuchsia-500/20 via-rose-500/15 to-amber-500/20",
      accent: "#f472b6",
      github: "https://github.com/Harmann60",
      live: "#",
      featured: false,
    },
    {
      id: "aether-ai",
      title: "Aether Prompt Canvas",
      category: "AI & Tools",
      year: "2026",
      tagline: "Infinite canvas for branching LLM conversations and workflows.",
      description:
        "Visual node-graph interface for exploring multi-turn AI reasoning paths, comparing model outputs side-by-side, and exporting reproducible prompt chains.",
      highlights: [
        "Smooth pan/zoom infinite canvas with spatial indexing",
        "Streaming token renderer with syntax-highlighted code blocks",
        "JSON & Markdown workflow export",
      ],
      tags: ["React", "Canvas API", "Python", "FastAPI"],
      gradient: "from-amber-500/20 via-orange-500/15 to-rose-500/20",
      accent: "#fbbf24",
      github: "https://github.com/Harmann60",
      live: "#",
      featured: false,
    },
  ],

  experience: [
    {
      period: "2025 — Present",
      role: "Independent Creative Developer",
      company: "Freelance & Open Source",
      summary:
        "Designing and shipping interactive web apps, 3D product showcases, and high-performance frontend architectures for startups and creators.",
    },
    {
      period: "2024 — 2025",
      role: "Full-Stack Software Engineer",
      company: "Product & Web Engineering",
      summary:
        "Built end-to-end features across React, TypeScript, and Node.js—cutting page load times and introducing reusable motion design systems.",
    },
    {
      period: "2023 — 2024",
      role: "Frontend & UI Engineer",
      company: "Digital Craft & Experiments",
      summary:
        "Explored WebGL, GSAP/Framer Motion, and responsive design systems while building open-source tools and developer utilities.",
    },
  ],
};
