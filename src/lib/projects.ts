// All project content lives here. Used by the home page (featured only) and /projects.
export interface Project {
  name: string;
  year: string;
  kind: string;
  /** One-line summary, shown on hover on the home page */
  tip: string;
  /** 2–3 sentence overview for the projects page */
  description: string;
  highlights: string[];
  tech: string[];
  accent: string;
  link: string;
  /** 'download' for GitHub release pages, 'live' for hosted sites */
  linkType: 'live' | 'download';
  code: string;
  featured?: boolean;
  /** Screenshot in /public/projects (16:10 works best) */
  image?: string;
}

export const projects: Project[] = [
  {
    name: 'Wanderlap',
    year: 'Dec 2026',
    kind: 'Android app',
    tip: 'Turns any indoor exercise bike into a 365-day ride around the world',
    description:
      'An Android app that turns any indoor exercise bike into a 365-day journey. Every day you ride one new, real road somewhere in the world, with live 3D navigation driven by your bike\'s real speed. The app updates itself from GitHub releases.',
    highlights: [
      'Live Bluetooth FTMS data: speed, cadence and power',
      'Tesla-style 3D navigation, drawn natively with MapLibre',
      '416 real routes in 46 countries, with offline route maps',
      'Passport stamps and in-app updates',
    ],
    tech: ['React', 'Capacitor', 'Java', 'MapLibre', 'Bluetooth LE'],
    accent: '#5ab0ff',
    link: 'https://github.com/AyushPandey218/Wanderlap/releases/latest',
    linkType: 'download',
    code: 'https://github.com/AyushPandey218/Wanderlap',
    featured: true,
    image: '/projects/wanderlap.webp',
  },
  {
    name: 'ScreenWeave',
    year: 'Sep 2026',
    kind: 'Web app',
    tip: 'Turns a screenshot of any interface into an editable website you can export as code',
    description:
      'A web app that turns a PNG or JPEG screenshot into an editable website. OCR and computer vision detect the text, buttons, inputs, cards and images; you refine the layers in a visual editor, then export a static HTML/CSS site or a React project. It runs on CPU with no paid AI API.',
    highlights: [
      'Detects text, controls, containers and images with RapidOCR and OpenCV',
      'Visual editor with drag, resize, alignment and an original-vs-draft comparison slider',
      'Exports HTML/CSS, React + TypeScript or React + Tailwind projects',
      'Pulls editable text out of images using OCR and inpainting',
    ],
    tech: ['React', 'TypeScript', 'FastAPI', 'Python', 'OpenCV', 'RapidOCR'],
    accent: '#d8ec9b',
    link: 'https://screen-weave.vercel.app',
    linkType: 'live',
    code: 'https://github.com/AyushPandey218/ScreenWeave',
    image: '/projects/screenweave.webp',
  },
  {
    name: 'FlowDeck',
    year: 'June 2026',
    kind: 'Desktop + Android app',
    tip: 'Control your Windows PC from your Android phone over your local network',
    description:
      'A local-first remote control that turns your phone into a desktop controller. Pair with a QR code, then launch apps, send hotkeys, transfer files and watch live system stats. Everything stays on your local network, with no cloud.',
    highlights: [
      'Real-time WebSocket commands with token-based QR pairing',
      'Live CPU, RAM, disk, network and GPU telemetry',
      'File transfers up to 100 MB with SHA-256 integrity checks',
      'Two-way clipboard sync with history',
    ],
    tech: ['Rust', 'Tauri', 'React', 'React Native', 'TypeScript', 'Zod'],
    accent: '#0ea5e9',
    link: 'https://github.com/AyushPandey218/FlowDeck/releases/tag/v1.2.0',
    linkType: 'download',
    code: 'https://github.com/AyushPandey218/FlowDeck',
    featured: true,
    image: '/projects/flowdeck.webp',
  },
  {
    name: 'Swift Speak',
    year: 'April 2026',
    kind: 'Desktop app',
    tip: 'High-performance local dictation app for Windows powered by Whisper AI',
    description:
      'A fast, private dictation app for Windows. Press a hotkey in any app, speak, and your words are typed out. Transcription runs entirely on your own machine using a bundled Whisper model, so audio never leaves your PC.',
    highlights: [
      '100% offline speech-to-text with whisper.cpp',
      'Global hotkey that works in any application',
      'Auto-types the transcription into the active window',
      'Ships with the model bundled, so there is no setup',
    ],
    tech: ['Rust', 'Tauri', 'React', 'TypeScript', 'Whisper'],
    accent: '#3b82f6',
    link: 'https://github.com/AyushPandey218/swift-speak/releases/tag/v0.1.0',
    linkType: 'download',
    code: 'https://github.com/AyushPandey218/swift-speak',
    featured: true,
    image: '/projects/swift-speak.webp',
  },
  {
    name: 'CodeQuest',
    year: 'April 2026',
    kind: 'Web platform',
    tip: 'Gamified coding platform with real-time execution',
    description:
      'A gamified competitive coding platform where solving problems feels like a sport. Users take on challenges in many languages, earn XP, climb leaderboards and face rivals in live 1v1 Code Clashes.',
    highlights: [
      '50+ challenges with code execution in 9 languages',
      'Live 1v1 Code Clash duels with ELO ranking',
      'Learning tracks, achievements and real-time leaderboards',
      'Admin panel with role-based access',
    ],
    tech: ['React', 'Vite', 'Firebase', 'Tailwind CSS', 'Monaco Editor'],
    accent: '#22c55e',
    link: 'https://codequest.co.in/',
    linkType: 'live',
    code: 'https://github.com/AyushPandey218/Codequest',
    image: '/projects/codequest.webp',
  },
  {
    name: 'Verbo',
    year: 'Jan 2025',
    kind: 'Web app',
    tip: 'A real-time chat application with instant messaging, user authentication, and live message sync',
    description:
      'A real-time chat app with multiple chat rooms and random one-to-one matching. Sign in with Google or as a guest, then chat with reactions, voice messages and live online status.',
    highlights: [
      'Instant messaging over Socket.io',
      'Chat rooms plus random chat matching',
      'Message reactions and voice messages',
      'Google sign-in or guest mode',
    ],
    tech: ['React', 'TypeScript', 'Socket.io', 'Firebase', 'Tailwind CSS'],
    accent: '#a855f7',
    link: 'https://verbo-ochre.vercel.app/',
    linkType: 'live',
    code: 'https://github.com/AyushPandey218/Verbo',
    image: '/projects/verbo.webp',
  },
  {
    name: 'Lexis',
    year: 'Oct 2025',
    kind: 'Web game',
    tip: 'A fun, interactive word-guessing game inspired by Wordle',
    description:
      'A word-guessing game inspired by Wordle: find the hidden five-letter word in six tries, with colour-coded hints after every guess. It plays well with a physical or on-screen keyboard on desktop and mobile.',
    highlights: [
      'Full game logic with colour-coded feedback',
      'Daily win streaks saved in the browser',
      'Physical and on-screen keyboard support',
      'Responsive design for desktop and mobile',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS'],
    accent: '#f43f5e',
    link: 'https://lexis-sigma.vercel.app/',
    linkType: 'live',
    code: 'https://github.com/AyushPandey218/LEXIS',
    image: '/projects/lexis.webp',
  },
  {
    name: 'ResuMate',
    year: 'Dec 2025',
    kind: 'Web app',
    tip: 'A fully client-side, privacy-first resume builder with live preview',
    description:
      'A resume builder that runs entirely in the browser: no sign-up, no server, and your data never leaves your device. Edit with a live preview and export clean, ATS-friendly PDFs with clickable links.',
    highlights: [
      'Works offline, with auto-save in the browser',
      'Multiple resumes, templates and styling controls',
      'Text-based PDF export that ATS systems can read',
      'JSON import and export of resume data',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS'],
    accent: '#f59e0b',
    link: 'https://resumate-murex.vercel.app/',
    linkType: 'live',
    code: 'https://github.com/AyushPandey218/ResuMate',
    image: '/projects/resumate.webp',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
