import LatestSetupGuide from '../components/LatestSetupGuide';
import { ExhibitionGuide } from '../components/ExhibitionRelease';
import { CompanionGuide } from '../components/PhoneCompanion';

// The guide, the notes about our pictures and the about page.
export const info = {
  documentation: {
    title: 'Quick guide.',
    content: (
      <>
        <p>
          Open what you need. Everything here happens in the app on your PC, never on this website.
        </p>
        <details className="fold" open>
          <summary>Find your place</summary>
        <p>
          NYXR 5 opens on Home: the NYXR core, a greeting and an ask box. The dock and sidebar take you to Chat, Code (a project folder with an editor and coding chat), Studio (games, pictures, music), Student, Memory, Commands and Settings. A starter quest in the sidebar shows you six first things to try.
        </p>
        </details>
        <details className="fold">
          <summary>Make a game</summary>
        <p>Ask in any chat (“make a clicker simulator”), or open Studio → Games and pick a folder: the chat sits on the left, your game plays on the right, and every message makes or changes it. Every version is saved in the folder as a page that plays in any browser. <a href="/games/">Game Studio guide</a>.</p>
        </details>
        <details className="fold">
          <summary>Talk to it</summary>
        <p>
          Press F2 in any app to turn on the hands-free bar, then hold F8 and speak. Hover the bar to type instead, or switch it to Write for me to have NYXR type into the textbox you clicked. Typing “/” in a chat lists every command, and you can change the look by just asking (“change the theme to Rain”). <a href="/nyxr-5-6/">Introducing NYXR 5</a>.
        </p>
        </details>
        <details className="fold">
          <summary>Keep the flow</summary>
        <ul>
          <li>F2 turns the hands-free bar on or off; hold F8 to speak.</li>
          <li>Ctrl+Shift+Space shows or hides NYXR from anywhere.</li>
          <li>Ctrl+Alt+A asks about anything on your screen.</li>
          <li>Ctrl+Alt+Backspace stops everything at once.</li>
          <li>F5 ends a macro recording; Esc stops a running macro.</li>
        </ul>
        </details>
        <details className="fold">
          <summary>Write for me</summary>
        <p>
          Switch the hands-free bar to Write for me, click into a textbox in any app, then hold F8 and say what to write. With grammar correction on,
          scores below 9/10 are rewritten; 9/10 or higher stays verbatim. Text is inserted and
          verified without submitting it. The speech service transcribes your audio; dictation
          cleanup uses your selected AI. It never presses Enter and refuses password fields.
        </p>
        </details>
        <details className="fold">
          <summary>Connect deliberately</summary>
        <p>
          Use guided setup to open the existing AI Providers settings, or choose local Ollama. Bring
          your own provider keys or use an installed local model; NYXR does not supply inference
          credits. Availability, models, account limits and cost depend on the service. Local Ollama
          use is an explicit choice unless local fallback is enabled.
        </p>
        </details>
        <details className="fold">
          <summary>Optional setup, at your pace</summary>
        <p>
          You can skip the NYXR account, Chrome and voice, and pick the setup up again from Settings
          or the command palette. An NYXR account is optional. The account of your AI is a different one.
        </p>
        </details>
        <details className="fold">
          <summary>Listening and speaking, separately</summary>
        <p>
          Guided setup includes a short app tour and a saved checklist. For listening, find your
          microphone, run the two-second local signal check, then select your speech-to-text engine
          in Voice settings. For speaking, choose a voice and use Test current voice. Check Windows
          output and volume if you cannot hear it. Nothing records or plays just because you open
          the tutorial. Skip a step or skip everything, and return from Home’s Tutorial &amp; setup
          checklist button whenever you want.
        </p>
        </details>
        <details className="fold">
          <summary>Let NYXR work in Cobalt</summary>
        <p>
          Cobalt is our own browser, and the simplest way to let NYXR do things on the web. Open Settings → Cobalt mode → Get Cobalt,
          then switch Cobalt mode on, or say “turn on Cobalt mode”. Ask from NYXR, or from the NYXR panel inside Cobalt. Press Stop
          whenever you like. With Cobalt mode off, browser tasks go to Chrome. <a href="/cobalt/">More about Cobalt</a>.
        </p>
        </details>
        <details className="fold">
          <summary>Or connect Chrome for browser tasks</summary>
        <p>
          Open Chrome setup in the desktop app to install/connect the NYXR Chrome extension and its
          Native Messaging host on your computer. Browser tasks may read tab URLs, titles and page
          content; content needed for your request may be sent to your selected AI provider. See the{' '}
          <a href="/privacy/">Privacy Policy</a> before connecting.
        </p>
        </details>
        <details className="fold"><summary>Set up the optional extras</summary><LatestSetupGuide /></details>
        <details className="fold"><summary>The phone companion, for testers</summary><ExhibitionGuide /><CompanionGuide /></details>
        <details className="fold">
          <summary>Connect Ashna AI</summary>
        <p>
          Open Settings → AI Providers → Ashna AI in the desktop app. Enter your API key, save it
          securely, then refresh models. Allow account-quota models if you want to use your Ashna
          credits; automatic cloud fallback has its own enable switch. Keys are never entered into
          this website.
        </p>
        </details>
        <p>
          NYXR is still in development. Visit the <a href="/download/">Download page</a> for its
          current release status.
        </p>
      </>
    ),
  },
  provenance: {
    title: 'About our pictures.',
    content: (
      <>
        <p>Every picture of the app is the real NYXR 5, opened with a made-up name and an empty data folder. Nobody’s chats or keys are in them.</p>
        <p>The websites and games on the home page were built by NYXR itself from a few messages each. We only photographed them. Some were made with a test version that isn’t out yet.</p>
        <h2>Photos inside them</h2>
        <ul>
          <li>Monsoon Loud: photo by Andre Benz, CC0, from Wikimedia Commons.</li>
          <li>Pocket Sky: photo by Daniela Cuevas, CC0, from Wikimedia Commons.</li>
        </ul>
        <h2>Drawn for this website</h2>
        <p>The moving core, the DeskBuddy, the paper and the big keys are drawings. The example on “Try a demo” always plays the same way. The film on “Film” shows an earlier NYXR; the one on “Videos” was made by NYXR 5.7 itself.</p>
      </>
    ),
  },
  about: {
    title: 'About NYXR.',
    content: (
      <>
        <p>NYXR stands for Natural-language eXecution &amp; Reasoning. It is an AI assistant for Windows that does the work instead of only talking about it.</p>
        <p>It builds websites, apps and games, helps with homework, uses your PC while you watch, and works with the AI you already have. It has <a href="/cobalt/">its own browser</a> and <a href="/deskbuddy/">a speaker you can build</a>.</p>
        <p>NYXR is free and still growing. <a href="/updates/">See what changed</a>, or <a href="/contact/">write to us</a>.</p>
      </>
    ),
  },
};
