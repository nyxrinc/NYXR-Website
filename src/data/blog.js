// NYXR blog. Every number here was measured on NYXR's own engine; each post names where its data lives.

export const posts = [
  {
    id: 'nyxr-5-8',
    date: '2027-01-03',
    dateLabel: '3 January 2027',
    tag: 'RELEASE · ON TOP OF EVERYTHING',
    title: 'NYXR 5.8, On Top of Everything.',
    summary:
      'NYXR can lie over your whole screen now, it has a new look, and its games have real 3D people in them. Here is what was hard about it.',
    sections: [
      {
        heading: 'A window you can click through',
        body: [
          'On-screen mode covers the whole screen, but it must never be in your way. So it lets every click through, except on its own buttons.',
          'The first version flickered, and sometimes stopped reacting. The reason was small: a part we use to let clicks through also hid the whole layer for a moment, every time the pointer crossed a button. NYXR does that switch itself now.',
        ],
      },
      {
        heading: 'What a day of football taught it',
        body: ['We let a free AI build a football game for a minute, an hour and a working day. The same problems came back again and again.'],
        list: [
          ['The ball stuck to the foot', 'Dribbling now means touches: the ball rolls ahead and the player runs after it.'],
          ['Everybody had the same face', 'NYXR has a kit of 3D people with different faces, hair and builds.'],
          ['A mouse that turned the wrong way', 'One AI built a shooter where right was left, and our tester missed it. It now compares pictures before and after the turn.'],
        ],
      },
      {
        heading: 'A bug we have to own up to',
        body: [
          'NYXR 5.7.1 started, but some things behind it did not: macro shortcuts, schedules, DeskBuddy and the links to your browser and phone. One line in the wrong place stopped everything after it, and only a hidden log said so.',
          'It is fixed, and every build is now started and asked for these parts before it is released.',
        ],
        note: 'What it still can’t do: on-screen mode covers one monitor, and a game that looks great still needs you to say what feels wrong.',
      },
    ],
    sources:
      'Measured on a Windows 11 PC between 29 December 2026 and 3 January 2027 with the NYXR 5.8 source and Gemini 4 Hydrogen through Antigravity.',
  },
  {
    id: 'nyxr-5-7',
    date: '2026-12-29',
    dateLabel: '29 December 2026',
    tag: 'RELEASE · MADE TO PLAY',
    title: 'NYXR 5.7, Made to Play: it makes films now.',
    summary:
      'Type a topic, get an animated video. And games got bigger, easier to steer and better tested. Here is how the films work, and what went wrong on the way.',
    sections: [
      {
        heading: 'A film is a plan, not a picture',
        body: [
          'Most AI video tools paint every frame. That is slow, costly, and letters come out wrong. NYXR does it differently: your AI writes a plan with the sentences and the scenes, and NYXR’s own film engine draws it on your PC. Text stays sharp, and numbers stay right.',
          'There are 60 kinds of scenes, from a map to a chemical cycle to a chat on a phone, in 18 looks. A film of a minute takes a few minutes to make.',
        ],
      },
      {
        heading: 'What practising taught it',
        body: ['We let NYXR make film after film and looked at every scene.'],
        list: [
          ['The octopus that was a swimming pool', 'It looked for a photo of an octopus in blue water and proudly showed a garden with a pool. Now the AI checks what each photo shows, and rather draws the thing than shows a wrong one.'],
          ['The glass of red water', 'A film about drinking water filled a glass in the colour of its theme: red. Liquids have their own colours now.'],
          ['A headline nobody printed', 'A history film showed our own words under the name of a real newspaper. That is not fair to the paper, so NYXR’s newspapers no longer carry a real name.'],
        ],
      },
      {
        heading: 'Games you can steer without thinking',
        body: [
          'People who played NYXR’s games told us the same things: the pointer vanished, a key got stuck, the tilting camera gave them a headache. All three are gone, and a check makes sure they stay away.',
          'NYXR also has a kit for whole cities now, and its robot player drives through every mission before you get the game.',
        ],
        note: 'What it still can’t do: the films are animated graphics, not filmed or painted scenes. And a free AI sometimes gets a fact wrong, so read the story before you upload it.',
      },
    ],
    sources:
      'Measured on a Windows 11 PC on 29 December 2026 with the NYXR 5.7 source, Gemini 4 Hydrogen through Antigravity and a Fish Audio voice. Your times depend on your AI, your voice service and your PC.',
  },
  {
    id: 'nyxr-5-6',
    date: '2026-12-25',
    dateLabel: '25 December 2026',
    tag: 'RELEASE · MADE BEAUTIFUL',
    title: 'NYXR 5.6, Made Beautiful: working was only half of it.',
    summary:
      'NYXR 5.5 made things that work. Then we looked at them honestly, and some were dull. So NYXR practised: website after website, game after game, each one marked and picked apart. Here is what it learned, and what we got wrong ourselves.',
    sections: [
      {
        heading: 'A page can work and still be boring',
        body: [
          'Our early websites passed every check. The links worked, the forms worked, and you still scrolled past everything. The text was long, the lists were longer, and nothing happened on the way down.',
          'Now NYXR plans what each part of a page does when you reach it. Things pop up, rows glide and then rest at each card, headlines arrive letter by letter. The words got shorter. And before you see anything, it checks that each photo shows what the text next to it says.',
        ],
      },
      {
        heading: 'A robot that plays to the end',
        body: [
          'Every new game is played by a robot with the real keys, much faster than a person. That sounds like a simple test. It kept finding things that no screenshot shows.',
        ],
        list: [
          ['A heist in 97 seconds', 'The robot walked out with the painting and was never caught once. A game that can’t be lost isn’t a game, so NYXR now sends those back for more danger.'],
          ['34 minutes between two puddles', 'In a haunted hotel the robot cleaner couldn’t decide which mess to mop first, and wandered between them for half an hour of game time. Our check blamed a slow PC. Now it notices when nobody gets any further.'],
          ['A fault that wasn’t there', 'Our mouse test ran during a game’s ending scene, where the camera moves by itself, and called the controls broken. The AI looked for that bug for two rounds. That mistake was ours.'],
        ],
      },
      {
        heading: 'One call instead of two',
        body: [
          'NYXR used to ask your AI what kind of request it had, and then ask again for the answer. For an ordinary question both now happen in one go. The same question with Gemini Hydrogen took about 24 seconds before and about 11 after.',
        ],
      },
      {
        heading: 'A hole we closed',
        body: [
          'While testing we found that a few requests could still reach your apps after you had switched Computer control off. Off has to mean off. It is closed, and a test now goes through every kind of task NYXR knows to make sure it stays that way.',
        ],
        note: 'What it still can’t do: the robot can tell that a game can be won, not that it is fun. That is still up to you. And a free AI takes longer than a paid one.',
      },
    ],
    sources:
      'Measured on a Windows 11 PC on 25 December 2026, with the NYXR 5.6 source and Gemini 4 Hydrogen through Antigravity: single questions, a handful of runs. Your times depend on your AI and your connection.',
  },
  {
    id: 'nyxr-5-5',
    date: '2026-12-23',
    dateLabel: '23 December 2026',
    tag: 'RELEASE · MADE REAL',
    title: 'NYXR 5.5, Made Real: it builds the thing, then uses it.',
    summary:
      'An AI can write a thousand lines in a minute, and the button still does nothing. NYXR 5.5 builds what you ask for, opens it, uses it like a person would and fixes what breaks. Then it can put your site online. Here is how, what we measured, and what it still can’t do.',
    sections: [
      {
        heading: 'The code was never the hard part',
        body: [
          'We gave NYXR and other tools the same job many times this month. The code nearly always looked right. The trouble started when somebody opened it: a page with dead photos, a timetable with the wrong weekday, a Windows app that opened and never showed its result.',
          'So 5.5 is less about writing and more about everything after it. NYXR builds the project for real, opens the result out of sight, and tries it.',
        ],
      },
      {
        heading: 'It uses what it made',
        body: [
          'With every app or site, the AI also writes down how it should be used: open the booking page, pick a date three days from now, choose four people, see the total, press Book. NYXR then does exactly that, in a real browser or on the real Windows program, and sends pictures and failures back to the same AI.',
          'It also opens every page on a computer and a phone, presses the buttons, and looks for things people notice first: text you can hardly read, rows that don’t line up, a photo that never loads, a link that goes nowhere.',
        ],
        table: {
          caption: 'The same AI and the same request for a Windows app, scored on our own 100-point list, December 2026',
          head: ['GPT-6 Luna, medium effort', 'Score'],
          rows: [
            ['In NYXR, before this work', '30.7'],
            ['In NYXR, after it', '76.5'],
          ],
        },
        note: 'This was a rematch: we improved NYXR after seeing it fail, then ran the same request again, once each. It shows that trying the app out helps. It doesn’t show that NYXR is best at everything, and in both runs some totals were still wrong.',
      },
      {
        heading: 'Pictures, without the dead links',
        body: [
          'AIs type photo addresses from memory, and many of those photos no longer exist. NYXR doesn’t let them. It searches free photo collections itself, saves the photo and writes the photographer’s name on the page.',
          'Some things have no free photo: the one tent in the one valley you just made up. For those, NYXR asks your own Gemini to make the picture. Google allows only a few of those a week (we ran into that limit tonight), so when none can be made NYXR looks for a real photo of the same kind of thing. The page says it was made with AI. If you want real photos only, say so and it makes none.',
        ],
      },
      {
        heading: 'What we measured tonight',
        table: {
          caption: 'One Windows 11 PC with 8 GB of memory, 23 December 2026',
          head: ['', 'Result'],
          rows: [
            ['Camp website from one sentence: 3 pages, 10 pictures (Gemini 4 Hydrogen)', '9 min 31 s, checks and repairs included'],
            ['Pottery shop: 4 pages, basket, checkout, class booking (nothing picked, so Gemini 4 Hydrogen)', '21 min; about 7 of them waiting for an overloaded photo site, which NYXR now cuts short'],
            ['Climbing gym website: 4 pages, timetable, booking (Claude Sonnet 5.6)', '17 min, checks and repairs included'],
            ['App for sharing trip money (Gemini 4 Hydrogen)', '5 min 19 s'],
            ['Pictures on the camp website before tonight’s fixes', '3 of 10'],
            ['Pictures after them', '10 of 10'],
            ['Making 4 pictures with Gemini', '31 s'],
            ['From pressing Publish to a public address', '14 s'],
            ['How much of our weekly Gemini limit the camp website used', 'about 1%'],
          ],
        },
      },
      {
        heading: 'Online with one button',
        body: [
          'Publish puts your website online through your own free Vercel account. NYXR uploads only the website’s files, opens the new address the way a stranger would, and tells you if Vercel is keeping it private. It never publishes by itself, and it never writes over another project of yours.',
        ],
      },
      {
        heading: 'When an AI runs out',
        body: [
          'Everybody’s plan has a limit, and it always ends in the middle of something. NYXR now starts with Gemini 4 Hydrogen, goes on with Claude Sonnet 5.6 and then Codex, and in Projects the next one reads the files and finishes the job. You see a short line when that happens. If you’d rather keep your Claude plan for yourself, switch it off in Settings.',
          'You can also pick OpenCode’s free models or use your own NVIDIA key. NYXR never switches to those by itself, because some free models keep what you type.',
        ],
      },
      {
        heading: 'What testing caught',
        list: [
          ['A busy server looked like “no photos”', 'The free photo library was overloaded one night, and NYXR took “ask me later” for “I have none”. A whole site came out with three photos. Now it keeps asking, several times, while the page is being written.'],
          ['Mossy rocks for a climbing gym', 'We searched for “bouldering” and preferred beautiful photos too strongly, so a stream full of boulders won. Now what fits the words comes first, and the AI chooses from two different searches.'],
          ['Browsers that never closed', 'The newest Edge starts a second copy of itself, and NYXR only closed the first. We found 43 hidden ones using more than 5 GB. Now everything NYXR opens closes with it.'],
          ['The date was yesterday’s', 'A timetable said “Monday 23 December”. It was a Wednesday. NYXR now tells the AI what day it is, and dates come from the visitor’s own clock.'],
        ],
      },
      {
        heading: 'What it can’t do yet',
        note: 'iPhone apps need a Mac, so NYXR doesn’t make them. It only finds what it tries: if the AI forgets to describe a feature, nobody presses that button for you. A site without a server can’t send email or take payments, and NYXR will tell you so. Publishing, and some kinds of project, need free tools such as Node.js; NYXR tells you which. NYXR isn’t code-signed yet, so Windows may ask before it runs. And a big project takes minutes, not seconds.',
      },
    ],
    sources:
      'Measured on a Windows 11 PC on 23 December 2026, with the NYXR 5.5 source, a Google AI plan through Antigravity and a Claude plan through Claude Code. Each website was built once; your times depend on the AI, the request and your internet. The two scores are from our own test of 22 December 2026, one run each.',
  },
  {
    id: 'nyxr-5-3',
    date: '2026-12-20',
    dateLabel: '20 December 2026',
    tag: 'RELEASE · WITH COBALT',
    title: 'NYXR 5.3, With Cobalt: we made a browser.',
    summary:
      'NYXR can now work in a browser of its own. It’s called Cobalt, it’s free, and you can use it without NYXR too. Here is why we made it, how the two work together, and the mistakes that testing caught.',
    sections: [
      {
        heading: 'Why make a browser?',
        body: [
          'NYXR could already use Chrome, through an extension and by looking at the screen. It worked, but NYXR was always a guest there: it had to find the right window, the right profile and the right tab, and often it couldn’t tell whether a click had done anything.',
          'In Cobalt it doesn’t have to guess. Cobalt tells NYXR which tabs are open, what’s on the page and which boxes can be filled in. After NYXR changes something, it can ask the page whether the change really happened.',
        ],
      },
      {
        heading: 'One pizza, start to finish',
        body: [
          'For the picture on the Cobalt page we opened a public test form and typed into Cobalt’s NYXR panel: “Fill in this pizza order for Sam: large, with bacon and extra cheese. Don’t submit it.”',
          'NYXR read the page, typed the name, chose Large and ticked two boxes, looking at the page again after each one. Then it said what it had filled in, and that it hadn’t submitted the form. It took 22 seconds, and nobody touched the mouse.',
        ],
      },
      {
        heading: 'What testing caught',
        list: [
          ['It started a second chess game', 'NYXR won a whole game against the computer on Chess.com. We said “great game, great job”, and it heard “game” and started another. Now it understands that as praise and says thank you.'],
          ['The panel spoke engine', 'While taking that pizza picture we saw Cobalt’s panel listing our engine’s own log lines between the real steps. Now it says “Thinking”, and then what it did.'],
          ['Signing in to Google', 'Google refused to let people sign in inside Cobalt at first. That works now, in every profile.'],
        ],
      },
      {
        heading: 'Cobalt on its own',
        body: [
          'Cobalt is a normal browser first. Tabs sit down the side, so you can read their names. There are six themes that move, profiles for different parts of your life, four modes, and a shield that blocks 33 well-known ad and tracking networks.',
          'It has its own website, at cobalt-browser.vercel.app.',
        ],
      },
      {
        heading: 'Small updates, again',
        body: ['You don’t need to download NYXR again. We rehearsed the update on real copies of the older versions and compared every file afterwards: all identical.'],
        table: {
          caption: 'What each version downloads to become 5.3, measured 20 December 2026',
          head: ['From', 'Download'],
          rows: [
            ['NYXR 5.2.9', '11.5 MB'],
            ['NYXR 5.2.0', '69.0 MB, then 5.4 MB to finish'],
            ['The full installer, for comparison', '636 MB'],
          ],
        },
      },
      {
        heading: 'What it can’t do yet',
        note: 'Cobalt is for Windows only, and it isn’t code-signed yet, so Windows may ask before it runs. Chrome extensions and passkeys don’t work in it. (Update, 26 December: since Cobalt 1.1 you can add extensions, though some won’t work yet.) NYXR needs an AI to work on a page, so each step takes as long as that AI takes to think: a short form can take twenty seconds, or a few minutes. And when it works on a page, your AI provider sees what’s on it.',
      },
    ],
    sources:
      'Measured on a Windows 11 PC on 20 December 2026. The pizza run used the public form at httpbin.org, Cobalt 1.0.0 with an empty profile, and Claude Haiku. All 371 engine source files in the NYXR 5.3 build match our source.',
  },
  {
    id: 'nyxr-5-2',
    date: '2026-12-02',
    dateLabel: '2 December 2026',
    tag: 'RELEASE · OFFICIALLY FRONTIER',
    title: 'NYXR 5.2, Officially Frontier: we gave NYXR a body.',
    summary:
      'NYXR 5.2 brings NYXR DeskBuddy: a Wi-Fi speaker with its own microphone that we built on an ESP32. Hold F8 on your PC, talk to it, and the answer comes back from your desk. Here is how it works, the bug that taught us the most, and what we measured on the real board.',
    sections: [
      {
        heading: 'What DeskBuddy is',
        body: [
          'DeskBuddy is five parts: an ESP32 DevKit (WROOM-32), an INMP441 microphone, a MAX98357A amplifier, a small 4 Ω speaker and a USB cable. It runs one MicroPython file. It does no AI itself: it is NYXR’s ears and voice, on your desk.',
          'Hold F8 anywhere on your PC and DeskBuddy’s blue light comes on. Its microphone streams your voice to NYXR over Wi-Fi while you talk. NYXR transcribes it, handles it exactly like a typed message (instant commands, chats, reminders, using your computer, with the same approval cards on screen for anything risky) and sends the spoken reply back to DeskBuddy’s speaker.',
          'Turn on exclusive voice routing and NYXR’s whole voice moves to DeskBuddy: chat replies, reminders, voice previews. The PC’s own mic and speakers stay out of it.',
        ],
      },
      {
        heading: 'Making F8 feel instant',
        body: [
          'DeskBuddy has no wake word and no button you need to reach. While idle it keeps one request open to NYXR, and NYXR answers it the moment F8 goes down, so recording starts in a few milliseconds instead of waiting for the next poll. A second request stays open while you hold F8, and NYXR answers it when you let go: that is DeskBuddy’s cue to stop.',
        ],
        table: {
          caption: 'Measured on our own DeskBuddy, home Wi-Fi, 1 December 2026',
          head: ['', 'Result'],
          rows: [
            ['Power on → Wi-Fi joined', '2 s'],
            ['Power on → connected to NYXR', '10 s'],
            ['“What time is it?”: voice received → spoken answer ready', '1.8 s'],
            ['A question that needs the AI (“What is two plus two?”)', '4.6–8.6 s'],
            ['A 3.0 s reply played on DeskBuddy', 'in 3.1 s (longest network wait 65 ms)'],
          ],
        },
      },
      {
        heading: 'The bug that taught us the most',
        body: [
          'The first time DeskBuddy spoke on real hardware, it said about one second of a sentence, went quiet for ten, said another second, and so on. Everything worked in our simulator, so we measured the board itself over USB.',
          'The answer was memory. The ESP32’s Wi-Fi radio needs a little internal memory for every packet it receives. Our firmware kept the microphone and the speaker switched on all the time, and their audio buffers had taken nearly all of it: 3.3 KB was left. Wi-Fi dropped packets, the network waited longer and longer before resending, and the speech came out in bursts.',
        ],
        table: {
          caption: 'Downloading the same 6 s of speech to the board',
          head: ['Audio hardware switched on', 'Result'],
          rows: [
            ['None', '188 KB in 0.5 s'],
            ['Speaker only (the fix)', '6.0 s of speech played in 6.06 s, smooth'],
            ['Microphone and speaker (the old firmware)', 'The connection timed out'],
          ],
        },
        note: 'The fix was small once we could see it: DeskBuddy now switches the speaker on only while it speaks and the microphone only while it listens. The same lesson fixed an earlier crash, where Wi-Fi couldn’t even start because the audio buffers were created first. Now Wi-Fi starts first. DeskBuddy reports how smoothly every reply played, and Settings shows it, so a problem like this can’t hide again.',
      },
      {
        heading: 'One click, start to finish',
        body: [
          'Setting up a microcontroller usually means an IDE, a COM port and editing code. In NYXR 5.2 you plug DeskBuddy in, type your Wi-Fi name and password once (add your phone hotspot too) and click Install on DeskBuddy. NYXR talks to MicroPython over USB, writes the firmware, checks every byte with a SHA-256 hash on the board, restarts it and waits until it joins Wi-Fi and connects. Your Wi-Fi passwords stay in Windows Credential Manager.',
          'DeskBuddy also finds NYXR on its own. If your PC’s address changes, say on an exhibition hotspot, DeskBuddy asks the network where NYXR is. Only a NYXR with the same pairing token answers, and DeskBuddy checks that answer before trusting it.',
        ],
      },
      {
        heading: 'Safe on a shared hotspot',
        body: [
          'DeskBuddy talks to a small, separate server that NYXR runs on your network only while the connector is on. It needs the pairing token for every request, refuses web pages, and slows down anyone guessing tokens. It can only do what typing in the chat can do, so anything that needs your approval still waits on your screen. NYXR never changes your firewall by itself: Settings shows the exact rule, and Windows asks you first.',
        ],
      },
      {
        heading: 'Also in 5.2',
        list: [
          ['Your AI apps, one click', 'Settings → AI finds Claude Code, Codex and Antigravity on your PC and connects each one with a single click, through its own sign-in. NYXR never sees your login.'],
          ['NYXR knows it is 5.2', 'Ask which version it is and what’s new, and it answers from the app itself.'],
          ['Volume made for small speakers', 'DeskBuddy’s volume lives in Settings, with a Hear it button.'],
          ['A health check in seconds', 'Plug DeskBuddy in and NYXR’s USB diagnostic shows its memory, Wi-Fi and playback speed.'],
        ],
      },
    ],
    sources:
      'Measured on our own DeskBuddy (ESP32-WROOM-32, MicroPython 1.29) and a Windows 11 PC on home Wi-Fi, 1–2 December 2026. 30 automated DeskBuddy tests, including a simulated ESP32 that runs the real firmware, plus live end-to-end runs with real speech. Speech-to-text runs in the cloud (Groq Whisper); DeskBuddy itself does no AI.',
  },
  {
    id: 'checks-its-own-work',
    notes: 'nyxr-5-1',
    date: '2026-11-24',
    dateLabel: '24 November 2026',
    tag: 'RELEASE',
    title: 'It reads your textbook, checks its own work, and shows you when it’s driving.',
    summary:
      'NYXR solves homework from the real textbook page, catches its own mistakes in maths and code, and works with any project type. It also passed a security pressure test before release. Here is what we measured.',
    sections: [
      {
        heading: 'Homework from the actual page',
        body: [
          'Before this update, asking NYXR to solve “Ganita Manjari, class 9, page 185, Q1 and Q2” ended with it asking you to paste the questions. Search found the book, but NYXR could only read web pages, not the PDF, and it had no idea that printed page 185 isn’t PDF page 185.',
          'Now it downloads the official NCERT PDF and reads the book’s contents page to find the chapter that holds page 185 (Chapter 8 in Part I). It opens that chapter’s file, uses the printed page numbers to land on the right page, quotes the questions and works through them step by step. Nothing about the book is hard-coded: the chapter file names are worked out from the publisher’s own URLs and checked against each file’s page numbers.',
        ],
        table: {
          caption: 'The same request, before and after',
          head: ['', 'Before', 'After'],
          rows: [
            ['“…ganita manjari (class 9 ncert) Page 185 Q. 1, and Q. 2”', 'Asked you to paste the questions', 'Q1: 48 and 128. Q2: −81 is the 35th term; 0 is the 8th term. Worked step by step.'],
            ['Time, first ask', '—', '71 s (downloading the NCERT PDFs)'],
            ['Time, asked again', '—', '29 s (book cached on your PC)'],
            ['Where the page came from', '—', 'ncert.nic.in, Part I, Chapter 8, PDF page 12 (printed 185)'],
          ],
        },
        note: 'NCERT’s server is often slow. When it can’t send the book in time, NYXR says so in one line and keeps downloading in the background, so asking again a few minutes later is instant.',
      },
      {
        heading: 'Sharper answers from the same models',
        body: [
          'NYXR doesn’t switch you to a bigger model. Auto still uses each tool’s base model (Claude Code Haiku 5.5, Codex GPT-5.6 Luna, Antigravity Gemini Flash), and anything larger needs your yes. What changed is what NYXR does around the model. Hard maths is solved two ways and checked with a calculator, code is run before you see it, and rules like “exactly 10 words” are counted, with one rewrite if they’re missed.',
          'We graded 93 questions by code, not by eye: class 9 maths, word problems, multi-step reasoning, coding, research, routing and instruction-following.',
        ],
        table: {
          caption: '93 questions, graded by code (23 November 2026)',
          head: ['', 'Before', 'After'],
          rows: [
            ['Claude Code · Haiku 5.5', '89/93 · 95.7%', '93/93 · 100%'],
            ['Codex · GPT-5.6 Luna', '90/93 · 96.8%', '93/93 · 100%'],
            ['Harness switched off vs on (Haiku 5.5, same day)', '91/94 · 96.8%', '75/75 · 100%'],
          ],
        },
        note: 'Honest reading: both models were already strong on this work (95–97%). The harness removes the occasional slip, such as 5832 − 5000 written as 824, which the calculator check caught and fixed to 832. It is not a new model. With 93 questions, one item is about one point, so small differences are noise. The cost: hard maths now takes about 1.6–2.1 model calls and 13–26 seconds per question, against one call and 4–17 seconds before.',
      },
      {
        heading: 'Maths you can read',
        body: [
          'Answers with equations used to arrive as raw \\[ … \\] code. NYXR 5 now typesets them the way ChatGPT does: fractions, square roots, subscripts and aligned working. The typesetter (KaTeX) only loads, about 78 KB, the first time a reply contains maths, and prices like “$5 and $10” are left alone.',
        ],
      },
      {
        heading: 'Tested hard before release',
        body: [
          'Before shipping, we ran a pressure test across the code, its security and every feature: the local service behind the app, the window’s permissions, prompt injection from web pages and PDFs, file handling, logs, the phone and backup paths, and every dependency.',
        ],
        table: {
          caption: 'Pressure test, 23–24 November 2026',
          head: ['', 'Result'],
          rows: [
            ['Issues found and fixed', '16 (3 high, 5 medium, 8 low), each with a test'],
            ['Still open', '2, both informational'],
            ['Known vulnerabilities in Python packages', '114 → 12 (the 12 are in one package that needs local access to exploit)'],
            ['Hostile inputs thrown at the request routers', 'about 14,100: 0 crashes, 0 hangs'],
            ['Test files passing', '185 of 190 (the 5 failures predate the upgrade)'],
          ],
        },
        note: 'The high-severity fixes: the make-it Python sandbox could be escaped; the Open button could run a program NYXR had made; and coding projects ran AI-written code with your full permissions. All three are closed. We also removed a 10–65 second freeze that hit any message containing words like “play” or “game”.',
      },
      {
        heading: 'Everything else in that update',
        list: [
          ['A model picker in every chat', 'Each chat remembers its own model, base models first, with Copy, Regenerate and Edit-and-resend.'],
          ['Coding for any project', 'Websites, browser games, pygame games, desktop and CLI apps and more: 13 project types, each with a starter, a sandboxed run or preview, and checks that fit.'],
          ['Slides in Studio', 'Make a deck on any topic and style, with pictures, and download it as .pptx.'],
          ['A new Student section', 'Today, Learn, Revise, Make and Plan, plus My books, so homework help knows your textbooks.'],
          ['Games your way', 'Ask for sprites from the web and Game Studio uses free-licence art with credits; attach your own pictures and it uses those. It never generates art you didn’t ask for.'],
          ['Real song AIs only', 'Song makers are listed only when the provider really has a music model, such as Google Lyria.'],
          ['See when NYXR is driving', 'Whenever NYXR uses your computer, its own cursor and a “NYXR is using your computer” banner appear, with a Stop button.'],
          ['Mission Control', 'Launch a multi-step task, watch each step, and approve the risky ones.'],
          ['Small updates', 'Updates now download only the files that changed, signed and checked, instead of the whole app.'],
          ['A faster browser connector', 'Companion 2.0.7 keeps one connection open and reports its status clearly.'],
        ],
      },
    ],
    sources:
      'Measured on a Windows 11 PC through NYXR’s own engine. Reasoning: 93-question set graded by code, method and every answer kept with the release. Homework: live runs of the exact request against ncert.nic.in. Security: the pressure-test report.',
  },
];
