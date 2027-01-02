import { Button, Eyebrow } from '../components/Primitives';
import { CandidateDetails, candidate } from '../components/CandidateRelease';
import { betaRelease } from '../data/release';
import {
  exhibitionRelease,
  ExhibitionScope,
  PlayProtectHelp,
} from '../components/ExhibitionRelease';

export default function Updates() {
  return (
    <section className="doc">
      <Eyebrow>NYXR / RELEASE NOTES</Eyebrow>
      <h1>What changed.</h1>
      <details className="note" id="nyxr-5-8" open>
        <summary><span className="release-channel">NYXR 5.8 / 5.8.0 · ON TOP OF EVERYTHING · WINDOWS</span><time dateTime="2027-01-03">3 JANUARY 2027</time><strong>Over your whole screen, and a new look.</strong></summary>
        <p><strong>On-screen mode.</strong> Press Ctrl+Alt+J and NYXR lies over everything you do. Your clicks go through to your apps, and the same keys
          put it away. <a href="/on-screen/">Have a look.</a></p>
        <p><strong>New look.</strong> One picture behind the whole window, calm panes on top, far fewer boxes. Every theme has its own scene.</p>
        <p><strong>Games.</strong> Football and shooters with real 3D people, faces, clothes and proper moves, and a kit for smoke, sparks and sound. NYXR can
          fetch free CC0 models and surfaces while it builds. Its robot player now also notices a mouse that turns the wrong way, and missing parts.</p>
        <p><strong>Roblox.</strong> Studio → Roblox: describe a game, and NYXR builds it in Roblox Studio, in an empty place of its own. Publishing stays with you.</p>
        <p><strong>Claude’s own app.</strong> The Claude app on your PC can build your projects, on a free plan too. You start each job in Claude yourself.</p>
        <p><strong>Long jobs.</strong> Give a project hours to work. A limit or a lost connection no longer loses the work, and NYXR says what it is waiting for.</p>
        <p><strong>Fixed.</strong> After starting 5.7.1, macro shortcuts, schedules, DeskBuddy and the links to Chrome, Cobalt and your phone did not start.
          They do now.</p>
        <p>From NYXR 5.2.1 this is a small <strong>Update now</strong> in Settings → Updates. Otherwise{' '}
          <a href="/download/#nyxr5-preview">download NYXR 5.8</a>, and there is <a href="/blog/#nyxr-5-8">more on the blog</a>.</p>
      </details>
      <details className="note" id="nyxr-5-7-1">
        <summary><span className="release-channel">NYXR 5.7.1 · MADE TO PLAY · WINDOWS</span><time dateTime="2026-12-29">29 DECEMBER 2026</time><strong>Cartoons, and macros made new.</strong></summary>
        <p><strong>Cartoons.</strong> Studio → Videos makes stickman cartoons and “In this town” block stories from one sentence.</p>
        <p><strong>Macros, rebuilt.</strong> Do a task once, or describe it in words. NYXR finds buttons by name, shows every step as a plain sentence, and
          pauses with a reason when it is stuck. What you type into a password box is never saved. Macros from an older NYXR are brought over; if one doesn’t
          run, record it again.</p>
        <p><strong>Instant answers.</strong> Sums, units and dates are worked out at once, without an AI.</p>
        <p><strong>Fixed.</strong> A study plan or a school play is no longer answered with program code, you can ask for your notes in any words, and films
          with captions switched off have none.</p>
        <p>From NYXR 5.2.1 this is a small <strong>Update now</strong> in Settings → Updates. Otherwise{' '}
          <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-7">
        <summary><span className="release-channel">NYXR 5.7 / 5.7.0 · MADE TO PLAY · WINDOWS</span><time dateTime="2026-12-29">29 DECEMBER 2026</time><strong>Videos from a topic, and games that feel right.</strong></summary>
        <p><strong>Videos.</strong> New in Studio: type a topic, pick a shape and a length, press Make video. NYXR writes the story, speaks it with your own
          ElevenLabs or Fish Audio key, animates it, and adds music and captions. 60 kinds of scenes, 18 looks. Afterwards you can change the words, the look
          or the shape.</p>
        <p><strong>Open worlds.</strong> NYXR has its own kit for cities: streets, houses, traffic, people, boats, day and night, and police who only know what
          somebody saw. A robot drives and walks through every mission before you get the game.</p>
        <p><strong>Controls.</strong> In third-person games you hold the right mouse button to turn, the pointer stays free and keys never stick. First-person
          games keep the horizon level, which is easier on your head. Every new game brings its own guide.</p>
        <p><strong>Icons.</strong> Games and websites use real icon sets and drawn characters, no emoji.</p>
        <p><strong>Projects.</strong> A big build is no longer stopped after 45 minutes while the AI is still working.</p>
        <p><strong>Research.</strong> A follow-up question keeps the conversation in mind, with the picture you sent earlier.</p>
        <p>From NYXR 5.2.1 this is a small <strong>Update now</strong> in Settings → Updates. Otherwise{' '}
          <a href="/download/#nyxr5-preview">download NYXR 5.8</a>, and there is <a href="/blog/#nyxr-5-7">more on the blog</a>.</p>
      </details>
      <details className="note" id="nyxr-5-6">
        <summary><span className="release-channel">NYXR 5.6 / 5.6.0 · MADE BEAUTIFUL · WINDOWS</span><time dateTime="2026-12-25">25 DECEMBER 2026</time><strong>Better looking, better checked, and faster.</strong></summary>
        <p><strong>Faster answers.</strong> An ordinary question takes one call to your AI now, not two. With Gemini Hydrogen the wait in our test went
          from about 24 seconds to about 11.</p>
        <p><strong>Websites.</strong> Pages come alive as you scroll: things pop up, rows rest at each card, headlines arrive letter by letter. NYXR
          checks each photo against the words beside it, and looks for things that lie on top of each other or stick to the edge.</p>
        <p><strong>Games.</strong> New rules for length, danger and “one more try”. A robot plays every new game to its end. If it wins without a
          scratch, or gets stuck, the game goes back to be fixed.</p>
        <p><strong>Slides.</strong> Covers, cards, steps, comparisons and big statements instead of the same list on every slide, the same in NYXR and in
          PowerPoint.</p>
        <p><strong>Student.</strong> Homework help answers from the PDF you picked, with links to the page. A quiz starts with one click and checks your
          answer. Mind maps are easier to read.</p>
        <p><strong>The app.</strong> Every page was gone over. Settings has a side list and a search, empty pages show what to try, and the words are
          plain. Ask how much space is left on your disk and NYXR answers right in the chat. Calculators use your country’s money.</p>
        <p><strong>Your choices count.</strong> Low to Max in Projects now reaches Claude Code, Antigravity and OpenCode too. And we found a hole: with
          Computer control switched off, a few requests could still reach your apps. That is closed now, and a test makes sure it stays closed.</p>
        <p><strong>It looks before it says done.</strong> Drawings and small apps made in a chat are now opened and tried in the installed app
          as well, and Python programs really run. Until now that only worked on our own PC.</p>
        <p>Also fixed: Stop frees the chat at once, notices no longer show twice, a refused voice key is explained in plain words, and a game can no
          longer trap your mouse while NYXR checks it. From NYXR 5.2.1 this is a small <strong>Update now</strong> in Settings → Updates. Otherwise{' '}
          <a href="/download/#nyxr5-preview">download NYXR 5.8</a>, and there is <a href="/blog/#nyxr-5-6">more on the blog</a>.</p>
      </details>
      <details className="note" id="nyxr-5-5">
        <summary><span className="release-channel">NYXR 5.5 / 5.5.0 · MADE REAL · WINDOWS</span><time dateTime="2026-12-23">23 DECEMBER 2026</time><strong>It builds the real thing, then uses it.</strong></summary>
        <p><strong>Real apps.</strong> Projects now builds what you ask for: websites, Android apps (.apk), Windows programs (.exe, often with an
          installer), command-line tools and small servers. If the build fails, the error goes back to the same AI until it works. You get a
          finished app card with an Open button. The first Android app needs Google’s free tools; NYXR shows their size and licence and waits
          for your click.</p>
        <p><strong>It tries them.</strong> NYXR opens the app or site out of sight and uses it, step by step: fills in the booking, checks the
          total, filters the list, opens the phone menu. Every page is looked at on a computer and a phone. It finds dead links and buttons,
          pages with errors, text that is hard to read, rows that don’t line up and wrong characters, and has them fixed.</p>
        <p><strong>Pictures.</strong> Free photos with the photographer’s credit, or a picture made by your own Gemini when no photo fits. Made
          pictures say so on the page. Google allows only a few a week; after that NYXR uses real photos.</p>
        <p><strong>Publish.</strong> A new button in Projects puts your website online through your own Vercel account. NYXR opens the address
          afterwards to see that everybody can. Publish again to update it, or take it offline.</p>
        <p><strong>Watch it grow.</strong> The preview shows your website while it is still being written. You can work on several projects at once,
          give each one rules, skills, tools (MCP) and commands, and turn on Double-check to have a second AI read the work.</p>
        <p><strong>Which AI.</strong> When you don’t pick a model, NYXR uses Gemini 4 Hydrogen. If that reaches its limit, Claude Sonnet 5.6 takes
          over by itself, then Codex, and in Projects the next one finishes the same files. NYXR tells you when it happens, and you can switch
          Sonnet off in Settings, where you also see how much Gemini you have left. New to pick from: <strong>OpenCode</strong> with its free
          models, and <strong>NVIDIA</strong> with your own key.</p>
        <p>Also fixed: hidden browser windows NYXR used for checking could stay running in the background and fill your memory, and the crash check
          for new games had silently stopped working with the newest Edge. From NYXR 5.2.1 this is a small <strong>Update now</strong> in Settings →
          Updates. Otherwise <a href="/download/#nyxr5-preview">download NYXR 5.8</a>, and there is <a href="/blog/#nyxr-5-5">more on the blog</a>.</p>
      </details>
      <details className="note" id="nyxr-5-3-2">
        <summary><span className="release-channel">NYXR 5.3 / 5.3.2 · WITH COBALT · WINDOWS</span><time dateTime="2026-12-22">22 DECEMBER 2026</time><strong>NYXR looks at your website before you do.</strong></summary>
        <p>Ask Projects for a web page and NYXR now finds royalty-free photos on Wikimedia Commons, with their credits. Then it opens
          the finished page out of sight, on a computer and a phone screen, looks for dead photos, text stuck to the edge and pictures
          that don’t fit, and has the same AI fix them. This works with Antigravity, Claude Code and Codex.</p>
        <p>Ask <strong>“what’s the mistake in what’s on my screen?”</strong> and NYXR looks at the window itself, pictures and charts
          included, with free Antigravity too. It finds a file by what it’s about, even when the name doesn’t say so, and sorts a
          folder for you; “put them back” undoes it. “Open Notepad and write…” now writes anything, and in Cobalt mode NYXR can
          find a nearby business and draft it an email, which it never sends.</p>
        <p>Also fixed: long websites and games from Claude Code no longer stop half way, “8:30 tomorrow” means 8:30, an allergy you’ve
          told NYXR about counts when you ask for food, slides say why they have no pictures, and “Summarise this page” works in Cobalt
          mode. From NYXR 5.2.1 this is a small <strong>Update now</strong> in Settings → Updates. Otherwise{' '}
          <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-3-1">
        <summary><span className="release-channel">NYXR 5.3 / 5.3.1 · WITH COBALT · WINDOWS</span><time dateTime="2026-12-20">20 DECEMBER 2026</time><strong>Orders that order. Games that stay your game.</strong></summary>
        <p>Ask for “a large pizza with extra cheese” with the shop open in Cobalt, and NYXR now fills in that page. Before, it could
          answer as if you wanted a recipe. It gets more steps for long forms, never presses the final button twice, and says so
          plainly if it runs out of steps.</p>
        <p>“Make the player faster” and <strong>Fix it</strong> now edit the game you have. Before, NYXR could hand you a different one.
          It also starts every new or changed game in a hidden window first and repairs a crash it finds. From NYXR 5.2.1 this is a
          small <strong>Update now</strong> in Settings → Updates. Otherwise <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-3">
        <summary><span className="release-channel">NYXR 5.3 / 5.3.0 · WITH COBALT · WINDOWS</span><time dateTime="2026-12-20">20 DECEMBER 2026</time><strong>NYXR has a browser of its own.</strong></summary>
        <p><a href="/cobalt/">Cobalt</a> is our new Chromium browser for Windows, with tabs down the side, six moving themes, a built-in
          shield and profiles. Get it in Settings → Cobalt mode → <strong>Get Cobalt</strong>: NYXR downloads it, checks its signature and
          installs it. With Cobalt mode on, NYXR opens tabs, reads pages, clicks, types and fills in forms there, and looks at the page
          again after each change. A Stop button shows whenever it is working.</p>
        <p>NYXR can also play a whole chess game against the computer on Chess.com. Against a person it won’t pick your moves. And
          “great job” after a game now gets a thank-you, not another game. From NYXR 5.2.1 this is a small <strong>Update now</strong>{' '}
          in Settings → Updates. Otherwise <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-2-9">
        <summary><span className="release-channel">NYXR 5.2 / 5.2.9 · OFFICIALLY FRONTIER · WINDOWS</span><time dateTime="2026-12-03">3 DECEMBER 2026</time><strong>NYXR looks at your screen before it acts.</strong></summary>
        <p>After a YouTube search, “play the first video” now plays the first video (ads skipped) instead of searching for “the
          first video”. For things like “open the first result”, “click subscribe” or a few clicks in Calculator, NYXR reads what’s on
          screen, does one step, and looks again before the next. It says it’s done only from what it can see, and Stop ends it anytime.</p>
        <p>“Pause it”, “mute”, “go back” and “scroll down” take a second or two with no AI and are checked on screen. After NYXR
          clicks, your mouse pointer goes back where it was, and the Stop pill no longer jumps away as you reach for it. From NYXR
          5.2.1 this is a small <strong>Update now</strong> in Settings → Updates. Otherwise{' '}
          <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-2-8">
        <summary><span className="release-channel">NYXR 5.2 / 5.2.8 · OFFICIALLY FRONTIER · WINDOWS</span><time dateTime="2026-12-03">3 DECEMBER 2026</time><strong>Updates that install with Chrome open. Ctrl+Alt+A with Claude Code and Codex.</strong></summary>
        <p>Chrome keeps one of NYXR’s helpers running, and it held a file an update had to replace. Windows refused, so NYXR
          quietly kept the old version and offered the same update again after a restart. NYXR now closes its own helpers
          before updating, and if an update still can’t go in, Settings → Updates says which file was busy and what to close.</p>
        <p>Asking about your screen with Ctrl+Alt+A now works with Claude Code (Haiku, Sonnet, Opus) and Codex (GPT Luna): both
          get the picture with your question. From NYXR 5.2.1 this is a small <strong>Update now</strong> in Settings → Updates;
          if 5.2.7 kept coming back after a restart, close Chrome once first. Otherwise{' '}
          <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-2-7">
        <summary><span className="release-channel">NYXR 5.2 / 5.2.7 · OFFICIALLY FRONTIER · WINDOWS</span><time dateTime="2026-12-03">3 DECEMBER 2026</time><strong>See what needs a key, and check your keys in one click.</strong></summary>
        <p>The Welcome screen has a new <strong>Check-up</strong> step, and Settings has <strong>What needs a key</strong>. Each part
          of NYXR (chat, voice typing, spoken replies, pictures, code, music, PC control and the microphone) shows as Ready, Not
          set up or Problem, with what turns it on and a button to add it right there. A pasted key is tested before it’s saved.</p>
        <p>The check-up tests every saved key at once, in a second or two, without charging anything, and says exactly what’s
          wrong: a refused key, used-up credit, no internet, or no microphone. From NYXR 5.2.1 this is a small{' '}
          <strong>Update now</strong> in Settings → Updates; otherwise <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-2-6">
        <summary><span className="release-channel">NYXR 5.2 / 5.2.6 · OFFICIALLY FRONTIER · WINDOWS</span><time dateTime="2026-12-03">3 DECEMBER 2026</time><strong>Change any API key. Typing that comes out exactly. A new Cobalt look.</strong></summary>
        <p>Settings → <strong>API keys</strong> now lists every key NYXR uses: Gemini, Groq, Fish Audio, ElevenLabs, OpenRouter,
          the other chat services and Cloudflare for music. Each row says what it’s for. Add, change or remove any of them, and
          the new key is used straight away. Chat and Groq keys are tested first, so a half-copied key isn’t saved silently.
          A Groq key saved there now powers voice typing, F8 and <a href="/deskbuddy/">DeskBuddy</a>, and voice errors say what
          really failed: no key, a refused key, a used-up limit, or no internet.</p>
        <p>“Open Notepad and type …” now puts the whole text in at once and reads it back, so names come out exactly as said.
          And there’s a new <strong>Cobalt</strong> theme: deep cobalt-blue glass with gold highlights. From NYXR 5.2.1 this is a
          small <strong>Update now</strong> in Settings → Updates; otherwise <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-2-5">
        <summary><span className="release-channel">NYXR 5.2 / 5.2.5 · OFFICIALLY FRONTIER · WINDOWS</span><time dateTime="2026-12-02">2 DECEMBER 2026</time><strong>DeskBuddy on USB, even when Windows misses it.</strong></summary>
        <p>Plug <a href="/deskbuddy/">DeskBuddy</a> in at any time: while the one-click setup is open, NYXR watches for it and
          says so the moment Windows sees it. If Windows doesn’t, <strong>Check for hardware changes</strong> does what Device
          Manager’s scan does, and <strong>Reset USB</strong> restarts your PC’s USB hubs without a reboot. Windows asks for
          permission first both times. NYXR also says when the board’s USB chip has no driver or a cable only charges.</p>
        <p>From NYXR 5.2.1 this is a small <strong>Update now</strong> in Settings → Updates; otherwise{' '}
          <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-2-4">
        <summary><span className="release-channel">NYXR 5.2 / 5.2.4 · OFFICIALLY FRONTIER · WINDOWS</span><time dateTime="2026-12-02">2 DECEMBER 2026</time><strong>DeskBuddy away from home. NYXR runs its Wi-Fi and says what’s wrong.</strong></summary>
        <p>Settings → NYXR DeskBuddy Connector now has <strong>Start hotspot</strong>. Type the Wi-Fi name and password{' '}
          <a href="/deskbuddy/">DeskBuddy</a> was set up with, and NYXR runs a Windows Mobile Hotspot with exactly that name
          on 2.4 GHz. It shows when DeskBuddy joins and keeps the hotspot on while NYXR runs, also after a restart or update.
          Your PC keeps its own internet. While DeskBuddy isn’t connected, one line says why: another PC’s pairing code,
          hotspot off, the wrong name, 5 GHz, or the firewall.</p>
        <p>With Exclusive voice routing on, NYXR no longer goes quiet when DeskBuddy isn’t connected. It uses your PC’s mic
          and speakers until DeskBuddy is back. From NYXR 5.2.1 this is a small <strong>Update now</strong> in Settings → Updates;
          otherwise <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-2-3">
        <summary><span className="release-channel">NYXR 5.2 / 5.2.3 · OFFICIALLY FRONTIER · WINDOWS</span><time dateTime="2026-12-02">2 DECEMBER 2026</time><strong>Move DeskBuddy with a pairing code. Any firmware, no cable.</strong></summary>
        <p>On the PC DeskBuddy was set up on, click <strong>Copy this PC’s code</strong> in Settings → NYXR DeskBuddy Connector.
          On another PC, paste it under “DeskBuddy set up on another PC?” and DeskBuddy finds that PC by itself on a Wi-Fi it
          knows. It works with the firmware already on your board. If that Wi-Fi isn’t nearby, the new PC can run a Mobile Hotspot
          with the same name and password. From NYXR 5.2.1 this is a small <strong>Update now</strong> in Settings → Updates;
          otherwise <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-2-2">
        <summary><span className="release-channel">NYXR 5.2 / 5.2.2 · OFFICIALLY FRONTIER · WINDOWS</span><time dateTime="2026-12-02">2 DECEMBER 2026</time><strong>DeskBuddy pairs over Wi-Fi. No USB needed on your other PC.</strong></summary>
        <p>When <a href="/deskbuddy/">DeskBuddy</a> can’t reach the PC it was set up on, it asks your Wi-Fi network to pair.
          Any NYXR there with the DeskBuddy connector on shows “A DeskBuddy wants to pair with this PC”. Click <strong>Pair</strong>
          and it switches over in a few seconds. Nothing is shared until you click, and a later USB install replaces the pairing.
          It needs DeskBuddy firmware 1.4, installed once over USB from the PC it already works with.</p>
        <p>NYXR also keeps listening for DeskBuddy after Windows reports a missed network reply. From NYXR 5.2.1 this is an
          <strong>Update now</strong> in Settings → Updates that downloads only the changed pieces. From 5.2.0 it arrives inside the app too.
          Otherwise <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-2-1">
        <summary><span className="release-channel">NYXR 5.2 / 5.2.1 · OFFICIALLY FRONTIER · WINDOWS</span><time dateTime="2026-12-02">2 DECEMBER 2026</time><strong>Your AI apps, found wherever they live. Updates in pieces, in one click.</strong></summary>
        <p>NYXR now finds Claude Code, Codex and Antigravity where their desktop apps keep them, and notices an app you
          install while NYXR is open. If only part of an app is there, it says what’s missing instead of “Not installed”.</p>
        <p>Updates now download only the pieces that changed. NYXR’s engine programs share almost all their bytes, so a
          typical engine fix drops from about 300 MB to around 10 MB, and every piece is checked against NYXR’s signed list.
          Settings → Updates → <strong>Update now</strong> downloads, checks and restarts by itself. From 5.2.0 this update
          arrives inside the app as a one-time ~70 MB download; otherwise <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="note" id="nyxr-5-2">
        <summary><span className="release-channel">NYXR 5.2 / 5.2.0 · OFFICIALLY FRONTIER · WINDOWS</span><time dateTime="2026-12-02">2 DECEMBER 2026</time><strong>Officially Frontier: NYXR gets a body. Meet DeskBuddy.</strong></summary>
        <p><a href="/deskbuddy/">NYXR DeskBuddy</a> is a small Wi-Fi speaker with its own microphone, built on an ESP32. Hold F8
          anywhere on your PC and talk: DeskBuddy listens, NYXR does it, and the answer comes back from DeskBuddy’s speaker.
          With exclusive voice routing, every reply and reminder NYXR speaks plays there too. Setup is one click over USB
          (NYXR writes and checks the firmware for you), DeskBuddy finds your PC by itself on a new Wi-Fi or hotspot, and
          it talks only to NYXR, with a pairing token.</p>
        <p>Also new: Settings → AI finds Claude Code, Codex and Antigravity on your PC and connects each with one click,
          through its own sign-in. And NYXR now knows it is 5.2. If you already have NYXR 5, this arrives as a small update;
          otherwise <a href="/download/#nyxr5-preview">download NYXR 5.8</a>.</p>
      </details>
      <details className="earlier-releases">
        <summary>Earlier releases</summary>
      <details className="note" id="nyxr-5-1-4">
        <summary><span className="release-channel">NYXR 5.1 / 5.1.4 · WINDOWS</span><time dateTime="2026-11-30">30 NOVEMBER 2026</time><strong>Projects that work like a coding app, every model, and Google sign-in.</strong></summary>
        <p>Projects is rebuilt: your conversation is the main column, the prompt box and model sit at the bottom, and a
          side pane switches between Preview, Files, Changes and Run. There’s a Back button on every screen (Esc and your
          mouse’s back button work too), each reply lists the files it changed with a diff, and Undo rolls a reply’s
          edits back.</p>
        <p>Model pickers now show everything each provider offers, Claude Opus 5.5, Opus 5 and Fable included; Auto and
          fallbacks still stay on base models. Continue with Google now works in Settings → Account, and signing in stays
          optional. If you have 5.1.x, this arrives as a small update; otherwise <a href="/download/#nyxr5-preview">download NYXR 5.1</a>.</p>
      </details>
      <details className="note" id="nyxr-5-1-3">
        <summary><span className="release-channel">NYXR 5.1 / 5.1.3 · WINDOWS</span><time dateTime="2026-11-30">30 NOVEMBER 2026</time><strong>Plays the right video, fixes its own typos, and knows which AI it is.</strong></summary>
        <p>“Play a video on arithmetic progressions” now plays the top relevant result, typos and all, and “I meant…”
          redoes your last command with the fix. Ask for your photos and they appear as a gallery in under a second;
          “close this” closes what NYXR just opened. Ask which AI or model it’s using and it answers from its live
          settings.</p>
        <p>Every model is listed (Claude Opus 5.5 included, marked premium), while Auto and fallbacks stay on base models
          and only on your subscription apps or free providers. Project previews run the real project, React and Vite
          builds included, and each coding reply shows its steps, model, tokens and time. If you have 5.1.x, this
          arrives as a small update; otherwise <a href="/download/#nyxr5-preview">download NYXR 5.1</a>.</p>
      </details>
      <details className="note" id="nyxr-5-1-2">
        <summary><span className="release-channel">NYXR 5.1 / 5.1.2 · WINDOWS</span><time dateTime="2026-11-25">25 NOVEMBER 2026</time><strong>Switch AI mid-project, and see whose AI it is.</strong></summary>
        <p>Every chat, Game Studio project and Code project has a model pill: pick another provider or model and your
          next message uses it, with the history kept and nothing restarting. Studio, Student and Mission Control get
          their own pick too. Providers now show their logo beside the name, set-up ones first, and models read as
          names (“Claude Haiku 5.5”) instead of IDs.</p>
        <p>Also: a short Firebase setup in Settings → Account for Google sign-in, Settings no longer asks for “keys” for
          signed-in apps like Claude Code, long project paths no longer push the page sideways, and a dozen smaller
          wording fixes. If you have 5.1.0 or 5.1.1, this arrives as a small update; otherwise{' '}
          <a href="/download/#nyxr5-preview">download NYXR 5.1</a>.</p>
      </details>
      <details className="note" id="nyxr-5-1-1">
        <summary><span className="release-channel">NYXR 5.1 / 5.1.1 · WINDOWS</span><time dateTime="2026-11-24">24 NOVEMBER 2026</time><strong>It says NYXR 5.1 now.</strong></summary>
        <p>5.1.0 still called itself “NYXR 5” in the sidebar, the welcome screen, Settings, the window title and the
          tray menu, because those labels were typed in by hand. They now come from the app’s own version, so they
          can’t fall behind again. Nothing else changed. If you have 5.1.0, this arrives as a small update;
          otherwise <a href="/download/#nyxr5-preview">download NYXR 5.1</a>.</p>
      </details>
      <details className="note" id="nyxr-5-1">
        <summary><span className="release-channel">NYXR 5.1 / 5.1.0 · WINDOWS</span><time dateTime="2026-11-24">24 NOVEMBER 2026</time><strong>It reads your textbook, checks its own work, and shows you when it’s driving.</strong></summary>
        <p>The biggest NYXR 5 update so far. It installs over every NYXR 5 preview and keeps your chats and settings.
          <a href="/download/#nyxr5-preview"> Download NYXR 5.1</a> · <a href="/blog/#checks-its-own-work">the full write-up, with measurements</a>.</p>
        <ul><li><strong>Homework from the real page.</strong> Name a textbook page and questions (“Ganita Manjari, page 185,
          Q1 and Q2”) and NYXR finds the official PDF, picks the chapter that holds that printed page, and solves the
          questions step by step. Student’s homework help and My books use the same path.</li>
          <li><strong>Answers that check themselves.</strong> Hard maths is solved two ways and checked with a calculator,
          code is run before you see it, and word limits are counted. On our 93-question set, base models went from
          89 and 90 to 93 out of 93.</li>
          <li><strong>Maths you can read.</strong> Equations are typeset like a textbook instead of showing raw code.</li>
          <li><strong>A model picker in every chat</strong>, with Copy, Regenerate and Edit-and-resend. Base models stay the
          default; Sonnet only after your yes.</li>
          <li><strong>Any project type.</strong> Websites, browser and pygame games, desktop and command-line apps: 13 types,
          each with a starter, a sandboxed run or preview and its own checks.</li>
          <li><strong>Slides in Studio</strong> for any topic and style, with pictures, as .pptx.</li>
          <li><strong>A new Student section:</strong> Today, Learn, Revise, Make and Plan, plus My books.</li>
          <li><strong>Game Studio respects your art choice:</strong> free-licence web sprites with credits, or your own
          pictures. It never generates art you said not to.</li>
          <li><strong>Song makers only where there is a real music AI</strong> (such as Google Lyria); note-writing chat
          models are labelled as a fallback.</li>
          <li><strong>See when NYXR is driving.</strong> Its own cursor and a “NYXR is using your computer” banner with a
          Stop button, in hands-free mode and everywhere else.</li>
          <li><strong>Mission Control</strong> runs multi-step tasks and holds risky steps for your OK.</li>
          <li><strong>Small signed updates.</strong> From 5.1 on, updates download only the files that changed, checked
          against a signed list.</li>
          <li><strong>Browser companion 2.0.7</strong> keeps one connection open and reports its status clearly. Reload it
          in chrome://extensions after updating.</li>
          <li><strong>Fixes.</strong> “Whats the current version of NYXR?” answers from NYXR itself; research reads a site
          you name directly; “set a reminder in 3 days to …” works; homework messages are no longer mistaken for WhatsApp
          while WhatsApp Web is open; no more 10–65 second pause on messages with “play” or “game”.</li></ul>
        <div className="update-evidence"><strong>Tested</strong><p>A pre-release pressure test found and fixed 16 issues
          (3 high: a make-it sandbox escape, the Open button running made programs, and coding projects running with
          full permissions). Known vulnerabilities in NYXR’s Python packages went from 114 to 12. About 14,100 hostile
          inputs to the request routers caused 0 crashes. 185 of 190 test files pass.</p></div>
        <div className="update-open"><strong>Known limits</strong><p>Not yet code-signed. Real AI songs need a paid music
          model (Gemini billing, OpenRouter credit or Cloudflare). Publisher sites can be slow; NYXR keeps downloading a
          textbook in the background when they are.</p></div>
      </details>
      <details className="note" id="nyxr-5-preview-4">
        <summary><span className="release-channel">NYXR 5 / 5.0.0-preview.4 · WINDOWS</span><time dateTime="2026-11-18">18 NOVEMBER 2026</time><strong>Say it your way.</strong></summary>
        <p>Changing the theme by voice or chat now understands the request instead of matching a fixed sentence.
          <a href="/download/#nyxr5-preview"> Download NYXR 5</a>.</p>
        <ul><li><strong>Any wording.</strong> “Change the theme back to Nemesis”, “Nemesis theme please”, “go back to the
          default theme” and “I want the rain look” all switch at once, with no AI. Small typos are fine when you say
          “theme”.</li>
          <li><strong>Never in the way.</strong> “Make it rain” or “write a theme song about rain” stay ordinary
          requests.</li>
          <li><strong>Built from the app.</strong> The looks NYXR offers come from its own theme list, so new looks
          work by voice the day they arrive.</li></ul>
      </details>
      <details className="note" id="nyxr-5-preview-3">
        <summary><span className="release-channel">NYXR 5 / 5.0.0-preview.3 · WINDOWS</span><time dateTime="2026-11-18">18 NOVEMBER 2026</time><strong>Install in one click. Set up in a minute.</strong></summary>
        <p>NYXR 5 is now the NYXR download. This build makes the first minutes easy.</p>
        <ul><li><strong>One-click installer.</strong> No folders or questions: press Install, and NYXR 5 opens when
          it is done. No administrator rights needed; it installs over earlier NYXR 5 previews.</li>
          <li><strong>Pick your AI in one tap.</strong> Setup finds Antigravity, Claude Code or Codex if you are
          already signed in. Or it links you to a free Groq, Gemini or OpenRouter key, saves it in Windows
          Credential Manager and tests it on the spot.</li>
          <li><strong>Your voice, end to end.</strong> A microphone check that stays on your PC, a try of voice
          typing, a sample of the spoken voice, and the hands-free bar.</li>
          <li><strong>A starter quest.</strong> Six first things to try wait in the sidebar, and tick themselves
          off as you do them.</li>
          <li><strong>F2 for hands-free</strong>, from any app. <strong>Change the theme by asking</strong>
          (“change the theme to Nexus” shows the four Nexus looks). Aurora and Blossom now drift slowly.</li>
          <li><strong>Studio keeps going.</strong> Songs, pictures and diagrams keep generating when you switch
          pages, and say so when they are ready.</li>
          <li><strong>Smarter follow-ups.</strong> “Now search for tesla” right after opening YouTube searches YouTube,
          instantly. Write for me types into the textbox you clicked before speaking.</li>
          <li><strong>Fixes.</strong> The model picker stays on screen in Game Studio; the game viewer can be closed;
          Fish Audio voices can be searched and previewed.</li></ul>
      </details>
      <details className="note" id="nyxr-5-preview-2">
        <summary><span className="release-channel">NYXR 5 / PREVIEW 5.0.0-preview.2 · WINDOWS</span><time dateTime="2026-11-18">18 NOVEMBER 2026</time><strong>Instant from the first command.</strong></summary>
        <p>The second NYXR 5 preview makes everyday commands answer in milliseconds, from the very first one.
          It installs over preview 1.</p>
        <ul><li><strong>No first-time wait.</strong> A few seconds after NYXR starts, it quietly prepares the
          commands that act on your PC. “Type hello judges in Notepad” went from about 9 seconds the first time to
          about 0.3 seconds.</li>
          <li><strong>Voice starts sooner.</strong> Holding F8 opens the connection to speech-to-text while you are
          still talking, saving about a second on the first spoken command. No audio is sent until you let go.</li>
          <li><strong>Menus you can read.</strong> The “/” command list, the model picker and notices are now
          solid in every theme, so nothing shows through them in Nemesis.</li></ul>
        <div className="update-evidence"><strong>Measured</strong><p>Through NYXR’s engine on a Windows 11 PC:
          what time is it 26–60 ms, open Notepad 19–370 ms, snap a window ~30 ms, volume up ~0.35 s, open Calculator
          ~0.5 s, take a screenshot ~0.6 s, type into a new Notepad note 0.25–0.36 s. No AI is used for any of them.</p></div>
      </details>
      <details className="note" id="nyxr-5">
        <summary><span className="release-channel">NYXR 5 / PREVIEW 5.0.0-preview.1 · WINDOWS</span><time dateTime="2026-11-17">17 NOVEMBER 2026</time><strong>Introducing NYXR 5.</strong></summary>
        <p>A new, lighter NYXR app around the same engine as every NYXR 4 beta, now an early, unsigned
          preview download that installs beside NYXR 4 and shares its chats and settings. Windows beta 6
          stays the main download. Preview 2 (above) replaces this build.</p>
        <ul><li><strong>Game Studio as an IDE.</strong> Open a folder as a project. Chat on the left, with the
          model picker and every chat feature; the game plays on the right and changes with each message.
          Every version is written to your folder, and Previous games plays or saves anything made before.</li>
          <li><strong>A hands-free bar for every app.</strong> Hold F8 anywhere to talk, or hover the bar to type.
          Its Write for me switch types into any textbox you click, corrected when the grammar scores under 9/10.</li>
          <li><strong>Home, with a living core.</strong> The NYXR core leans toward your cursor and shows when NYXR
          is listening, thinking or speaking; every theme has its own core.</li>
          <li><strong>Nemesis and responsive themes.</strong> A dark, neon-blue HUD theme. Aurora’s lights follow
          your cursor, and in Rain your cursor wipes the glass.</li>
          <li><strong>Faster to reach.</strong> Typing “/” lists every command; empty chat boxes type out
          suggestions that fit where you are.</li>
          <li><strong>Images and Music, simpler.</strong> Realistic pictures and diagrams in one gallery; music
          from a mood in one tap.</li>
          <li><strong>No surprise costs.</strong> Auto stays on each tool’s base model (Claude Haiku, GPT-5.6 Luna,
          Gemini Flash); a bigger model needs your pick or a yes.</li>
          <li><strong>Macros replay again.</strong> Replays find the app you recorded in even after it was
          reopened, and every run ends with a clear Done, Stopped or Needs attention line instead of waiting
          forever.</li></ul>
        <div className="update-evidence"><strong>Measured</strong><p>With Home open and still, all NYXR 5 processes
          together used about 16 to 31 milliseconds of CPU over 30 seconds. Write for me was checked end to end:
          “this are a short test sentence” scored 5/10 and was written as “This is a short test sentence for NYXR.”</p></div>
        <Button href="/nyxr-5-5/" secondary>Introducing NYXR 5</Button>
      </details>
      <details className="note" id="beta-6">
        <summary><span className="release-channel">WINDOWS BETA 6 / UNSIGNED EARLY ACCESS</span><time dateTime="2026-11-15">15 NOVEMBER 2026</time><strong>Games, music, pictures. One assistant.</strong></summary>
        <p>NYXR {betaRelease.version} turns NYXR into a creative hub, alongside everything from beta 5.</p>
        <figure className="games-capture">
          <img src="/screenshots/nyxr-music.png" alt="NYXR 5 Studio → Music with Chill Jazz, a 110 BPM tune in D dorian made by the built-in offline composer" width="1650" height="920" loading="lazy" />
          <figcaption>The Music page playing a song NYXR composed from one sentence.</figcaption>
        </figure>
        <ul><li><strong>Music.</strong> Describe a song and hear it at once. Change the tempo, key, mood and
          instruments, regenerate a part, edit notes, turn lyrics into a melody, and export WAV, MIDI or a project file.</li>
          <li><strong>Make anything.</strong> Drawings, posters, quizzes, tunes and small apps are made and checked even
          without a special tool. Draw and Generate image are in the + menu. Realistic pictures and photo edits use
          Antigravity’s free image tool when it is signed in.</li>
          <li><strong>Student visuals.</strong> Mind maps, concept maps, flowcharts, timelines, comparisons, Venn
          diagrams and labelled diagrams. Slides can be written through Antigravity, with pictures.</li>
          <li><strong>Instant commands.</strong> About twenty common phrases act the moment they are transcribed.
          Exhibition mode preloads everything for a live demo.</li>
          <li><strong>Email and a calmer interface.</strong> “Send it” sends the drafted email through Gmail and
          confirms only when Gmail does. The header, menus, Home and Settings are quieter, with every action still reachable.</li>
          <li><strong>Companion.</strong> “Show me how…” highlights the real buttons step by step and waits for your
          click. Press Ctrl+Alt+A and drag a box to ask about part of the screen. Focus sessions, a “Brief me” daily
          briefing and spoken reminders with snooze.</li>
          <li><strong>You stay in control.</strong> “Stop everything” or Ctrl+Alt+Backspace halts every action, and
          Settings → Permissions switches off whole kinds of action. Notes, a memory manager, custom instructions,
          schedules and a second opinion from another AI.</li>
          <li><strong>Your words, your provider.</strong> Hinglish commands such as “Chrome kholo” work, with replies
          in the language you wrote in. A provider you pick stays picked, falling back Claude Code → Codex → Antigravity.</li></ul>
        <div className="update-evidence"><strong>Executed checks</strong><p>The frozen app, its helpers, the packaged
          game player and an isolated install, upgrade and uninstall were checked against this exact installer before
          publication. Results are in BETA_ACCEPTANCE.json with the release.</p>
          <p>This build is unsigned, so Windows may warn about the publisher. Reload the Browser Companion after
          upgrading. Clean-machine laptop, microphone and different-CPU testing remain open.</p></div>
        <Button href="/download/" secondary>Download beta 6</Button>
      </details>
      <details className="note" id="beta-5">
        <summary><span className="release-channel">WINDOWS BETA 5 / UNSIGNED EARLY ACCESS</span><time dateTime="2026-11-11">11 NOVEMBER 2026</time><strong>Build it, play it, share the screen with it.</strong></summary>
        <p>NYXR {betaRelease.version} brings everything since beta 3 into one installer: Game Studio,
          signed-in AI plans, background research and a lighter interface on modest PCs.</p>
        <ul><li>Game Studio keeps a build going by itself. A game that still runs after every automatic
          repair is saved with a note, so you can play it and use Fix game. Play opens the game full
          screen, scaled and centred, in front of NYXR. Add images, files or web research as inspiration.</li>
          <li>Claude Code, Codex and Antigravity (Gemini) work through the command-line tools already
          signed in on your PC. NYXR never reads their logins. Antigravity prefers Gemini 3.5 Flash and
          otherwise uses the newest Gemini Flash your account offers.</li>
          <li>Questions that need current sources are researched in the background, with live steps and
          the pages NYXR read.</li>
          <li>The chat + button attaches files or picks a tool for the next message: Web research,
          Create a game, Write code, Use the computer, Make slides or Think longer.</li>
          <li>AUTO chooses FULL, BALANCED or PERFORMANCE from your processor, memory and graphics.
          On the build PC, idle chat CPU fell from about 45% to 2–5%.</li></ul>
        <div className="update-evidence"><strong>Executed checks</strong><p>The frozen app, its helpers and
          an isolated install, upgrade and uninstall were checked against this exact installer before
          publication. Results are in BETA_ACCEPTANCE.json with the release.</p>
          <p>This build is unsigned, so Windows may warn about the publisher. Clean-machine laptop,
          microphone and different-CPU testing remain open. Game results vary by prompt and provider.</p></div>
        <Button href="/download/" secondary>Download beta 5</Button>
      </details>
      <details className="note" id="one-prompt-games">
        <summary><span className="release-channel">DESKTOP SOURCE BETA / NOW IN BETA 5</span><time dateTime="2026-11-10">10 NOVEMBER 2026</time><strong>One sentence. An original game.</strong></summary>
        <p>Game Studio now writes original browser games from a single prompt, then checks them by
          playing them. Claude Code and Codex can write games through your own signed-in accounts.</p>
        <ul><li>Real keys and clicks test starting, moving, restarting and a short play session before a game is saved.</li>
          <li>A source check looks for limits that cannot be met, content that never appears, offers nobody
          can afford and games that end too soon.</li>
          <li>For 2D games, an AI-written player tries to win on a throwaway copy. If two separately written
          players fail, NYXR attempts a repair. Games won by out-playing a computer opponent keep their difficulty.</li>
          <li>Fix game applies a plain-language change, such as “Add sound effects and animations,” and
          keeps your last working version until the change passes its checks.</li></ul>
        <div className="update-evidence"><strong>Executed checks</strong><p>Thirteen one-prompt builds ran on
          Claude Haiku on 10 November 2026. Twelve saved, and one paused for repair; its cause was then fixed.
          Two saved games, both early card builds, had real design flaws that led to stricter checks. A person
          played Lighthouse Keeper, Garden Keeper, Lantern Rooftops and Chess vs Bot, and each worked well.</p>
          <p>These results are not a guarantee for every prompt. Successful builds took between 7 and 26 minutes,
          and 3D games do not get the automated win check yet. This update was source-only when written; it is
          included in the Windows beta 5 installer.</p></div>
        <Button href="/games/" secondary>Explore Game Studio</Button>
      </details>
      <details className="note" id="nexus-games">
        <summary><span className="release-channel">DESKTOP SOURCE BETA / NOT A NEW INSTALLER</span><time dateTime="2026-10-31">31 OCTOBER 2026</time><strong>Nexus worlds. Inside NYXR.</strong></summary>
        <p>Game Studio turns a prompt into an editable Nexus project using your configured AI provider.
          NYXR contains the player; Edit in Chrome opens the separate scene and script editor.</p>
        <ul><li>Play test fills the screen. Exit play test or Esc restores NYXR.</li>
          <li>Compact AI scene authoring and tested gameplay components cover coins, keys, checkpoints,
          hazards, moving platforms, doors and goals. Custom Nyx scripts remain supported.</li>
          <li>Raw output is saved before validation. Bounded repairs and hash-bound promotion protect
          the last working game. Import/export uses standard .nexus files.</li>
          <li>Bundled Three.js allows local playback. Generation uses your provider and its quota.</li></ul>
        <div className="update-evidence"><strong>Executed acceptance checks</strong><p>Three increasingly
          difficult cloud-generated games passed real-engine compilation and automated gameplay checks.
          The native Windows Qt test covered generation, play-only rendering, full-screen play, exit and
          the separate editor handoff. Nexus’s 19 existing browser regression groups also passed.</p>
          <p>Automated interaction checks are not a guarantee for every generated game or a substitute
          for reviewing a complete level. The public Windows beta 3 binary has not been rebuilt for this update.</p></div>
        <Button href="/games/" secondary>Explore Game Studio</Button>
      </details>
      <details className="note" id="october-reliability">
        <summary>
          <span className="release-channel">LATEST DESKTOP SOURCE / NOT A NEW INSTALLER</span>
          <time dateTime="2026-10-30">30 OCTOBER 2026</time>
        <strong>More ways to think. Better ways to act.</strong></summary>
        <p>
          OpenJarvis can now use explicitly selected cloud models as well as local Ollama. NYXR
          keeps its own action tools, verification and approvals.
        </p>
        <ul>
          <li>
            OpenJarvis supports OpenRouter, OpenAI, Anthropic, Google Gemini, DeepSeek and MiniMax,
            with separate cloud keys in Windows Credential Manager.
          </li>
          <li>
            Cloud and local inference are labeled separately. Saving a key or checking
            managed-service metadata does not generate a completion.
          </li>
          <li>
            Malformed browser verification plans get one bounded repair from a fresh observation
            before input starts. Profile, tab and document targeting remain explicit.
          </li>
          <li>
            Vision requests retain compatible image routes and purpose-specific deadlines across
            fallback.
          </li>
          <li>
            Background Replies adds a WhatsApp Web source beta: drafts first, explicitly scoped
            automatic sessions, typing/draft pauses, and no replay of uncertain sends.
          </li>
          <li>
            An optional ElevenLabs British assistant preset and bundled JARVIS Interface SFX add
            voice and sound choices without silently switching providers.
          </li>
        </ul>
        <div className="update-evidence">
          <strong>Checked in the source checkout</strong>
          <p>
            493 targeted checks passed across the selected integration suites. Cloud SDK requests
            used controlled responses. No real email, WhatsApp message or billable cloud inference
            was sent during those checks. This is not packaged-release or physical-device
            acceptance.
          </p>
        </div>
        <div className="update-open">
          <strong>Download versions are unchanged</strong>
          <p>
            The public Windows installer remains {betaRelease.version}. The signed Android
            Exhibition Basic tester has its own version and limited scope. The source additions
            above do not change either artifact or its checksum.
          </p>
        </div>
        <div className="button-row">
          <Button href="/openjarvis/" secondary>
            Set up OpenJarvis
          </Button>
          <a className="text-link" href="/download/">
            Compare download versions
          </a>
          <a className="text-link" href="/guide/#background-replies">
            Background Replies setup
          </a>
        </div>
      </details>
      <p className="updates-intro">
        What is available, what has been built, and what still needs to pass before it reaches your
        devices.
      </p>
      <details className="note" aria-labelledby="exhibition-update-title">
        <summary>
          <span className="release-channel">EXHIBITION TEST / SEPARATE LOCAL CHANNEL</span>
          <span>29 OCTOBER 2026</span>
        <strong>{exhibitionRelease.version} · Exhibition{' '}
          {exhibitionRelease.edition === 'basic' ? 'Basic' : 'Test'}</strong></summary>
        <p>
          Exhibition Test uses a separate Android app identity and requires explicit opt-in on both
          the desktop and phone. Android 10+ and the same Wi-Fi are required. Update the repository
          on your current PC, close NYXR and restart with <code>run_nyxr.bat</code>; the public beta
          3 installer is not compatible. Enable Local exhibition testing in desktop Phone settings.
        </p>
        <p>
          No account required. The local allowance is 30 test actions per UTC day and grants no
          premium entitlement. Permissions and exact confirmations remain required. Start with
          battery, listing apps and media volume.
        </p>
        <p>
          The updated desktop and tester support five-digit, same-Wi-Fi pairing. Show a connection
          code on PC, enter it on Android and approve both screens. QR remains an alternative.
          Already paired? Reconnect instead of starting setup again.
        </p>
        <p>
          The current Windows repository also adds image, local text-file and readable PDF pasting
          into main and project chats, plus a FreeLLMAPI saved-key refresh fix across account
          sessions. PDF attachments provide extracted text with page references; scanned PDFs need
          searchable text. These changes require the updated repository, rather than the older
          public beta 3 installer.
        </p>
        <ExhibitionScope />
        <PlayProtectHelp />
        <div className="update-open">
          <strong>Testing, not hardware acceptance</strong>
          <p>
            Physical-device acceptance remains pending. Public companion release gates are
            unchanged.{' '}
            {exhibitionRelease.available
              ? 'The signed tester APK and corresponding source are linked in the separate download card.'
              : 'The tester download is unavailable until the signed APK and corresponding source are hosted and their exact metadata is recorded.'}
          </p>
        </div>
        <div className="button-row">
          <Button href="/download/#exhibition-test" secondary>
            Exhibition Test download &amp; status
          </Button>
          <a className="text-link" href="/guide/#exhibition-test">
            Exhibition Test setup guide
          </a>
        </div>
      </details>
      <details className="note">
        <summary>
          <span className="release-channel">IN TESTING / WINDOWS + ANDROID</span>
          <span>27 OCTOBER 2026</span>
        <strong>{candidate.version} · Your phone joins the orbit.</strong></summary>
        <p>
          A signed Android 10+ companion and matching Windows candidate have been built locally.
          Same-Wi-Fi pairing uses pinned TLS, short-lived setup links and approval on both devices.
        </p>
        <ul>
          <li>Phone commands join normal chat, F8 and F11 instead of a separate chatbot.</li>
          <li>Contact/SIM clarification and exact confirmations for outgoing actions.</li>
          <li>
            Supported notifications, media, apps, controls, productivity handoffs and selected
            files.
          </li>
          <li>Durable command receipts and protection against repeating uncertain sends.</li>
          <li>
            Core’s 30-action daily policy and verified premium entitlements; payments remain
            inactive.
          </li>
        </ul>
        <div className="update-evidence">
          <strong>Checked locally</strong>
          <p>
            535 Python tests, 36 Android JVM tests, 72 account-service tests and packaged desktop
            checks passed. These are automated and controlled checks, not real Motorola acceptance.
          </p>
        </div>
        <div className="update-open">
          <strong>Still required</strong>
          <p>
            Production account setup and trusted allowance keys, physical Motorola/instrumentation
            testing, clean Windows acceptance, final redistribution review, Windows signing and
            public artifact hosting. Phone execution is disabled without the account/key
            configuration.
          </p>
        </div>
        <CandidateDetails platform="windows" />
        <CandidateDetails platform="android" />
        <div className="button-row">
          <Button href="/download/#nyxr5-preview" secondary>
            Build & download status
          </Button>
          <a className="text-link" href="/phone/">
            Explore phone capabilities
          </a>
        </div>
      </details>
      <details className="note">
        <summary>
          <span className="release-channel">CURRENT PUBLIC WINDOWS BETA</span>
          <span>25 OCTOBER 2026</span>
        <strong>{betaRelease.version} · The heart of NYXR.</strong></summary>
        <p>
          NEXUS brings the animated core back to the command center. Write for me, the F11 dock,
          skippable first-launch setup and upgrade backups accompany the existing coding, voice,
          Student and Macro workflows.
        </p>
        <p>
          This unsigned early-access Windows build does not include the phone companion. Bring your
          own AI connection or deliberately choose an installed local Ollama model.
        </p>
        <Button href="/download/" secondary>
          Current Windows download
        </Button>
      </details>
      </details>
    </section>
  );
}
