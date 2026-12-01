/**
 * Shared project + case-study data for hub cards and /projects/[slug] pages.
 */
export const PROJECTS = [
  {
    slug: 'swarm',
    title: 'Swarm',
    tagline: 'Privacy-first federated AI mesh on machines you own.',
    description:
      'Privacy-first federated AI workspace: local LLM nodes coordinated through federated RAG with zero data egress. MCP integrations and a relay architecture for peer discovery under latency constraints.',
    featured: true,
    order: 1,
    tech: ['Python', 'FastAPI', 'Ollama', 'RAG', 'MCP', 'Tailscale'],
    demoUrl: 'https://swarm.swayamdani.com',
    github: 'https://github.com/SwayamDani/swarm',
    screenshot: null,
    blogUrl: 'https://blogs.swayamdani.com',
    blogLabel: 'Deep writeup (coming soon)',
    accent: '#7c6cff',
    origin: {
      title: 'How the idea started',
      body: [
        'At the Qualcomm Multiverse Hackathon, the brief was edge intelligence — not another cloud chatbot. The tension was clear: useful AI assistants leak context to third-party APIs by default.',
        'Swarm started from a simple constraint: every token of personal data should stay on hardware the user controls, while still answering questions that span Gmail, Calendar, Slack, GitHub, and Notion.',
      ],
    },
    process: {
      title: 'How it was built',
      steps: [
        {
          label: 'Architecture',
          detail:
            'Split the system into Orchestrator (query planning + synthesis), Aligner nodes (local RAG with security tiers), and a client layer (web + Tauri). Nothing reaches a public LLM API.',
        },
        {
          label: 'Federated retrieval',
          detail:
            'Queries fan out to every Aligner, results are merged and reranked, then streamed back. Restricted chunks never leave the edge node — the orchestrator never sees them.',
        },
        {
          label: 'Networking & auth',
          detail:
            'Tailscale mesh for zero-trust WireGuard links, JWT + RBAC at the orchestrator, WebSocket streaming for token-by-token responses under real latency budgets.',
        },
      ],
    },
    outcomes: {
      title: 'What shipped',
      items: [
        'Working private AI mesh with local Ollama inference (llama3.1:8b / llama3.2:3b roles).',
        'MCP integrations across productivity surfaces without cloud data egress.',
        'Product site at swarm.swayamdani.com with docs-ready positioning.',
      ],
    },
  },
  {
    slug: 'password-manager',
    title: 'Password Security Assessment Tool',
    tagline: 'Know password health without sending the password in the clear.',
    description:
      'Full-stack app to assess password strength and check breach history via k-Anonymity API. Argon2 hashing, Redis caching, JWT auth, and a live analytics dashboard.',
    featured: true,
    order: 2,
    tech: ['Python', 'FastAPI', 'React', 'Redis', 'JWT', 'Argon2'],
    demoUrl: 'https://passwordmanager.swayamdani.com',
    github: 'https://github.com/SwayamDani/passwordManager',
    screenshot: '/assets/projects/password-manager.png',
    blogUrl: 'https://blogs.swayamdani.com',
    blogLabel: 'Deep writeup (coming soon)',
    accent: '#64ffda',
    origin: {
      title: 'How the idea started',
      body: [
        'Most “password checkers” either trust a black-box API with your full password or give vague strength meters. Neither teaches secure habits.',
        'The goal was a tool that feels like a product: breach awareness via k-Anonymity (only a hash prefix leaves the client), strong hashing for stored credentials, and a dashboard that makes risk visible.',
      ],
    },
    process: {
      title: 'How it was built',
      steps: [
        {
          label: 'Threat model first',
          detail:
            'Designed around never transmitting full passwords for breach checks. Used range queries against Have I Been Pwned–style APIs so only partial hashes travel the network.',
        },
        {
          label: 'API & auth',
          detail:
            'FastAPI backend with Argon2 for password hashing, JWT for stateless sessions, and Redis to cache expensive checks without leaking secrets.',
        },
        {
          label: 'Product surface',
          detail:
            'Interactive dashboard for real-time password health analytics — clarity over fear, so users actually change weak credentials.',
        },
      ],
    },
    outcomes: {
      title: 'What shipped',
      items: [
        'Production-style full-stack security tool with live demo at passwordmanager.swayamdani.com.',
        'End-to-end auth, caching, and breach-check pipeline suitable for a portfolio case study and interviews.',
      ],
    },
  },
  {
    slug: 'unirideshare',
    title: 'UniRideShare',
    tagline: 'Campus rideshare built for university ecosystems.',
    description:
      'Real-time college rideshare with geolocation, Firebase auth, dynamic route filtering, and in-app chat for safer ride coordination.',
    featured: true,
    order: 3,
    tech: ['React', 'Firebase', 'Firestore', 'Google Maps'],
    demoUrl: 'https://unirideshare.swayamdani.com',
    github: 'https://github.com/SwayamDani/unirideshare',
    screenshot: '/assets/projects/unirideshare.png',
    blogUrl: 'https://blogs.swayamdani.com',
    blogLabel: 'Deep writeup (coming soon)',
    accent: '#38bdf8',
    origin: {
      title: 'How the idea started',
      body: [
        'Generic rideshare ignores campus realities: dorms, class schedules, trust among students, and routes that only make sense inside a university network.',
        'UniRideShare was co-founded to make short campus trips safer and cheaper — with identity and chat that belong to the school community, not anonymous city-wide drivers.',
      ],
    },
    process: {
      title: 'How it was built',
      steps: [
        {
          label: 'Real-time core',
          detail:
            'Firebase auth + realtime data for ride posts, matching, and messaging so students see updates without refreshing.',
        },
        {
          label: 'Maps & filtering',
          detail:
            'Google Maps geolocation with dynamic route filtering — riders find trips that actually overlap their path, not noise from across town.',
        },
        {
          label: 'Trust UX',
          detail:
            'Designed flows around campus context: clear profiles, chat before commit, and coordination that feels safer than posting in random group chats.',
        },
      ],
    },
    outcomes: {
      title: 'What shipped',
      items: [
        'Live product presence at unirideshare.swayamdani.com.',
        'Working rideshare loop: post, filter, chat, coordinate — tailored to university life.',
      ],
    },
  },
  {
    slug: 'alphalens',
    title: 'AlphaLens',
    tagline: 'Quantitative signal research for a live stock universe.',
    description:
      'End-to-end async pipeline: financial news crawl, semantic embedding with sentence-transformers + pgvector, alpha feature generation, and Telegram alerts — with IC tracking and TimescaleDB backtesting.',
    featured: true,
    order: 4,
    tech: ['Python', 'FastAPI', 'TimescaleDB', 'pgvector'],
    demoUrl: null,
    github: null,
    screenshot: null,
    blogUrl: 'https://blogs.swayamdani.com',
    blogLabel: 'Deep writeup (coming soon)',
    accent: '#fbbf24',
    proprietary: true,
    origin: {
      title: 'How the idea started',
      body: [
        'Discretionary news reading does not scale. Institutional-style research needs a pipeline: ingest → embed → score → alert → measure decay.',
        'AlphaLens began as infrastructure for systematic signal research across a focused equity universe, not a demo chart pack.',
      ],
    },
    process: {
      title: 'How it was built',
      steps: [
        {
          label: 'Ingest & embed',
          detail:
            'Async news crawl into semantic embeddings (sentence-transformers) stored in PostgreSQL/pgvector with IVFFlat for retrieval at research speed.',
        },
        {
          label: 'Signal layer',
          detail:
            'Alpha feature generation with IC and signal-decay tracking so weak ideas die fast and strong ones get attention.',
        },
        {
          label: 'Ops',
          detail:
            'Multi-service orchestration, Railway deployment, TimescaleDB for time-series storage and backtesting, Telegram for real-time desk alerts.',
        },
      ],
    },
    outcomes: {
      title: 'What shipped',
      items: [
        'Production-oriented research stack covering crawl → embed → alpha → alert for a 50-stock universe.',
        'Kept proprietary — case study documents the system shape without exposing internal edge.',
      ],
    },
  },
  {
    slug: 'political-roadmap',
    title: 'Political Roadmap Generator',
    tagline: '18-slide campaign strategy from live political intelligence.',
    description:
      'AI-powered campaign strategy generator producing consultant-grade roadmaps in minutes via parallel scraping and LLaMA 3.1 analysis.',
    featured: true,
    order: 5,
    tech: ['Python', 'FastAPI', 'Next.js', 'LLaMA 3.1', 'Ollama'],
    demoUrl: null,
    github: 'https://github.com/SwayamDani/Election-analysis-and-prediction',
    screenshot: null,
    blogUrl: 'https://blogs.swayamdani.com',
    blogLabel: 'Deep writeup (coming soon)',
    accent: '#f472b6',
    origin: {
      title: 'How the idea started',
      body: [
        'Political strategy decks are slow and expensive when research is manual. Ground intelligence exists online — it just is not structured for decision-makers.',
        'Built as a HandsInTech system: turn multi-source political data into an 18-slide roadmap a campaign team can actually use.',
      ],
    },
    process: {
      title: 'How it was built',
      steps: [
        {
          label: 'Parallel intelligence',
          detail:
            'Scraping across ~10 categories in parallel, then correlating session-aware sources into a coherent brief.',
        },
        {
          label: 'Domain LLM',
          detail:
            'LoRA-adapted LLaMA 3.1-8B with RAG so recommendations stay grounded in crawled evidence, not generic LLM fluff.',
        },
        {
          label: 'Delivery',
          detail:
            'FastAPI serving + Next.js surface producing consultant-grade output in 2–3 minutes.',
        },
      ],
    },
    outcomes: {
      title: 'What shipped',
      items: [
        'End-to-end proprietary generator used in a real internship context.',
        'Demonstrated LoRA + RAG + product API as a single shipped system.',
      ],
    },
  },
  {
    slug: 'crawlit',
    title: 'Crawlit',
    tagline: 'Async crawler with login, dedupe, and link graphs.',
    description:
      'Modular async crawler with login support, deduplication, and error resilience — HTML parsing, link graphs, and metadata with ~70% lower latency vs a sync baseline.',
    featured: false,
    order: 6,
    tech: ['Python', 'Asyncio', 'SQLite', 'BeautifulSoup'],
    demoUrl: null,
    github: 'https://github.com/SwayamDani/crawlit',
    screenshot: null,
    blogUrl: null,
    accent: '#94a3b8',
    origin: {
      title: 'How the idea started',
      body: [
        'Needed a crawler that survives logins, duplicates, and partial failures — not a weekend BeautifulSoup script.',
      ],
    },
    process: {
      title: 'How it was built',
      steps: [
        {
          label: 'Async core',
          detail: 'Asyncio pipeline with resilient error handling and deduplication.',
        },
        {
          label: 'Analysis',
          detail: 'Link graph generation and site metadata for downstream research tools.',
        },
      ],
    },
    outcomes: {
      title: 'What shipped',
      items: ['Open-source crawler used as infrastructure for later AI/data projects.'],
    },
  },
  {
    slug: 'styleai',
    title: 'StyleAI',
    tagline: 'Outfit recommendations with OpenAI + DALL·E.',
    description:
      'AI fashion tool generating personalized outfit recommendations and visual insights.',
    featured: false,
    order: 7,
    tech: ['OpenAI', 'DALL·E', 'React', 'Node.js'],
    demoUrl: 'https://outfit-creator-one.vercel.app/',
    github: 'https://github.com/SwayamDani/outfit_creator',
    screenshot: '/assets/projects/styleai.png',
    blogUrl: null,
    accent: '#a78bfa',
    origin: { title: 'How the idea started', body: ['Explored generative UI for personal style advice.'] },
    process: {
      title: 'How it was built',
      steps: [{ label: 'Stack', detail: 'React + Node with OpenAI/DALL·E for text and image recommendations.' }],
    },
    outcomes: { title: 'What shipped', items: ['Live demo on Vercel.'] },
  },
  {
    slug: 'drai',
    title: 'DR.ai',
    tagline: 'Medical Q&A with GPT-3.5 on Streamlit.',
    description: 'Streamlit medical Q&A app with GPT-3.5 for accessible health information.',
    featured: false,
    order: 8,
    tech: ['Python', 'Streamlit', 'GPT-3.5'],
    demoUrl: 'https://web-production-4a51.up.railway.app/',
    github: 'https://github.com/SwayamDani/DR.ai',
    screenshot: '/assets/projects/drai.png',
    blogUrl: null,
    accent: '#34d399',
    origin: { title: 'How the idea started', body: ['Bear Hack project exploring accessible medical Q&A.'] },
    process: {
      title: 'How it was built',
      steps: [{ label: 'Stack', detail: 'Streamlit front-end with GPT-3.5 for answers.' }],
    },
    outcomes: { title: 'What shipped', items: ['Hackathon demo deployed on Railway.'] },
  },
  {
    slug: 'travel-planner',
    title: 'Travel Planner',
    tagline: 'API-driven itineraries with SQL caching.',
    description: 'Flask itinerary generator with SQL caching based on user preferences.',
    featured: false,
    order: 9,
    tech: ['Flask', 'SQL', 'API Integration'],
    demoUrl: 'https://itinerary-generator-chi.vercel.app/',
    github: 'https://github.com/SwayamDani/itinerary_generator',
    screenshot: '/assets/projects/travel-planner.png',
    blogUrl: null,
    accent: '#fb923c',
    origin: { title: 'How the idea started', body: ['Wanted personalized travel plans without blank-page planning.'] },
    process: {
      title: 'How it was built',
      steps: [{ label: 'Stack', detail: 'Flask + SQL cache + external APIs for itinerary generation.' }],
    },
    outcomes: { title: 'What shipped', items: ['Live itinerary generator on Vercel.'] },
  },
  {
    slug: 'casino',
    title: 'Casino Game Suite',
    tagline: 'C++ casino sim with OOP and GTEST.',
    description:
      'Interactive C++ casino — Poker, Roulette, Blackjack, Slots — with OOP, file handling, RNG, and full GTEST coverage.',
    featured: false,
    order: 10,
    tech: ['C++', 'CMake', 'GTEST', 'OOP'],
    demoUrl: null,
    github: 'https://github.com/SwayamDani/Casino',
    screenshot: null,
    blogUrl: null,
    accent: '#e2e8f0',
    origin: { title: 'How the idea started', body: ['Systems coursework project focused on clean OOP and tests.'] },
    process: {
      title: 'How it was built',
      steps: [{ label: 'Engineering', detail: 'CMake + GTEST, file persistence, and multiple game modules.' }],
    },
    outcomes: { title: 'What shipped', items: ['Tested C++ suite on GitHub.'] },
  },
];

export function getProject(slug) {
  return PROJECTS.find((p) => p.slug === slug) || null;
}

export function getFeaturedProjects() {
  return PROJECTS.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}

export function getOtherProjects() {
  return PROJECTS.filter((p) => !p.featured).sort((a, b) => a.order - b.order);
}

export function getAllProjectSlugs() {
  return PROJECTS.map((p) => p.slug);
}
