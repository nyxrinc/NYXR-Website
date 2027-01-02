// Every product page as a short story: one idea per screen, words on the left. Facts come from the app and its release notes.
const S = '/screenshots/';
const home = { src: S + 'nyxr5-home.webp', alt: 'NYXR’s Home in its Nemesis look: the core, a greeting and the dock' };
export const stories = {
  nyxr5: { title: 'NYXR 5.8.\nOn top of\neverything.', lead: 'A layer over your whole screen, a new look, and games with real 3D people.', core: '0.76,0.5,0.23', go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'Over every app.', p: 'Press Ctrl+Alt+J. NYXR lies over your screen like a helmet display, and your clicks still reach your apps.', pic: { src: S + 'nyxr58-onscreen.webp', alt: 'On-screen mode: thin glowing rings, open windows, reminders and a Stop button around the edges of the desktop', w: 1920, h: 1080 }, link: ['See on-screen mode', '/on-screen/'] },
    { t: 'One picture.\nNo boxes.', p: 'Every theme is a scene now, and everything else floats calmly on top of it.', pic: { src: S + 'nyxr58-home.webp', alt: 'NYXR’s new home in the Aurora theme, with northern lights behind the whole window', w: 1920, h: 1200 } },
    { t: '3D people\nin your games.', p: 'Footballers who dribble and shoot, soldiers who take cover. With faces, clothes and proper moves.', pic: { src: S + 'nyxr58-shooter.webp', alt: 'A shooter built in NYXR: a guard in a small southern town at sunset', w: 1920, h: 1080 } },
    { t: 'It notices more.', p: 'NYXR plays your game first. It sends it back when the mouse turns the wrong way or a part is missing.', day: true },
    { t: 'It keeps going.', p: 'Give a project hours to work. A limit or a lost connection no longer loses what it made.', rows: [['Claude’s own app', 'can build your project, on a free plan too'], ['Roblox Studio', 'describe a game and NYXR builds it there'], ['Free 3D models', 'fetched while it builds, CC0 only']], core: '0.78,0.5,0.17' },
  ] },
  onscreen: { title: 'Like a helmet\ndisplay.', lead: 'NYXR over your whole screen, while you keep using your PC.', pic: { src: S + 'nyxr58-onscreen.webp', alt: 'On-screen mode: thin glowing rings, open windows, reminders and a Stop button around the edges of the desktop', w: 1920, h: 1080 }, go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'Ctrl+Alt+J.', p: 'The same keys bring it and put it away. Clicks go straight through to the app below.', core: '0.8,0.5,0.15' },
    { t: 'All at hand.', p: 'Everything NYXR can do on your computer sits on one ring.', rows: [['Hold to talk', 'say it, and NYXR does it'], ['What’s on my screen?', 'or ask about one part of it'], ['Write for me', 'straight into the app you are in'], ['Macros', 'one click'], ['Arrange windows', 'side by side, in a moment']] },
    { t: 'You see it all.', p: 'The time, your reminders, open windows and how busy your PC is. Each theme gives it its own colour.', day: true },
    { t: 'Stop is\nalways there.', p: 'The red ring stops whatever NYXR is doing.', core: '0.9,0.5,0' },
  ] },
  videos: { title: 'Your topic.\nIn motion.', lead: 'One sentence is enough. NYXR makes the whole film: story, voice, pictures, music and captions.', core: '0.9,0.5,0', film: { src: '/videos/made-by-nyxr.mp4', type: 'video/mp4', poster: '/screenshots/made-by-nyxr.webp', label: 'A short animated film NYXR made from one sentence', credit: 'Made by NYXR from “Why do cats purr?”, without a voice. Icons by Streamline, CC BY 4.0.' }, go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'Stickmen\nwith feelings.', p: 'Write one sentence. NYXR writes the story, acts it out and films it.', pic: { src: S + 'nyxr571-stickman.webp', alt: 'A stickman cartoon NYXR made: a boy buys a two-dollar ice cream', w: 1600, h: 900 } },
    { t: 'In this town…', p: 'Block people, one strange rule. Here the mayor is a cat.', pic: { src: S + 'nyxr571-town.webp', alt: 'A block town cartoon NYXR made: two people visit Mayor Whiskers, a cat, at the office', w: 1600, h: 900 } },
    { t: 'Every shape.', p: 'Wide, tall, square, portrait or cinema. From 15 seconds to five minutes.', rows: [['Explainers', 'how something works, step by step'], ['Stories', 'with the same drawn people in every scene'], ['Lessons and quizzes', 'for school'], ['Facts, news, promos', 'and more kinds']] },
    { t: 'Your voice.', p: 'Films speak through your own ElevenLabs or Fish Audio key. Without one they stay silent, with music and text.', day: true },
    { t: 'Change it\nafterwards.', p: 'Say what should change, edit one sentence, or switch the look and the shape. NYXR draws it again.', core: '0.8,0.5,0.15' },
    { t: 'Drawn on\nyour PC.', p: 'The film is animated and saved on your computer, as an MP4 you can upload anywhere.', facts: [['60', 'kinds of scenes'], ['200+', 'ways for things to move, enter and change']] },
  ] },
  features: { title: 'Everything\nit can do.', lead: 'One app on your PC. Say what you need in your own words.', core: '0.77,0.48,0.2', go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'Make', rows: [['Websites and apps', 'built, tried out and repaired', '/coding/'], ['Games', 'played to the end before you get them', '/games/'], ['Videos', 'a topic in, an animated film out', '/videos/'], ['On-screen mode', 'NYXR over everything you do', '/on-screen/'], ['Slides', 'five styles, ready for PowerPoint', '/slideshows/'], ['Songs and pictures', 'from one sentence']] },
    { t: 'Do', rows: [['Use your PC', 'with its own cursor and a Stop button', '/computer-use/'], ['Work in a browser', 'in Cobalt, while you watch', '/cobalt/'], ['Repeat a routine', 'record it once, run it again', '/macros/'], ['Remind you', 'at the time you say']] },
    { t: 'Learn', rows: [['Homework', 'from the real textbook page', '/students/'], ['Your PDFs', 'ask, practise, remember', '/students/'], ['Show me how', 'it rings the real button on your screen']] },
    { t: 'Talk', rows: [['Hold F8', 'in any app', '/voice/'], ['Write for me', 'into any box you click', '/voice/'], ['Hinglish', 'it answers in your language'], ['DeskBuddy', 'a speaker for your desk', '/deskbuddy/']] },
  ] },
  chat: { title: 'Ask.\nKeep going.', lead: 'A chat that remembers what you were doing yesterday.', pic: { src: S + 'theme-nemesis.webp', alt: 'A real NYXR chat planning three days in Tokyo', w: 1650, h: 920 }, go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'Type “/”.\nSee it all.', p: 'Every command appears the moment you type a slash.', pic: { src: S + 'nyxr5-commands.webp', alt: 'The command list open in NYXR' } },
    { t: 'It checks\nits answers.', rows: [['Maths', 'solved two ways, then with a calculator'], ['Code', 'run before you see it'], ['Word limits', 'counted'], ['Research', 'with the pages it really read']] },
  ] },
  coding: { title: 'Describe it.\nOpen it.', lead: 'Projects turns a sentence into something you can use: a website, an Android app or a Windows program.', core: '0.77,0.5,0.21', go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'From words\nto working.', rows: [['You describe it', 'and add pictures if you like'], ['NYXR builds it', 'you watch it appear'], ['NYXR tries it', 'buttons, forms, phone screen'], ['You get it', 'with an Open button']] },
    { t: 'Not happy?\nGo back.', p: 'Every step is saved. One click takes you back to any of them.' , core: '0.8,0.5,0.15' },
    { t: 'Your rules.', p: 'Give a project its own rules, skills and tools. Or let a second AI read the work with fresh eyes.', day: true },
  ] },
  games: { title: 'Say a game.\nPlay it.', lead: 'Game Studio builds it beside your chat. Every message changes it.', pic: { src: S + 'fullscreen.webp', alt: 'Game Studio: the chat on the left, Neon Rush on the right', w: 1650, h: 920 }, go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'Iron Ashes.', p: 'A steam train, a dead desert and one last bridge, in 3D.', pic: { src: '/made/iron-ashes.webp', alt: 'Iron Ashes, a 3D game made with NYXR', w: 1280, h: 800 } },
    { t: 'Baaja!', p: 'A brass band keeps a whole street awake until sunrise.', pic: { src: '/made/baaja.webp', alt: 'Baaja!, a tower defence game made with NYXR', w: 1280, h: 800 } },
    { t: 'It plays\nbefore you do.', p: 'NYXR tests the controls with real keys and clicks, and lets a robot try to win. What breaks is repaired.', core: '0.78,0.5,0.17' },
    { t: 'Yours to keep.', p: 'Each version is a page in your own folder. It opens in any browser.', day: true },
  ] },
  students: { title: 'Homework,\nfrom the\nreal page.', lead: 'Say the book, the page and the question. NYXR opens the official PDF and solves it step by step.', core: '0.78,0.5,0.2', go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'Your chapters,\nalive.', p: 'Add a PDF. Ask about it, get quizzed, or turn it into flashcards.', pic: { src: S + 'student.webp', alt: 'The Student area in NYXR’s Rain look', w: 1650, h: 920 } },
    { t: 'A week\nthat works.', rows: [['Today', 'what’s due'], ['Learn', 'a tutor at your speed'], ['Revise', 'cards that come back at the right time'], ['Make', 'slides, mind maps and diagrams'], ['Plan', 'your exams']] },
    { t: 'Check it, too.', p: 'NYXR shows its steps and links the page, so you can see where an answer comes from. Scanned pages need text recognition first.', day: true },
  ] },
  slideshows: { title: 'A topic in.\nA deck out.', lead: 'Pick one of five looks. NYXR writes the slides, finds pictures and adds speaker notes.', core: '0.77,0.5,0.21', go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'Still yours.', p: 'Download it as a PowerPoint file and change every word.', core: '0.8,0.5,0.15' },
    { t: 'Change the look\nin one click.', p: 'The text stays, the style changes.', day: true },
  ] },
  computer: { title: 'It uses\nyour PC.', lead: 'Give NYXR a goal. It opens the apps, clicks, types and checks that it worked.', core: '0.77,0.5,0.21', go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'You always\nsee it.', p: 'NYXR has its own cursor. A banner tells you when it is working, with a Stop button beside it.', keys: [['Ctrl + Alt + Backspace', 'stops everything']] },
    { t: 'It asks first.', p: 'A message to a friend waits for your OK.', core: '0.8,0.5,0.15' },
    { t: 'On the web,\nin Cobalt.', p: 'NYXR reads the page, does one thing, then looks again.', day: true, link: ['Meet Cobalt', '/cobalt/'] },
  ] },
  voice: { title: 'Hold F8.\nJust talk.', lead: 'From any app. Let go, and NYXR gets to work.', typed: ['Make slides on the water cycle', 'Chrome kholo', 'Explain this graph', 'Focus for 25 minutes'], core: '0.76,0.5,0.15', wave: true, go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'Write for me.', id: 'write-for-me', p: 'Click any text box and say it. NYXR types it in, with the grammar fixed if you want. It never presses Enter.', pic: { src: S + 'voice-dock.webp', alt: 'The hands-free bar with its Chat and Write for me switch', w: 420, h: 236, small: true } },
    { t: 'Four keys.', keys: [['F2', 'the hands-free bar, on and off'], ['F8', 'hold to talk'], ['Ctrl + Alt + A', 'ask about your screen'], ['Ctrl + Alt + Backspace', 'stop everything']] },
    { t: 'Its voice,\nyour pick.', p: 'Choose how NYXR sounds, or keep it silent. Your speech service turns your words into text.', day: true },
  ] },
  providers: { title: 'Your AI.\nYour choice.', lead: 'NYXR works with the plans and keys you already have. It adds nothing to your bill.', core: '0.77,0.5,0.21', go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'One click.', p: 'Signed in to one of these on your PC? NYXR finds it and never sees your login.', rows: [['Claude Code', 'your Claude plan'], ['Codex', 'your ChatGPT plan'], ['Antigravity', 'your Google account'], ['OpenCode', 'free models']] },
    { t: 'Or a key.', p: 'NYXR opens the right page, then tests the key before it saves it.', day: true, rows: [['Free to start', 'Gemini, Groq, OpenRouter, NVIDIA'], ['Your own account', 'OpenAI, Mistral, Kimi, GLM'], ['On your PC', 'Ollama, if you switch it on']] },
    { t: 'One runs out.\nThe next\ncarries on.', p: 'Free limits belong to each company and can change. NYXR tells you when it switches.', core: '0.79,0.5,0.17', link: ['What things cost', '/pricing/'] },
  ] },
  hud: { title: 'Beside\nyour work.', lead: 'Make NYXR narrow and keep it at the edge of your screen.', pic: { src: S + 'hud.webp', alt: 'NYXR in a narrow window, with a reminder it just set', w: 380, h: 740, tall: true }, go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'Or let it\nfill the screen.', pic: home }, { t: 'Gone when\nyou don’t\nneed it.', p: 'One shortcut shows and hides it.', keys: [['Ctrl + Shift + Space', 'show or hide NYXR']], day: true },
  ] },
  skills: { title: 'Teach it\nyour way.', lead: 'A skill tells NYXR how to do one kind of work. It uses it only when it helps.', core: '0.77,0.5,0.21', go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'Some to\nstart with.', rows: [['/coding', 'for building'], ['/research', 'for finding out'], ['/debugging', 'for repairs'], ['/taste', 'for things that look good']] },
    { t: 'For one task,\nor always.', p: 'Use a skill once, or pin it to a project.', day: true },
  ] },
  macros: { title: 'Show it once.', lead: 'Do a task once, and NYXR does it again whenever you like.', core: '0.77,0.5,0.21', go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'Or just\nsay it.', p: 'Write what it should do. NYXR writes the steps, and you check them first.', pic: { src: S + 'nyxr571-macros.webp', alt: 'The Macros page with five steps NYXR wrote from one sentence: open Notepad, wait, type, save, open Classroom', w: 1280, h: 630 } },
    { t: 'It knows\nthe button.', p: 'NYXR finds a button by its name, so a window may move or change size.', day: true },
    { t: 'You stay\nin charge.', keys: [['F5', 'end a recording'], ['Esc', 'stop a running macro'], ['/macro', 'run one from a chat']] },
    { t: 'Stuck?\nIt says why.', p: 'Then you choose: try again, skip or stop. What you type into a password box is never saved.', core: '0.8,0.5,0.15' },
  ] },
  personalization: { title: 'Make it\nfeel like you.', lead: 'Change how NYXR looks, sounds and talks. Or just ask: “Change the theme to Rain.”', pic: home, looks: true, go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'It remembers\nwhat you like.', p: 'Short answers or long ones, casual or serious. You can read and change everything it remembers.', core: '0.79,0.5,0.17' },
  ] },
  intelligence: { title: 'Inside\nthe core.', lead: 'An AI model thinks. NYXR gives it hands, a memory and somebody who checks.', core: '0.76,0.5,0.25', go: ['Download NYXR 5.8', '/download/'], parts: [
    { t: 'What happens\nafter you ask.', rows: [['It understands', 'your words and what you did before'], ['It chooses', 'the right AI and tools'], ['It acts', 'one step at a time'], ['It checks', 'did that really work?']] },
    { t: 'Quiet when\nyou are.', p: 'With Home open and still, NYXR uses almost no processor time. Nothing moves in a window you aren’t looking at.', facts: [['16–31 ms', 'of processor time in 30 seconds']], day: true },
  ] },
  deskbuddy: { title: 'NYXR,\non your desk.', lead: 'DeskBuddy is a little Wi-Fi speaker with a microphone. You build it, NYXR does the rest.', device: true, core: '0.8,0.5,0', go: ['Build your own', '#build'], parts: [
    { t: 'Hold F8.\nTalk. Let go.', p: 'DeskBuddy listens, NYXR does it, and the answer comes from your desk.', core: '0.77,0.52,0.13', wave: true },
    { t: 'Measured on\nour own.', facts: [['10 s', 'from power-on to connected'], ['1.8 s', 'to answer “What time is it?”'], ['0', 'buttons to press on the device']] },
    { t: 'Private.', p: 'It talks only to NYXR on your own network, with its own pairing code.', day: true },
  ] },
  cobalt: { title: 'A browser\nof its own.', lead: 'Cobalt is our free browser for Windows. NYXR can work in it while you watch.', pic: { src: '/cobalt/royal-azure.webp', alt: 'Cobalt’s home page in its Azure theme', w: 1456, h: 908 }, go: ['Download Cobalt', 'cobalt'], extra: ['Cobalt’s website', 'site'], parts: [
    { t: 'Ask.\nWatch.\nDone.', rows: [['It reads', 'the text, the buttons and the boxes'], ['It acts', 'opens tabs, clicks and fills in forms'], ['It checks', 'looks at the page again after each step']] },
    { t: 'You keep\ncontrol.', p: 'A glowing edge and a Stop button show when NYXR is working. It never reads or types passwords.', pic: { src: '/cobalt/midnight-cobalt.webp', alt: 'Cobalt in its Midnight theme', w: 1456, h: 908 } },
    { t: 'Your main\nbrowser?', rows: [['It opens your links', 'and web pages and PDFs from your PC'], ['Real full screen', 'for YouTube, or any page with F11'], ['Private tabs', 'forgotten when you close them'], ['Extensions', 'from the Chrome Web Store, new in 1.1']] },
    { t: 'Good on\nits own.', day: true, rows: [['Tabs down the side', 'so you can read every title'], ['A shield', 'against 33 ad and tracking networks'], ['Profiles', 'school, work and family'], ['Six themes', 'that move with your cursor']] },
    { t: 'Not yet.', p: 'Passkeys and Netflix don’t work, and some Chrome extensions won’t either. There is no Mac or phone version, and Windows may ask before it opens, because Cobalt isn’t code-signed.', core: '0.8,0.5,0.14' },
  ] },
  'in-motion': { title: 'See it move.', lead: 'Twenty seconds inside an earlier NYXR, filmed from the real app.', film: true, core: '0.9,0.5,0', go: ['Download NYXR 5.8', '/download/'], parts: [] },
  gallery: { title: 'The real app.', lead: 'No drawings. Every picture is NYXR, with a made-up name.', pic: home, go: ['How they were made', '/captures/'], parts: [
    { t: 'Ask anything.', pic: { src: S + 'theme-nemesis.webp', alt: 'A chat in NYXR', w: 1650, h: 920 } }, { t: 'Play it here.', pic: { src: S + 'fullscreen.webp', alt: 'Game Studio', w: 1650, h: 920 } }, { t: 'Rain on\nthe glass.', pic: { src: S + 'theme-rain.webp', alt: 'NYXR’s Rain theme', w: 1650, h: 920 } }, { t: 'All in reach.', pic: { src: S + 'nyxr5-quick.webp', alt: 'The Quick Features sheet' } },
  ] },
  phone: { title: 'Your phone,\ntoo.', lead: 'An Android companion in testing. Your phone and PC talk over the same Wi-Fi.', core: '0.77,0.5,0.21', go: ['Get the test version', '/download/#exhibition-test'], extra: ['Set it up', '/guide/#exhibition-test'], parts: [
    { t: 'Ask your PC.\nYour phone\ndoes it.', rows: [['“Show my phone battery”', 'it reads it'], ['“Mute my phone”', 'it asks, then does it'], ['“Text Jamie I’m on my way”', 'you check the message first']] },
    { t: 'Still a test.', p: 'It isn’t part of the normal download. Android 10 or newer, both devices on the same Wi-Fi. Calls through your PC don’t work.', day: true },
  ] },
  openjarvis: { title: 'Your model,\nNYXR’s hands.', lead: 'OpenJarvis is an optional bridge from the older NYXR 4. It lets a model you choose do the thinking.', core: '0.77,0.5,0.21', go: ['Set it up', '/guide/#openjarvis'], extra: ['All the AIs', '/providers/'], parts: [
    { t: 'Here, or\nin the cloud.', rows: [['On your PC', 'a model you already installed with Ollama'], ['In the cloud', 'your own account and key, saved in Windows']] },
    { t: 'You switch\nit on.', p: 'NYXR never starts it by itself. It can only read and write text; NYXR does the clicking.', day: true },
  ] },
};
