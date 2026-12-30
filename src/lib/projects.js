/**
 * Shared project + case-study data for hub cards and /projects/[slug] pages.
 */
export const PROJECTS = [
  {
    slug: 'tidani',
    title: 'TiDani',
    dates: 'Mar 2026 – now',
    tagline: 'Ask questions across your team’s files without uploading them.',
    description:
      'Each computer runs a small Rust node that indexes its own files and keeps them there. A Cloudflare control plane sends each question to the computers likely to hold the answer, and the reply cites the files it used. TiDani was called Swarm until December 2026.',
    featured: true,
    order: 1,
    tech: ['Rust', 'TypeScript', 'Cloudflare Workers', 'React', 'Electron', 'ONNX Runtime', 'Terraform'],
    demoUrl: 'https://tidani.tech',
    github: 'https://github.com/SwayamDani/TiDani',
    screenshot: null,
    blogUrl: null,
    origin: {
      title: 'How the idea started',
      body: [
        'It began as Swarm at the Qualcomm Multiverse Hackathon, where the brief was edge intelligence. Most AI assistants send your context to third-party APIs by default.',
        'The constraint has stayed the same since: files live on the computers that own them, and only the passages a question needs are sent.',
      ],
    },
    process: {
      title: 'The parts',
      steps: [
        {
          label: 'Node',
          detail:
            'A Rust agent watches the folders you share and builds a local index: keyword search plus int8 embeddings, run on the CPU with ONNX Runtime. Spreadsheets also load into a local SQL store. The node checks access levels itself before anything leaves the machine.',
        },
        {
          label: 'Control plane',
          detail:
            'TypeScript on Cloudflare Workers, D1 and Durable Objects handles sign-in, workspaces and access rules. The router learns which computers answer which kinds of question, so it asks fewer of them over time.',
        },
        {
          label: 'Question pipeline',
          detail:
            'Classifies the question, searches the chosen computers in parallel, reranks the passages, runs SQL for spreadsheet questions, and streams an answer with citations.',
        },
      ],
    },
    walkthrough: {
      title: 'One question, start to finish',
      steps: [
        {
          label: 'Access is settled first',
          detail:
            'The control plane issues a signed grant for each computer it may ask. The grant names the session, the computer and the highest access level allowed.',
        },
        {
          label: 'The router picks computers',
          detail:
            'Each computer shares coded summaries of its index: topic centroids and Bloom filters of the words and file names it holds. The router compares the question with those, and reads only summaries at or below the asker’s level.',
        },
        {
          label: 'Computers search themselves',
          detail:
            'Each one verifies the grant, then runs keyword and vector search together. The access filter runs inside the search, before a passage can be ranked.',
        },
        {
          label: 'Results are checked again',
          detail:
            'The control plane drops any passage above the grant’s level, even though the computer has already filtered it.',
        },
        {
          label: 'The answer streams back',
          detail:
            'Passages from every computer are merged and reranked, and the language model answers with citations. The passages are used for that question and then dropped.',
        },
      ],
    },
    decisions: {
      title: 'Decisions and why',
      steps: [
        {
          label: 'Rewrite the node in Rust',
          detail:
            'The first version was Python, with ChromaDB, BM25 and DuckDB each holding part of the index. The Rust node replaced the search index with one encrypted SQLite database and memory-mapped vector files.',
        },
        {
          label: 'One transaction per file',
          detail:
            'A file’s chunks, keywords and vectors change together or not at all. An edited file cannot return its old text, because the stores can no longer disagree.',
        },
        {
          label: 'Store one bit per dimension',
          detail:
            'Each passage’s vector is kept as sign bits. The question’s vector stays at full precision, which recovers part of the ranking quality at no storage cost.',
        },
        {
          label: 'Keep the index off the cloud',
          detail:
            'Cloudflare holds no file content and no embedding of a document passage. The cost is that a computer has to be online to be searched.',
        },
        {
          label: 'Refuse before guessing',
          detail:
            'If nothing relevant is found, the search says so.',
        },
      ],
    },
    figures: {
      title: 'In numbers',
      steps: [
        {
          label: '48 bytes',
          detail:
            'Size of the sign-bit vector stored for each passage.',
        },
        {
          label: 'A quarter',
          detail:
            'Most the index may use, relative to the size of the files it covers. This is the design budget.',
        },
        {
          label: '741',
          detail:
            'Rust tests in the node’s repository.',
        },
        {
          label: '256-bit',
          detail:
            'Storage key, generated on each computer and never sent off it.',
        },
      ],
    },
    limits: {
      title: 'Known limits',
      items: [
        'The Rust node has no packaged installer yet. You build it from source.',
        'The node’s security tests run on Linux only.',
        'It cannot protect files from malware running under your own account while the computer is unlocked.',
      ],
    },
    outcomes: {
      title: 'What shipped',
      items: [
        'Web and desktop apps from one React codebase, live at tidani.tech.',
        'An Apache 2.0 repository with an end-to-end test stack that runs in Docker.',
        'A written security model for the node that names the test behind each claim.',
      ],
    },
  },
  {
    slug: 'password-manager',
    title: 'Password Security Assessment Tool',
    dates: 'Mar – May 2025',
    tagline: 'Checks saved passwords against known breaches by sharing five characters of a hash.',
    description:
      'The server hashes each password and sends the first five characters to Have I Been Pwned. A dashboard flags passwords that are weak, reused or old.',
    featured: true,
    order: 2,
    tech: ['Python', 'FastAPI', 'Next.js', 'Redis', 'JWT', 'Argon2'],
    demoUrl: 'https://passwordmanager.swayamdani.com',
    github: 'https://github.com/SwayamDani/passwordManager',
    screenshot: '/assets/projects/password-manager.png',
    blogUrl: '/blog/behind-the-scenes-creating-a-password-security-assessment-tool',
    blogLabel: 'How I built it',
    origin: {
      title: 'How the idea started',
      body: [
        'Most “password checkers” either trust a black-box API with your full password or give vague strength meters. Neither teaches secure habits.',
        'I wanted breach checks through k-Anonymity, where the breach service only sees a hash prefix, plus encryption for saved credentials and a dashboard that shows the risk.',
      ],
    },
    process: {
      title: 'How it was built',
      steps: [
        {
          label: 'Threat model first',
          detail:
            'The breach service never receives a full password or a full hash. The server sends a five-character prefix to Have I Been Pwned and compares the returned suffixes itself.',
        },
        {
          label: 'API & auth',
          detail:
            'FastAPI backend with Argon2 for password hashing, JWT for stateless sessions, and Redis to rate-limit repeated login attempts.',
        },
        {
          label: 'Product surface',
          detail:
            'A live dashboard of password health, written to get people to change weak passwords without scaring them.',
        },
      ],
    },
    walkthrough: {
      title: 'One breach check, start to finish',
      steps: [
        {
          label: 'Hash',
          detail:
            'The server takes the SHA-1 hash of the password, which is 40 characters long.',
        },
        {
          label: 'Send a prefix',
          detail:
            'It sends the first five characters to the Pwned Passwords range API.',
        },
        {
          label: 'Receive candidates',
          detail:
            'The API returns every known suffix that starts with that prefix, each with a count of how often it has appeared in breaches.',
        },
        {
          label: 'Compare locally',
          detail:
            'The server looks for its own suffix in the list. The API never learns which suffix it was looking for, or whether there was a match.',
        },
      ],
    },
    decisions: {
      title: 'Decisions and why',
      steps: [
        {
          label: 'Three treatments for three secrets',
          detail:
            'The login password is hashed with Argon2, because it never needs to be read back. Saved account passwords are encrypted with Fernet, because they do. SHA-1 is used only for the breach lookup, because that is the format the breach database uses.',
        },
        {
          label: 'Derive the encryption key',
          detail:
            'The key that protects saved passwords comes from PBKDF2.',
        },
        {
          label: 'Slow down guessing',
          detail:
            'Redis counts login attempts per address and blocks further tries once the limit is reached. Two-factor sign-in with authenticator codes is available as well.',
        },
        {
          label: 'Two databases',
          detail:
            'SQLite for local development and PostgreSQL in production, with a migration script between them.',
        },
      ],
    },
    figures: {
      title: 'In numbers',
      steps: [
        {
          label: '5 of 40',
          detail:
            'Hash characters shared with the breach service.',
        },
        {
          label: '100,000',
          detail:
            'PBKDF2 iterations used to derive the encryption key.',
        },
        {
          label: '90 days',
          detail:
            'Age at which a saved password is flagged for a change.',
        },
        {
          label: '5',
          detail:
            'Strength checks: length, uppercase, lowercase, digits and symbols.',
        },
      ],
    },
    limits: {
      title: 'Known limits',
      items: [
        'The app’s own server does see the password. Only the outside breach service is kept from it.',
        'The strength score counts character types, so a predictable password can still score well.',
      ],
    },
    outcomes: {
      title: 'What shipped',
      items: [
        'A live demo at passwordmanager.swayamdani.com.',
        'Sign-in, breach checks, reuse detection and a password generator working end to end.',
      ],
    },
  },
  {
    slug: 'unirideshare',
    title: 'UniRideShare',
    dates: 'Nov 2024 – Mar 2025',
    tagline: 'Ride sharing for students on the same campus.',
    description:
      'Students start or join a ride group to the airport, the metro or home, then sort out details in the group chat. Firebase handles sign-in and live updates. Google Maps draws the route.',
    featured: true,
    order: 3,
    tech: ['React', 'Firebase', 'Firestore', 'Google Maps'],
    demoUrl: 'https://unirideshare.swayamdani.com',
    github: 'https://github.com/SwayamDani/unirideshare',
    screenshot: '/assets/projects/unirideshare.png',
    blogUrl: null,
    origin: {
      title: 'How the idea started',
      body: [
        'Generic rideshare ignores campus realities: dorms, class schedules, trust among students, and routes that only make sense inside a university network.',
        'UniRideShare was co-founded to make short campus trips safer and cheaper, with student profiles and a group chat before anyone gets in a car.',
      ],
    },
    process: {
      title: 'How it was built',
      steps: [
        {
          label: 'Real-time core',
          detail:
            'Firebase sign-in, with ride groups and messages in Firestore so students see updates without refreshing.',
        },
        {
          label: 'Maps',
          detail:
            'Google Maps shows the route from each group’s starting point to its destination.',
        },
        {
          label: 'Trust UX',
          detail:
            'Designed flows around campus context: clear profiles, chat before commit, and coordination that feels safer than posting in random group chats.',
        },
      ],
    },
    walkthrough: {
      title: 'One ride, start to finish',
      steps: [
        {
          label: 'Create a group',
          detail:
            'A student picks a type of trip, a start and a destination from Google’s place search, a date and the number of seats.',
        },
        {
          label: 'Find a group',
          detail:
            'Other students browse open groups and filter by type of trip, such as airport, metro or on campus.',
        },
        {
          label: 'Join',
          detail:
            'Joining adds the student to the group, which then appears in their own list of rides.',
        },
        {
          label: 'Plan',
          detail:
            'The group page shows the driving route with directions, next to a group chat.',
        },
        {
          label: 'Leave',
          detail:
            'Leaving removes the student from the group so someone else can take the place.',
        },
      ],
    },
    decisions: {
      title: 'Decisions and why',
      steps: [
        {
          label: 'Groups instead of drivers',
          detail:
            'City apps match one rider with one driver. Students heading to the same airport need to find each other, so the ride group is the main object in the app.',
        },
        {
          label: 'Chat stored under each group',
          detail:
            'Messages live in a collection inside their group. The chat subscribes to that collection only, and new messages appear without a refresh.',
        },
        {
          label: 'No server to run',
          detail:
            'Firebase provides sign-in and the database, so the React app talks to it directly.',
        },
      ],
    },
    outcomes: {
      title: 'What shipped',
      items: [
        'A live site at unirideshare.swayamdani.com.',
        'The full loop: create a group, join one, chat, and see the route.',
      ],
    },
  },
  {
    slug: 'alphalens',
    title: 'AlphaLens',
    dates: 'Feb – Apr 2026',
    tagline: 'News-driven signal research across 50 stocks.',
    description:
      'Crawls financial news, embeds it, scores signals and sends Telegram alerts. Tracks information coefficient and decay to show which signals hold up.',
    featured: true,
    order: 4,
    tech: ['Python', 'FastAPI', 'TimescaleDB', 'pgvector'],
    demoUrl: null,
    github: null,
    screenshot: null,
    blogUrl: null,
    proprietary: true,
    origin: {
      title: 'How the idea started',
      body: [
        'One person can only read so much news. Systematic research needs a pipeline that ingests, embeds, scores, alerts and then measures decay.',
        'AlphaLens began as infrastructure for systematic signal research across a fixed set of 50 stocks.',
      ],
    },
    process: {
      title: 'How it was built',
      steps: [
        {
          label: 'Ingest & embed',
          detail:
            'Async news crawl into semantic embeddings (sentence-transformers) stored in PostgreSQL/pgvector with an IVFFlat index for fast retrieval.',
        },
        {
          label: 'Signal layer',
          detail:
            'Alpha feature generation with IC and signal-decay tracking so weak signals are dropped early.',
        },
        {
          label: 'Ops',
          detail:
            'Multi-service orchestration, Railway deployment, TimescaleDB for time-series storage and backtesting, Telegram for real-time alerts.',
        },
      ],
    },
    walkthrough: {
      title: 'One article, start to finish',
      steps: [
        {
          label: 'Crawl',
          detail:
            'An async crawler collects financial news.',
        },
        {
          label: 'Embed',
          detail:
            'An AI worker turns each article into a vector with sentence-transformers and stores it in PostgreSQL through pgvector.',
        },
        {
          label: 'Score',
          detail:
            'Features extracted from the text become signals for the stocks in the 50-stock universe.',
        },
        {
          label: 'Alert',
          detail:
            'The notifier sends signals to Telegram as they are generated.',
        },
        {
          label: 'Measure',
          detail:
            'Each signal is compared with what the price did next, and its accuracy is tracked as time passes.',
        },
      ],
    },
    decisions: {
      title: 'Decisions and why',
      steps: [
        {
          label: 'Judge signals by information coefficient',
          detail:
            'The information coefficient is the correlation between a signal and the return that follows it. It puts one number on whether a signal predicts anything.',
        },
        {
          label: 'Track decay',
          detail:
            'A signal that works for a day and one that works for two weeks need different handling. Decay shows how long the information lasts.',
        },
        {
          label: 'Coordinate through the database',
          detail:
            'The crawler, AI worker, notifier and API share PostgreSQL and do not call each other. One can restart without taking down the rest.',
        },
        {
          label: 'One database for text, vectors and prices',
          detail:
            'pgvector handles similarity search and TimescaleDB handles time series, both inside PostgreSQL. Backtests can join news to prices in one query.',
        },
      ],
    },
    figures: {
      title: 'In numbers',
      steps: [
        {
          label: '50',
          detail:
            'Stocks in the universe.',
        },
        {
          label: '4',
          detail:
            'Services: crawler, AI worker, notifier and API.',
        },
      ],
    },
    limits: {
      title: 'Known limits',
      items: [
        'The code and the signals are private, so this page has no performance figures.',
      ],
    },
    outcomes: {
      title: 'What shipped',
      items: [
        'A deployed pipeline from news crawl to Telegram alert for 50 stocks.',
        'The code is private. This page covers the shape of the system, not the signals.',
      ],
    },
  },
  {
    slug: 'political-roadmap',
    title: 'Political Roadmap Generator',
    dates: 'Jun – Sep 2025',
    tagline: 'An 18-slide campaign strategy built from live political data.',
    description:
      'Scrapes 10 categories of sources in parallel. A LoRA-tuned LLaMA 3.1-8B with retrieval then writes the deck in 2 to 3 minutes.',
    featured: true,
    order: 5,
    tech: ['Python', 'FastAPI', 'Next.js', 'LLaMA 3.1', 'Ollama'],
    demoUrl: null,
    github: 'https://github.com/SwayamDani/Election-analysis-and-prediction',
    screenshot: null,
    blogUrl: null,
    origin: {
      title: 'How the idea started',
      body: [
        'Political strategy decks are slow and expensive when research is manual. The information is online, but nobody has organised it for the people making decisions.',
        'Built as a HandsInTech system: turn multi-source political data into an 18-slide roadmap a campaign team can use.',
      ],
    },
    process: {
      title: 'How it was built',
      steps: [
        {
          label: 'Parallel intelligence',
          detail:
            'Scrapes 10 categories in parallel, which made data collection 60% faster, then correlates the sources into one brief.',
        },
        {
          label: 'Domain LLM',
          detail:
            'LoRA-adapted LLaMA 3.1-8B with RAG so each recommendation is grounded in crawled evidence.',
        },
        {
          label: 'Delivery',
          detail:
            'A FastAPI backend and Next.js front end return the finished deck in 2 to 3 minutes.',
        },
      ],
    },
    walkthrough: {
      title: 'One deck, start to finish',
      steps: [
        {
          label: 'Input',
          detail:
            'The user picks a party, an election type (Lok Sabha or Vidhan Sabha) and, for state elections, a state.',
        },
        {
          label: 'Collect, 45 to 75 seconds',
          detail:
            'A crawler searches 10 categories at once, including recent developments, regional issues, opposition activity, demographics and media coverage.',
        },
        {
          label: 'Retrieve',
          detail:
            'Survey data, party profiles and crawled text are embedded and searched with FAISS, so the model works from evidence on that party and state.',
        },
        {
          label: 'Write, 90 to 120 seconds',
          detail:
            'LLaMA 3.1-8B writes the 18 slides in order.',
        },
        {
          label: 'Export, about 5 seconds',
          detail:
            'The roadmap is saved as a text file with an executive summary.',
        },
      ],
    },
    decisions: {
      title: 'Decisions and why',
      steps: [
        {
          label: 'Run the model ourselves',
          detail:
            'The model is served through Ollama, with no paid API behind it. LoRA adapters shift an 8B model toward political analysis without retraining all of it.',
        },
        {
          label: 'Fix the structure',
          detail:
            'The deck always has six parts of three slides: foundation, tactics, demographics, communication, operations and measuring success. The model fills in a plan and does not invent the outline.',
        },
        {
          label: 'Cache finished analysis',
          detail:
            'Results are stored in SQLite and reused for similar requests, which cut generation cost by 60%.',
        },
        {
          label: 'Batch requests in production',
          detail:
            'The inference stack ran in containers on AWS ECS Fargate, with async batching and caching to hold response times under load.',
        },
      ],
    },
    figures: {
      title: 'In numbers',
      steps: [
        {
          label: '18',
          detail:
            'Slides in every deck.',
        },
        {
          label: '15,000+',
          detail:
            'Words in a full roadmap.',
        },
        {
          label: '2 to 3 minutes',
          detail:
            'Total time from request to export.',
        },
        {
          label: '60%',
          detail:
            'Less data collection time after moving to parallel searches.',
        },
      ],
    },
    outcomes: {
      title: 'What shipped',
      items: [
        'A working generator, built during the HandsInTech internship.',
        'LoRA tuning, retrieval and the API running as one system.',
      ],
    },
  },
  {
    slug: 'crawlit',
    title: 'Crawlit',
    dates: 'May – Jun 2025',
    tagline: 'An async Python crawler, published on PyPI.',
    description:
      'Sync and async engines, JavaScript rendering through Playwright, and robots.txt support. The async pipeline cut latency by about 70% against a synchronous baseline.',
    featured: false,
    order: 6,
    tech: ['Python', 'asyncio', 'Playwright'],
    demoUrl: null,
    github: 'https://github.com/SwayamDani/crawlit',
    screenshot: null,
    blogUrl: null,
    origin: {
      title: 'How the idea started',
      body: [
        'Needed a crawler that survives logins, duplicates, and partial failures.',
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
    walkthrough: {
      title: 'One crawl, start to finish',
      steps: [
        {
          label: 'Check the rules',
          detail:
            'The crawler reads robots.txt, including any crawl delay, and picks up sitemaps listed there.',
        },
        {
          label: 'Fetch',
          detail:
            'Pages are fetched breadth first, with rate limits per domain. Sites that need JavaScript can be rendered in a real browser through Playwright.',
        },
        {
          label: 'Skip repeats',
          detail:
            'Each page’s content is hashed with SHA-256 so duplicates are dropped.',
        },
        {
          label: 'Extract',
          detail:
            'Extractors pull out tables, forms, images, keywords, PDF text and structured data.',
        },
      ],
    },
    decisions: {
      title: 'Decisions and why',
      steps: [
        {
          label: 'Two engines, one interface',
          detail:
            'The sync and async crawlers share the same API, so a script can move to async without a rewrite.',
        },
        {
          label: 'Budgets',
          detail:
            'A crawl can be capped by pages, bandwidth or time, so it cannot run away.',
        },
      ],
    },
    figures: {
      title: 'In numbers',
      steps: [
        {
          label: '70%',
          detail:
            'Lower latency than the synchronous baseline.',
        },
        {
          label: '646',
          detail:
            'Tests in the repository.',
        },
      ],
    },
    outcomes: {
      title: 'What shipped',
      items: ['Version 1.0.0 on PyPI, MIT licensed.', 'Used as infrastructure for later AI and data projects.'],
    },
  },
  {
    slug: 'styleai',
    title: 'StyleAI',
    tagline: 'Outfit suggestions in text and pictures.',
    description:
      'Upload photos of your clothes. GPT-4 suggests outfits and DALL·E 3 draws them.',
    featured: false,
    order: 7,
    tech: ['React', 'Node.js', 'Firebase', 'GPT-4', 'DALL·E 3'],
    demoUrl: 'https://outfit-creator-one.vercel.app/',
    github: 'https://github.com/SwayamDani/outfit_creator',
    screenshot: '/assets/projects/styleai.png',
    blogUrl: null,
    origin: { title: 'How the idea started', body: ['An experiment in using generated images for style advice.'] },
    process: {
      title: 'How it was built',
      steps: [{ label: 'Stack', detail: 'React front end, Express server, Firebase sign-in, and OpenAI models for text and images.' }],
    },
    outcomes: { title: 'What shipped', items: ['Live demo on Vercel.'] },
  },
  {
    slug: 'drai',
    title: 'DR.ai',
    tagline: 'A chat app for health questions.',
    description:
      'A hackathon project that answers health questions with GPT-4o and suggests what to ask next.',
    featured: false,
    order: 8,
    tech: ['Python', 'Flask', 'GPT-4o'],
    demoUrl: null,
    github: 'https://github.com/SwayamDani/DR.ai',
    screenshot: '/assets/projects/drai.png',
    blogUrl: null,
    origin: { title: 'How the idea started', body: ['Bear Hack project exploring accessible medical Q&A.'] },
    process: {
      title: 'How it was built',
      steps: [{ label: 'Stack', detail: 'Flask backend with GPT-4o through the OpenAI Assistants API.' }],
    },
    outcomes: { title: 'What shipped', items: ['A working hackathon demo. It is no longer hosted.'] },
  },
  {
    slug: 'travel-planner',
    title: 'Travel Planner',
    tagline: 'Day-by-day itineraries for any city.',
    description:
      'Type a city, a number of days and a season. The app returns a daily plan with estimated costs.',
    featured: false,
    order: 9,
    tech: ['Node.js', 'Express', 'GPT-3.5'],
    demoUrl: 'https://itinerary-generator-chi.vercel.app/',
    github: 'https://github.com/SwayamDani/itinerary_generator',
    screenshot: '/assets/projects/travel-planner.png',
    blogUrl: null,
    origin: { title: 'How the idea started', body: ['Wanted personalized travel plans without blank-page planning.'] },
    process: {
      title: 'How it was built',
      steps: [{ label: 'Stack', detail: 'An Express server that parses the request and asks GPT-3.5 for the plan.' }],
    },
    outcomes: { title: 'What shipped', items: ['Live itinerary generator on Vercel.'] },
  },
  {
    slug: 'casino',
    title: 'Casino Game Suite',
    dates: 'Apr – Jun 2024',
    tagline: 'Poker, roulette, blackjack and slots in C++.',
    description:
      'Built by a team of four. A command-line casino with saved player state, adjustable house edge and full GoogleTest coverage.',
    featured: false,
    order: 10,
    tech: ['C++', 'CMake', 'GTEST', 'OOP'],
    demoUrl: null,
    github: 'https://github.com/SwayamDani/Casino',
    screenshot: null,
    blogUrl: null,
    origin: { title: 'How the idea started', body: ['Systems coursework project focused on clean OOP and tests.'] },
    process: {
      title: 'How it was built',
      steps: [{ label: 'Engineering', detail: 'CMake + GTEST, file persistence, and multiple game modules.' }],
    },
    decisions: {
      title: 'Decisions and why',
      steps: [
        {
          label: 'Inheritance for the games',
          detail:
            'Poker, roulette, blackjack and slots are separate modules built on shared classes, so betting and balances work the same way in each.',
        },
        {
          label: 'Odds that match real tables',
          detail:
            'The random number generator is calibrated to real casino probabilities, and the house edge can be changed.',
        },
        {
          label: 'Memory checks',
          detail:
            'Valgrind was used to find leaks, and CMake builds the game and its tests.',
        },
      ],
    },
    figures: {
      title: 'In numbers',
      steps: [
        {
          label: '61',
          detail:
            'GoogleTest cases in the repository.',
        },
        {
          label: '4',
          detail:
            'Games and four authors.',
        },
      ],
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
