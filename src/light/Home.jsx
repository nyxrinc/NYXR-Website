import { useEffect, useRef, useState } from 'react';
import { Go, Keycap, Typed, Words } from './parts';
import { DeskBuddyDevice } from '../pages/DeskBuddy';
import { nyxr5Release, nyxr5Size } from '../data/nyxr5';

export const short = nyxr5Release.version.split('.').slice(0, 2).join('.');
export const made = [
  ['monsoon-loud', 'Monsoon Loud', 'A festival, with rain'], ['lost-things', 'Museum of Lost Things', 'A museum to wander through'], ['iron-ashes', 'Iron Ashes', 'A 3D train adventure'],
  ['moon', 'Moon Watcher', 'A lesson you can poke'], ['one-pot', 'One Pot', 'Cook what’s in your fridge'], ['deep-dive', 'Deep Dive', 'Down to the trench'],
  ['baaja', 'Baaja!', 'A brass band defends a street'], ['pocket-sky', 'Pocket Sky', 'Balloon rides at sunrise'], ['paidly', 'Paidly', 'Invoices for freelancers'],
];

function Hero() {
  return (
    <section className="scene hero" data-core="0.745,0.52,0.215" aria-labelledby="hero-title">
      <div className="side">
        <Words as="h1" id="hero-title">{'Say it.\nIt’s made.'}</Words>
        <p className="lead" data-in="up">NYXR lives on your Windows PC. Ask for a website, an app or a game. It builds one, tries it out and fixes what breaks.</p>
        <div className="row" data-in="up"><Go href="/download/" icon="download">Download NYXR {short}</Go><Go href="#made" quiet icon="down">See what it made</Go></div>
      </div>
    </section>
  );
}

function Statement() {
  const words = 'You talk. NYXR does the work, checks it like a visitor would, and shows you the result.'.split(' ');
  return (
    <section className="fill" data-pin data-core="0.9,0.5,0.34">
      <div className="stick"><p className="fill-text">{words.map((w, i) => <span key={i}><span className="f" style={{ '--at': i / words.length }}>{w}</span>{' '}</span>)}</p></div>
    </section>
  );
}

function Reel() {
  return (
    <section className="reel" id="made" data-pin data-core="0.9,0.2,0" aria-labelledby="made-title">
      <div className="stick">
        <div className="reel-head"><Words id="made-title">NYXR made these.</Words><p data-in="up">Real websites and games, each from a few messages. Point at one to see its own colours.</p></div>
        <div className="reel-window"><ul className="track" data-track>
          {made.map(([id, name, what]) => (
            <li key={id} tabIndex={0} className="made"><div className="made-pic"><img src={`/made/${id}-blue.webp`} alt={`${name}, made with NYXR`} width="1280" height="800" loading="lazy" /><img className="own" src={`/made/${id}.webp`} alt="" width="1280" height="800" loading="lazy" /></div><h3>{name}</h3><p>{what}</p></li>
          ))}
        </ul></div>
      </div>
    </section>
  );
}

const asks = ['Make a mind map of photosynthesis', 'Chrome kholo', 'Where is the share button?', 'Focus for 25 minutes', 'Write a song about monsoon'];
function Voice() {
  const [down, setDown] = useState(false);
  useEffect(() => {
    const key = (v) => (e) => { if (e.key === 'F8') { e.preventDefault(); setDown(v); } }; const d = key(true), u = key(false);
    addEventListener('keydown', d); addEventListener('keyup', u); return () => { removeEventListener('keydown', d); removeEventListener('keyup', u); };
  }, []);
  return (
    <section className={`scene voice ${down ? 'talking' : ''}`} data-core="0.76,0.56,0.12" data-phone="off" data-wave="1" aria-labelledby="voice-title">
      <div className="side">
        <Words id="voice-title">{'Hold F8.\nJust talk.'}</Words>
        <Typed lines={asks} />
        <p className="lead" data-in="up">In any app. In English, Hindi or Hinglish.</p>
        <div className="row" data-in="up"><Go href="/voice/" quiet>How voice works</Go></div>
      </div>
      <div className="voice-key" data-in="drop"><Keycap big aria-label="The F8 key. Press it to try." className={`key key-big ${down ? 'down' : ''}`} onPointerDown={() => setDown(true)} onPointerUp={() => setDown(false)} onPointerLeave={() => setDown(false)}>F8</Keycap></div>
    </section>
  );
}

function Browser() {
  return (
    <section className="browser" data-pin data-core="0.9,0.5,0" aria-labelledby="browser-title">
      <div className="stick">
        <div className="browser-pic"><img src="/cobalt/royal-azure.webp" alt="Cobalt, NYXR’s own browser, in its Azure theme" width="1456" height="908" loading="lazy" /></div>
        <div className="side"><Words id="browser-title">{'It has its\nown browser.'}</Words><p className="lead" data-in="up">Cobalt. NYXR opens pages there, reads them and fills in forms while you watch.</p><div className="row" data-in="up"><Go href="/cobalt/">Meet Cobalt</Go></div></div>
      </div>
    </section>
  );
}

function Homework() {
  return (
    <section className="scene homework" data-core="0.9,0.5,0" aria-labelledby="homework-title">
      <div className="side">
        <Words id="homework-title">{'Page 185?\nSolved.'}</Words>
        <p className="lead" data-in="up">Name the book and the page. NYXR finds the official NCERT PDF, reads that page and shows every step.</p>
        <p className="fact" data-in="up"><strong>71 s</strong> for two questions, on our PC</p>
        <div className="row" data-in="up"><Go href="/students/" quiet>For students</Go></div>
      </div>
      <div className="paper" data-in="paper" role="img" aria-label="An example: x squared plus 5x plus 6 equals 0, solved step by step">
        <span className="paper-q" style={{ '--n': 0 }}>x² + 5x + 6 = 0</span><span style={{ '--n': 1 }}>x² + 2x + 3x + 6 = 0</span><span style={{ '--n': 2 }}>x(x + 2) + 3(x + 2) = 0</span><span style={{ '--n': 3 }}>(x + 2)(x + 3) = 0</span><b style={{ '--n': 4 }}>x = −2 or x = −3</b>
        <svg viewBox="0 0 60 48" aria-hidden="true"><path d="M5 26 21 42 55 6" pathLength="1" /></svg>
      </div>
    </section>
  );
}

const names = ['Claude', 'Gemini', 'Codex', 'DeepSeek', 'OpenRouter', 'Groq', 'NVIDIA', 'Mistral', 'Kimi', 'GLM'];
function Day() {
  return (
    <section className="dayscene" data-pin="day" data-core="0.8,0.47,0.17" aria-labelledby="day-title">
      <div className="stick">
        <div className="side"><Words id="day-title">{'Bring the AI\nyou already have.'}</Words><p className="lead" data-in="up">Signed in to Claude, Codex or Gemini on your PC? NYXR uses it and never sees your login. No plan? A free key works too.</p><div className="row" data-in="up"><Go href="/providers/">See the AIs</Go></div></div>
        <div className="names" aria-label={names.join(', ')}><div aria-hidden="true">{[...names, ...names].map((n, i) => <span key={i}>{n}</span>)}</div></div>
      </div>
    </section>
  );
}

function Boss({ motion, setMotion }) {
  const pressed = useRef(false); const stop = () => { pressed.current = true; setMotion(!motion); };
  return (
    <section className="scene boss" data-core="0.9,0.5,0" aria-labelledby="boss-title">
      <div className="side">
        <Words id="boss-title">{'You are\nthe boss.'}</Words>
        <p className="lead" data-in="up">NYXR shows its own cursor when it works, and asks before anything risky. One button stops everything.</p>
        <p className="lead small" role="status">{motion ? 'Try it. This one stops the whole page.' : 'Everything stopped. Press again to go on.'}</p>
      </div>
      <button type="button" className={`stop ${motion ? '' : 'stopped'}`} onClick={stop} aria-pressed={!motion} data-in="drop"><span>{motion ? 'Stop' : 'Go on'}</span></button>
    </section>
  );
}

function Desk() {
  return (
    <section className="scene desk" data-core="0.9,0.5,0" aria-labelledby="desk-title">
      <div className="side"><Words id="desk-title">{'It can sit on\nyour desk.'}</Words><p className="lead" data-in="up">DeskBuddy is a little speaker you build yourself. You talk, it answers.</p><div className="row" data-in="up"><Go href="/deskbuddy/" quiet>Build a DeskBuddy</Go></div></div>
      <div className="desk-pic" data-in="up"><DeskBuddyDevice /></div>
    </section>
  );
}

export function Ending() {
  return (
    <section className="scene ending" data-core="0.76,0.5,0.24" aria-labelledby="end-title">
      <div className="side">
        <Words id="end-title">{'What will\nyou make?'}</Words>
        <div className="row" data-in="up"><Go href="/download/" icon="download">Download NYXR {short}</Go></div>
        <p className="lead small" data-in="up">Free. Windows 10 and 11, {nyxr5Size}. Not code-signed yet, so Windows may ask before it opens.</p>
      </div>
    </section>
  );
}

export default function Home({ motion, setMotion }) {
  return (<><Hero /><Statement /><Reel /><Voice /><Browser /><Homework /><Day /><Boss motion={motion} setMotion={setMotion} /><Desk /><Ending /></>);
}
