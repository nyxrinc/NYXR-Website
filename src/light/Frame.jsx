import { useEffect, useRef } from 'react';
import { pages, pageById } from '../data/pages';
import { contactEmail, contactHref } from '../pages/Legal';
import { Go } from './parts';
import Icon from '../components/Icon';

const bar = [['nyxr5', 'What’s new'], ['cobalt', 'Cobalt'], ['games', 'Games'], ['students', 'Students'], ['deskbuddy', 'DeskBuddy'], ['pricing', 'Price']];
const big = [['overview', 'Home'], ['features', 'Everything it can do'], ['coding', 'Websites and apps'], ['games', 'Games'], ['videos', 'Videos'], ['onscreen', 'On-screen mode'], ['students', 'Students'], ['voice', 'Voice'], ['cobalt', 'Cobalt'], ['deskbuddy', 'DeskBuddy']];
const more = [['computer', 'Using your PC'], ['chat', 'Chat'], ['slideshows', 'Slides'], ['providers', 'The AIs'], ['personalization', 'Themes'], ['skills', 'Skills'], ['macros', 'Routines'], ['hud', 'Small window'], ['intelligence', 'Inside the core'], ['phone', 'Phone companion'], ['openjarvis', 'OpenJarvis']];
const read = [['nyxr5', 'What’s new'], ['updates', 'Release notes'], ['blog', 'Blog'], ['documentation', 'Quick guide'], ['demo', 'Try a demo'], ['gallery', 'Pictures'], ['in-motion', 'Film'], ['pricing', 'Price'], ['about', 'About'], ['contact', 'Contact']];
const small = [['privacy', 'Privacy'], ['terms', 'Terms'], ['provenance', 'About our pictures']];
const Links = ({ list, now, onClick }) => list.map(([id, label]) => <a key={id} href={pageById[id].path} aria-current={now === id ? 'page' : undefined} onClick={onClick}>{label}</a>);
export const listed = new Set([...big, ...more, ...read, ...small].map(([id]) => id).concat('download')); // every page is in the menu
if (import.meta.env.DEV) for (const p of pages) if (!listed.has(p.id)) console.error('Not in the menu:', p.id);

export function Name() { return <a className="name" href="/" aria-label="NYXR home" title="Natural-language eXecution & Reasoning"><img src="/cobalt/nyxr-logo.webp" alt="" width="512" height="512" />NYXR</a>; }

export function Top({ page }) {
  const menu = useRef(null); const close = () => menu.current?.close();
  useEffect(close, [page.path]);
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="top">
        <Name />
        <nav aria-label="Main navigation"><Links list={bar} now={page.id} /></nav>
        <button type="button" className="more" aria-haspopup="dialog" onClick={() => menu.current.showModal()}>All pages</button>
        <Go href="/download/" icon="download">Download</Go>
      </header>
      <dialog className="menu" ref={menu} aria-label="All pages">
        <div className="menu-top"><Name /><button type="button" className="menu-close" onClick={close}>Close <Icon name="close" size={20} /></button></div>
        <div className="menu-lists"><nav className="menu-big" aria-label="Main pages"><Links list={big} now={page.id} onClick={close} /></nav><nav aria-label="More of NYXR"><h2>More of NYXR</h2><Links list={more} now={page.id} onClick={close} /></nav><nav aria-label="To read"><h2>To read</h2><Links list={[...read, ...small]} now={page.id} onClick={close} /></nav></div>
      </dialog>
    </>
  );
}

export function Foot({ motion, setMotion }) {
  return (
    <footer className="foot">
      <div className="foot-lists">
        <div className="foot-about"><Name /><p>Your own AI assistant for Windows.</p><a href={contactHref}>{contactEmail}</a></div>
        <nav aria-label="NYXR"><h2>NYXR</h2><Links list={big.slice(1)} /></nav><nav aria-label="More"><h2>More</h2><Links list={more} /></nav><nav aria-label="Read"><h2>Read</h2><Links list={read} /></nav>
      </div>
      <div className="foot-end"><Links list={small} /><button type="button" className="plain" aria-pressed={!motion} onClick={() => setMotion(!motion)}>{motion ? 'Stop the movement' : 'Start the movement'}</button><a href="#top">Back to the top</a></div>
    </footer>
  );
}
