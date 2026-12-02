import { FaLinkedin, FaTwitterSquare, FaGithub } from "react-icons/fa";
import agentDebuggerShot from "./videos/agent-debugger.jpg";
import reviewPalVideo from "./videos/reviewpal.mp4";
import reviewPalPoster from "./videos/reviewpal-poster.webp";
import flowboardVideo from "./videos/flowboard.mp4";
import flowboardPoster from "./videos/flowboard-poster.webp";
import triageVideo from "./videos/triage.mp4";
import triagePoster from "./videos/triage-poster.webp";
import squadMapPoster from "./videos/squadmap-poster.webp";
import toukiVideo from "./videos/touki.mp4";
import toukiPoster from "./videos/touki-poster.jpg";
import askVideo from "./videos/ask.mp4";
import askPoster from "./videos/ask-poster.jpg";

export const EMAIL = "udosenfelicia@gmail.com";
export const RESUME_URL = "/Felicia_Udosen_Software_Engineer.pdf";

// A project with a `lesson` gets a flip card: the lesson is shown on the back.
// In a lesson, text between backticks is shown in the mono font.

// Shown first, as one wide card above the grid.
export const featuredProject = {
  title: "Ask",
  description:
    'An AI assistant for your reminders and notes. Press Ctrl+K and type what you need, like "remind me to call the bank Friday at 10". Ask turns it into a reminder, puts it on your week, and sends a notification when it\'s due, even with the app closed.',
  technologies: [
    "Next.js",
    "TypeScript",
    "Vercel AI SDK",
    "Groq",
    "Prisma",
    "PostgreSQL",
    "Web Push",
    "Upstash QStash",
    "Playwright",
  ],
  link: "https://ask-pi-pearl.vercel.app",
  // The phone fills the video's full height, so crop from the centre.
  media: {
    type: "video",
    src: askVideo,
    poster: askPoster,
    position: "center",
  },
  githubLink: "https://github.com/Liciacodes/ask",
  lesson:
    "The hard part of a reminder app isn't the AI. It's sending each reminder exactly once, on time, to a phone where the app is closed.",
};

// The grid under the featured card, in this order.
export const projects = [
  {
    title: "ReviewPal",
    description:
      "An AI code reviewer for GitHub. Open a pull request and ReviewPal comments on the exact lines that have bugs, risks or style issues. A dashboard shows every review and lets you rate each comment as useful or not.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "GitHub App",
      "Groq",
      "Vitest",
    ],
    link: "https://reviewpal.vercel.app",
    media: { type: "video", src: reviewPalVideo, poster: reviewPalPoster },
    githubLink: "https://github.com/Liciacodes/reviewpal",
    caseStudyUrl: "https://github.com/Liciacodes/reviewpal#readme",
    lesson:
      "GitHub can send the same event twice. So ReviewPal checks if it has already seen it before it reviews anything.",
  },
  {
    title: "Agent Debugger",
    description:
      "Like the Network tab in browser DevTools, but for an AI agent. It records every step an agent takes, shows it as a timeline, and flags problems like failed or made-up tool calls.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    link: "https://agent-debugger-rho.vercel.app",
    media: { type: "image", src: agentDebuggerShot },
    githubLink: "https://github.com/Liciacodes/agent-debugger",
    lesson:
      "An agent in my test run called `write_file`, a tool that doesn't exist. I would never have caught that in the logs. Now the debugger flags it for me.",
  },
  {
    title: "Triage",
    description:
      "A payment operations dashboard for detecting and managing settlement mismatches, stuck pending payments, and reversed transactions. It uses persistent alerts to track issues from detection through acknowledgement and resolution.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Vitest",
    ],
    link: "https://triage-client.vercel.app/",
    media: { type: "video", src: triageVideo, poster: triagePoster },
    githubLink: "https://github.com/Liciacodes/triage-client",
    caseStudyUrl:
      "https://liciacodes.hashnode.dev/how-i-built-triage-a-payment-operations-dashboard-for-managing-transaction-exceptions",
  },
  {
    title: "Touki Grotesk",
    description:
      "A type specimen website built for Udi Foundry to showcase and sell the Touki Grotesk typeface. Features font previews, interactive glyph explorer, weight and style tester, and a clean editorial layout that reflects the typeface's post-colonial African identity.",
    technologies: ["Next.js", "React", "TypeScript"],
    link: "https://www.udifoundry.com/fonts/touki-grotesk",
    media: { type: "video", src: toukiVideo, poster: toukiPoster },
    githubLink: "https://github.com/Liciacodes/Udi-Foundry-V1",
  },
  {
    title: "Flowboard",
    description:
      "A visual workflow editor. Build automations on a canvas, validate them, and run them. Every run lights up the path it takes, and each condition explains in plain words why it chose YES or NO.",
    technologies: [
      "React",
      "TypeScript",
      "React Flow",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
    ],
    link: "https://flowboard-five-tau.vercel.app/",
    media: { type: "video", src: flowboardVideo, poster: flowboardPoster },
    githubLink: "https://github.com/Liciacodes/flowboard",
  },
  {
    title: "SquadMap",
    description:
      "A live map for finding your friends at an event. Everyone in your squad shares their location, and you see each other move on the map in real time.",
    technologies: ["React", "TypeScript", "Node.js", "Socket.io"],
    link: "https://squad-map-kappa.vercel.app/",
    media: { type: "image", src: squadMapPoster },
    caseStudyUrl:
      "https://liciacodes.hashnode.dev/how-i-built-squadmap-a-real-time-location-sharing-app-for-events",
  },
];

// A short list under the grid: name, first sentence of the description and
// links only. These don't count in the Projects heading.
export const moreProjects = [
  {
    title: "Relay",
    description:
      "A voice assistant for GitHub. You ask what changed in your repos and hear the answer, with links to the exact commits and pull requests.",
    link: "https://relay-one-rosy.vercel.app",
    githubLink: "https://github.com/Liciacodes/relay",
  },
  {
    title: "IntelliDoc",
    description:
      "An AI-powered document assistant where users can upload PDFs and DOCX files and interact with the content. Using the Groq API, it generates summaries, extracts key points and answers questions from the document.",
    link: "https://intellidocclient.netlify.app/",
    githubLink: "https://github.com/Liciacodes/intellidoc-client",
  },
];

// A book without a `url` shows no "Open it" link.
export const books = [
  {
    title: "MCP: Server concepts",
    source: "Model Context Protocol docs",
    url: "https://modelcontextprotocol.io/docs/2026-07-28/learn/server-concepts",
  },
  {
    title: "Backend from First Principles",
    source: "HTTP, CORS and HTTPS",
    url: "https://backend-from-first-principle.vercel.app/01-http-and-cors/#ssl-tls--https",
  },
  {
    title: "Front End System Design",
    source: "GreatFrontEnd playbook",
    url: "https://www.greatfrontend.com/front-end-system-design-playbook/types-of-questions",
  },
  {
    title:
      "Never Split the Difference: Negotiating As If Your Life Depended On It",
    source: "by Chris Voss with Tahl Raz",
  },
];

// `youtubeId` is the part after "v=" in the song's YouTube address. The record
// plays it through YouTube's own embedded player; no audio is stored here.
export const onRepeat = {
  title: "Step Down",
  artist: "DJ Nkabza",
  genre: "afro house, 3-step",
  youtubeId: "pDkDsurdwzk",
};

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Redux",
      "Zustand",
      "TanStack Query",
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "Supabase",
      "REST APIs",
      "Zod",
      "OAuth",
      "Web Push",
      "Upstash QStash",
    ],
  },
  {
    title: "Tools & Testing",
    skills: [
      "Git",
      "GitHub",
      "Vitest",
      "Supertest",
      "Postman",
      "Playwright",
      "GitHub Actions",
    ],
  },
  {
    title: "AI",
    skills: [
      "LLM APIs",
      "AI agents",
      "Tool calling",
      "Streaming",
      "Vercel AI SDK",
      "Structured outputs",
      "Evals",
    ],
  },
];

export const contactLinks = [
  {
    href: "https://www.linkedin.com/in/felicia-udosen-74828923a/",
    text: "Felicia Udosen",
    icon: FaLinkedin,
  },
  {
    href: "https://twitter.com/Liciacodes_",
    text: "@liciacodes_",
    icon: FaTwitterSquare,
  },
  {
    href: "https://github.com/Liciacodes/",
    text: "@Liciacodes",
    icon: FaGithub,
  },
];
