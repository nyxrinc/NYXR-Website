// Cobalt, the browser NYXR works in. Facts come from the public release cobalt-v1.2.0 and the app itself.
export const cobaltSite = 'https://cobalt-browser.vercel.app/';
export const cobalt = {
  version: '1.2.0',
  size: '119 MB',
  download: 'https://github.com/nyxrinc/NYXR-Website/releases/download/cobalt-v1.2.0/Cobalt-Setup-1.2.0-x64.exe',
  notes: 'https://github.com/nyxrinc/NYXR-Website/releases/tag/cobalt-v1.2.0',
};

// Real photos of Cobalt 1.0.0 with an empty profile. glow = the light the site puts behind each one.
export const cobaltThemes = [
  { id: 'midnight-cobalt', name: 'Midnight', glow: '#4d7cff', says: 'a night lake' },
  { id: 'royal-azure', name: 'Azure', glow: '#2fa6e8', says: 'light through deep water' },
  { id: 'gilded-obsidian', name: 'Obsidian', glow: '#e2b54c', says: 'black stone with gold in it' },
  { id: 'aurora', name: 'Aurora', glow: '#4de3bd', says: 'northern lights over a forest' },
  { id: 'arctic-cobalt', name: 'Arctic', glow: '#a9c6ff', says: 'ice and a pale sky' },
  { id: 'blossom', name: 'Blossom', glow: '#ff8fc0', says: 'cherry blossom' },
];

export const cobaltSteps = [
  ['Ask', 'Type or say it in NYXR, or use the NYXR panel inside Cobalt.'],
  ['It reads', 'NYXR looks at the page the way you would: the text, the buttons and the boxes.'],
  ['It acts', 'It opens tabs, clicks, types and fills in forms. The page glows while it works.'],
  ['It checks', 'After each change it looks at the page again, and the panel marks what it could confirm.'],
];

export const cobaltAsks = [
  ['“Turn on Cobalt mode”', 'From now on, NYXR uses Cobalt for anything on the web.'],
  ['“Fill in this form for me”', 'Give it the details. It fills in the boxes and tells you what it did.'],
  ['“Summarise this page”', 'It reads the tab you have open and gives you the short version.'],
  ['“Play chess”', 'A whole game against the computer on Chess.com, move by move.'],
];

export const cobaltAlone = [
  { icon: 'folder', title: 'Spaces.', text: 'School, gaming and videos each get their own set of tabs. Dark websites, a reading view and translation are one click away.' },
  { icon: 'panel', title: 'Tabs down the side.', text: 'You can read every title, and pages get the full height of the window. Left, right or folded to icons.' },
  { icon: 'spark', title: 'Six themes that move.', text: 'Twelve pictures or your own, particle waves, a fluid cursor and a spotlight that follows you.' },
  { icon: 'shield', title: 'A shield from the start.', text: 'It blocks 33 well-known ad and tracking networks, and sites have to ask before they use your camera or microphone.' },
  { icon: 'nodes', title: 'A profile for each part of life.', text: 'School, work and family each get their own tabs, logins and look. You can sign in to Google in any of them.' },
  { icon: 'sliders', title: 'Four modes.', text: 'Balanced, Gaming, Focus and Eco. Gaming and Eco put background tabs to sleep and switch the effects off.' },
  { icon: 'folder', title: 'Bring your bookmarks.', text: 'Cobalt can import bookmarks and history from Chrome, and search with Brave, DuckDuckGo, Startpage or Google.' },
];

export const cobaltControl = [
  ['Stop is always there.', 'A glowing edge and a Stop button show whenever NYXR is working in your browser.'],
  ['The link stays on your PC.', 'Cobalt and NYXR talk directly on your computer, with a new key each time Cobalt starts.'],
  ['Passwords are off limits.', 'NYXR never reads or types into password boxes.'],
  ['The AI you choose sees the page.', 'To work on a page, NYXR sends what it needs to your AI provider. Keep that in mind on private pages.'],
  ['It plays fair.', 'In a chess game against a real person, NYXR won’t pick your moves.'],
];

export const cobaltNotYet = [
  'Passkeys and copy-protected video, such as Netflix, don’t work yet. Chrome extensions are new, and some won’t work.',
  'It’s for Windows 10 and 11, 64-bit. There is no Mac, Linux or phone version.',
  'It isn’t code-signed yet, so Windows may ask before it runs.',
  'Cobalt tells you about a new version; you install it yourself.',
];
