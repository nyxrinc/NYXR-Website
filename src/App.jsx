import { useEffect, useRef, useState } from 'react';
import { pageByPath } from './data/pages';
import { stories } from './data/stories';
import usePage from './navigation/usePage';
import useScroll from './light/useScroll';
import { LivingCore, Go } from './light/parts';
import { Foot, Top } from './light/Frame';
import { info } from './light/info';
import Home from './light/Home';
import Story from './light/Story';
import { Demo, Download, Price } from './light/Useful';
import LegalPage from './pages/Legal';
import Updates from './pages/Updates';
import Blog from './pages/Blog';

function openHash() {
  try {
    const at = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (!at) return;
    for (let d = at.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
    at.scrollIntoView({ behavior: 'instant', block: 'start' });
  } catch { /* a broken address in the link */ }
}

function Page({ page, motion, setMotion }) {
  if (stories[page.id]) return <Story id={page.id} />;
  switch (page.id) {
    case 'overview': return <Home motion={motion} setMotion={setMotion} />;
    case 'download': return <Download />;
    case 'pricing': return <Price />;
    case 'demo': return <Demo />;
    case 'blog': return <Blog />;
    case 'updates': return <Updates />;
    case 'privacy': case 'terms': case 'contact': return <LegalPage page={page.id} />;
    case 'documentation': case 'provenance': case 'about': return <article className="doc"><h1>{info[page.id].title}</h1>{info[page.id].content}</article>;
    default: return <section className="scene hero" data-core="0.77,0.5,0.2"><div className="side"><h1>Nothing here.</h1><p className="lead">This page doesn’t exist, or it moved.</p><div className="row"><Go href="/">Go home</Go></div></div></section>;
  }
}

export default function App() {
  const path = usePage(), page = pageByPath[path] || { id: 'not-found', path, label: 'Page not found', description: 'Find your way back to NYXR.' };
  const [motion, setMotion] = useState(true), arrived = useRef(false);
  useScroll(path);
  useEffect(() => {
    document.title = page.id === 'overview' ? 'NYXR — Your AI Operating Environment' : `${page.label} — NYXR`;
    const canonical = document.querySelector('link[rel="canonical"]'); if (canonical) canonical.href = new URL(page.path || path, canonical.href).href;
    for (const s of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) document.querySelector(s)?.setAttribute('content', page.description);
    for (const s of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) document.querySelector(s)?.setAttribute('content', document.title);
    window.scrollTo({ top: 0, behavior: 'instant' });
    const f = requestAnimationFrame(() => { if (arrived.current) document.getElementById('main')?.focus({ preventScroll: true }); arrived.current = true; if (location.hash) openHash(); });
    addEventListener('hashchange', openHash); return () => { cancelAnimationFrame(f); removeEventListener('hashchange', openHash); };
  }, [path]);
  useEffect(() => { document.documentElement.dataset.motion = motion ? 'on' : 'off'; }, [motion]);
  return (
    <>
      <div id="top" />
      <LivingCore path={path} />
      <Top page={page} />
      <main id="main" tabIndex={-1}><div key={path}><Page page={page} motion={motion} setMotion={setMotion} /></div></main>
      <Foot motion={motion} setMotion={setMotion} />
    </>
  );
}
