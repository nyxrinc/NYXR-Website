// One route per product area; also used to emit static hosting entry points.
export const pages = [
  {id:'cobalt',path:'/cobalt/',label:'Cobalt browser',group:'Discover',
   description:'Cobalt is our own free browser for Windows, and NYXR can work in it: open pages, read them, click and fill in forms while you watch, with a Stop button. Tabs down the side, six moving themes and a built-in shield.'},
  {id:'deskbuddy',path:'/deskbuddy/',label:'NYXR DeskBuddy',group:'Discover',
   description:'A Wi-Fi speaker with a microphone, built on an ESP32. Hold F8 on your PC and talk; NYXR does it and DeskBuddy answers. One-click setup, finds your PC by itself, measured on the real board.'},
  {id:'nyxr5',path:'/nyxr-5-8/',label:'Introducing NYXR 5.8',group:'Discover',
   description:'NYXR 5.8, On Top of Everything: a JARVIS layer over your whole screen, a new look, and football games and shooters with real 3D people. Plus Cobalt, DeskBuddy and homework from your real textbook page. Measured, with honest numbers.'},
  {id:'blog',path:'/blog/',label:'Blog',group:'Discover',
   description:'Notes from the NYXR core: what we built, how we measured it and what we haven’t got right yet. The latest: NYXR 5.8 and how it got on top of your screen.'},
  {id:'games',path:'/games/',label:'Game Studio',group:'Workspace',
   description:'Describe a game and play it. In NYXR 5, Game Studio works like an IDE: open a project folder, chat on the left, your game on the right, every version saved.'},
  {
    id: 'openjarvis',
    path: '/openjarvis/',
    label: 'OpenJarvis',
    group: 'Intelligence',
    description:
      'Use local Ollama or explicit cloud models through NYXR’s manual OpenJarvis bridge, with Windows Credential Manager key storage and NYXR’s own action tools.',
  },
  {
    id: 'phone',
    path: '/phone/',
    label: 'Phone companion',
    group: 'Workspace',
    description:
      'Meet NYXR’s Android companion: same-Wi-Fi pairing, supported phone tasks, exact confirmations and clear beta availability.',
  },
  {
    id: 'updates',
    path: '/updates/',
    label: 'Release notes',
    group: 'Release',
    description:
      'NYXR 5.8 and every earlier release: what changed, exact download versions and honest test results.',
  },
  {
    id: 'students',
    path: '/students/',
    label: 'For students',
    group: 'Workspace',
    description: 'Homework help that reads your textbook page and solves the questions, with maths shown properly. A tutor for your PDFs, quizzes, flashcards, mind maps and a study plan.',
  },
  {
    id: 'slideshows',
    path: '/slideshows/',
    label: 'Slideshows',
    group: 'Workspace',
    description:
      'Make a slide deck on any topic in Studio or Student: pick a style, get pictures and speaker notes, and download an editable PowerPoint.',
  },
  {
    id: 'onscreen',
    path: '/on-screen/',
    label: 'On-screen mode',
    group: 'Workspace',
    description:
      'Press Ctrl+Alt+J and NYXR lies over your whole screen like a helmet display, while you keep working in your apps.',
  },
  {
    id: 'videos',
    path: '/videos/',
    label: 'Videos',
    group: 'Workspace',
    description:
      'Type a topic and NYXR makes an animated video: script, voice, music, captions and pictures, as an MP4 in the shape you need.',
  },
  {
    id: 'overview',
    path: '/',
    label: 'Home',
    group: 'Discover',
    description:
      'Meet NYXR, your personal AI assistant for Windows. Think, build, automate and learn in a workspace of your own. NYXR 5.8 is here: it lies over your whole screen when you want it, has a new look, and builds much better games.',
  },
  {
    id: 'features',
    path: '/features/',
    label: 'Features',
    group: 'Discover',
    description:
      'Explore NYXR coding, voice, Windows tools, Student, Game Studio and what’s new in NYXR 5.8, each honestly labelled: available, new, next or planned.',
  },
  {
    id: 'chat',
    path: '/chat/',
    label: 'Chat',
    group: 'Workspace',
    description:
      'Persistent conversations, streaming responses and context that stays with your work.',
  },
  {
    id: 'coding',
    path: '/coding/',
    label: 'Projects & coding',
    group: 'Workspace',
    description: 'Build any kind of project: websites, browser and pygame games, desktop and command-line apps. Each type gets a starter, a sandboxed run or preview, and checks that fit.',
  },
  {
    id: 'computer',
    path: '/computer-use/',
    label: 'Computer use',
    group: 'Workspace',
    description: 'How NYXR plans computer tasks, acts with tools and verifies the outcome. It can work in Cobalt, our own browser, and you always see a Stop button.',
  },
  {
    id: 'voice',
    path: '/voice/',
    label: 'Voice & hands-free',
    group: 'Workspace',
    description:
      'Hold F8 to talk, Write for me with a grammar score, voice presets and interface sounds. In NYXR 5, a hands-free bar works from any app.',
  },
  {
    id: 'hud',
    path: '/modes/',
    label: 'HUD & full screen',
    group: 'Workspace',
    description: 'A full desktop workspace, an expanded canvas or a compact side companion.',
  },
  {
    id: 'skills',
    path: '/skills/',
    label: 'Skills',
    group: 'Intelligence',
    description: 'Choose task-scoped skills for coding, research, debugging and computer use.',
  },
  {
    id: 'macros',
    path: '/macros/',
    label: 'Macros',
    group: 'Intelligence',
    description:
      'Do a task once and NYXR repeats it. It finds buttons by name, shows every step in plain words and asks when it is stuck.',
  },
  {
    id: 'providers',
    path: '/providers/',
    label: 'AI providers',
    group: 'Intelligence',
    description:
      'Connect your own AI providers, explicit local Ollama or the OpenJarvis text bridge. Explore task-compatible routing and secure API key storage.',
  },
  {
    id: 'personalization',
    path: '/personalization/',
    label: 'Personalization',
    group: 'Intelligence',
    description: 'Preview NYXR themes, from NEXUS to NYXR 5’s Nemesis, and explore conversation, voice and appearance preferences.',
  },
  {
    id: 'intelligence',
    path: '/core/',
    label: 'N Intelligence Core',
    group: 'Intelligence',
    description:
      'The context, models, tools and verification behind NYXR, with the central core and Write for me in beta 3.',
  },
  {
    id: 'demo',
    path: '/demo/',
    label: 'Interactive demo',
    group: 'Discover',
    description: 'Follow a scripted NYXR workflow in your browser. No live AI or desktop actions.',
  },
  {
    id: 'in-motion',
    path: '/film/',
    label: 'Product film',
    group: 'Discover',
    description: 'See the real NYXR desktop interface in a short, isolated showcase recording.',
  },
  {
    id: 'gallery',
    path: '/gallery/',
    label: 'Gallery',
    group: 'Discover',
    description: 'Explore real NYXR app captures, including Chat, Macros, HUD and personalization.',
  },
  {
    id: 'pricing',
    path: '/pricing/',
    label: 'Pricing & plans',
    group: 'Discover',
    description:
      'Free NYXR Core with your own AI providers or local models. Preview planned Plus, Student Plus and Teams services, with no subscriptions or charges today.',
  },
  {
    id: 'download',
    path: '/download/',
    label: 'Download',
    group: 'Release',
    description:
      'Download NYXR 5.8 for Windows: one-click install and a guided setup for your AI and voice, plus the NYXR DeskBuddy firmware. Also the previous NYXR 4. Checksums and requirements.',
  },
  {
    id: 'documentation',
    path: '/guide/',
    label: 'Quick guide',
    group: 'Information',
    description:
      'Set up NYXR providers, OpenJarvis cloud keys, Chrome, voice, Background Replies and the same-Wi-Fi Android tester.',
  },
  {
    id: 'privacy',
    path: '/privacy/',
    label: 'Privacy Policy',
    group: 'Information',
    description:
      'NYXR Privacy Policy: local data, optional Firebase accounts, Chrome Native Messaging and provider content sharing.',
  },
  {
    id: 'terms',
    path: '/terms/',
    label: 'Terms and Conditions',
    group: 'Information',
    description:
      'Conditions for using the NYXR website, product information, provider integrations and pricing disclosures.',
  },
  {
    id: 'contact',
    path: '/contact/',
    label: 'Contact',
    group: 'Information',
    description:
      'Contact the NYXR team at nyxrinc@gmail.com for questions, feedback, support or privacy requests.',
  },
  {
    id: 'provenance',
    path: '/captures/',
    label: 'Capture provenance',
    group: 'Information',
    description:
      'How the real NYXR screenshots and product film were made in an isolated showcase.',
  },
  {
    id: 'about',
    path: '/about/',
    label: 'About NYXR',
    group: 'Information',
    description:
      'Meet NYXR, a desktop AI workspace for conversation, coding, voice and automation: Now NYXR 5.',
  },
];

export const pageByPath = Object.fromEntries(pages.map((page) => [page.path, page]));
export const pageById = Object.fromEntries(pages.map((page) => [page.id, page]));
export const normalizePath = (path) => (path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`);
