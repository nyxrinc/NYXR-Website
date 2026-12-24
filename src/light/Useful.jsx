import { useEffect, useRef, useState } from 'react';
import { Go, Words } from './parts';
import { short } from './Home';
import { CompanionDownload } from '../components/PhoneCompanion';
import { ExhibitionDownload } from '../components/ExhibitionRelease';
import { betaRelease as old, betaSize } from '../data/release';
import { cobalt, cobaltSite } from '../data/cobalt';
import { nyxr5Release as now, nyxr5Size } from '../data/nyxr5';
import { plans, planFAQs, formatPlanPrice } from '../data/plans';

function Hash({ value }) {
  const [said, say] = useState('');
  return (<><code className="hash">{value}</code><button type="button" className="plain" onClick={() => navigator.clipboard.writeText(value).then(() => say('Copied.'), () => say('Select the text to copy it.'))}>Copy the SHA-256</button> <span role="status">{said}</span></>);
}
const Notes = ({ tag }) => <a href={`https://github.com/nyxrinc/NYXR-Website/releases/tag/${tag}`} target="_blank" rel="noopener noreferrer">Release notes on GitHub</a>;

export function Download() {
  return (
    <>
      <section className="scene hero" id="nyxr5-preview" data-core="0.76,0.5,0.23">
        <div className="side"><Words as="h1">{'Get NYXR.'}</Words><p className="lead" data-in="up">NYXR {short} for Windows 10 and 11. Free, {nyxr5Size}, and you don’t need to be the administrator.</p>
          <div className="row" data-in="up"><Go href={now.installer.url} download={now.installer.filename} icon="download" data-testid="nyxr5-download">Download NYXR {short}</Go><Go href="#first-minutes" quiet icon="down">What happens next</Go></div>
          <p className="lead small" data-in="up">Windows may ask before it opens, because NYXR isn’t code-signed yet: “More info”, then “Run anyway”.</p></div>
      </section>
      <section className="scene has-rows" id="first-minutes" data-core="0.93,0.16,0.07">
        <div className="side"><Words>{'Ready in\nminutes.'}</Words></div>
        <ul className="rows">{[['Install', 'one click, just for you'], ['Pick your AI', 'one you have, or a free one'], ['Say hello', 'hold F8 and talk']].map(([a, b], i) => <li key={a} data-in="slide" style={{ '--n': i }}><div><strong>{a}</strong><span>{b}</span></div></li>)}</ul>
      </section>
      <section className="scene has-pic" id="cobalt" data-core="0.9,0.5,0">
        <div className="side"><Words>{'And its\nbrowser.'}</Words><p className="lead" data-in="up">Cobalt is free too, and works without NYXR. {cobalt.size}, Windows 10 and 11. It isn’t code-signed yet either.</p><div className="row" data-in="up"><Go href={cobalt.download} icon="download">Download Cobalt</Go><Go href={cobaltSite} quiet>Its website</Go></div></div>
        <div className="picture" data-go><img src="/cobalt/royal-azure.webp" alt="Cobalt’s home page in its Azure theme" width="1456" height="908" loading="lazy" /></div>
      </section>
      <section className="doc get" aria-label="More downloads">
        <h2>For the careful<br />and the curious.</h2>
        <details className="fold"><summary>Check that your download is real</summary><p>Compare the file’s SHA-256 with this one.</p><Hash value={now.installer.sha256} /></details>
        <details className="fold"><summary>Source code and notes</summary><p><a href={now.source.url} download={now.source.filename}>The source of NYXR {now.version}</a></p><p><Notes tag={now.tag} /></p></details>
        {old.available && <details className="fold" id="nyxr-4"><summary>The older NYXR {old.version}</summary><p>The app before NYXR 5, {betaSize}. It uses the same chats and settings, so you can go back and forth.</p><p><a href={old.installer.url} download={old.installer.filename} data-testid="beta-download">Download NYXR {old.version}</a></p><p><a href={old.source.url} download={old.source.filename}>Its source</a></p><p><a href="/beta-SHA256SUMS.txt" download>Checksums</a></p><p><Notes tag={`v${old.version}`} /></p><Hash value={old.installer.sha256} /></details>}
        <details className="fold" id="android-companion"><summary>Phone companion, for testers</summary><ExhibitionDownload /><CompanionDownload /></details>
      </section>
    </>
  );
}

export function Price() {
  return (
    <>
      <section className="scene hero" data-core="0.79,0.5,0.19"><div className="side"><h1 className="price" data-in="words"><span className="w" style={{ '--n': 0 }}>₹0</span></h1><p className="lead" data-in="up">NYXR is free. No subscription, no trial that ends, no hidden costs from us.</p><div className="row" data-in="up"><Go href="/download/" icon="download">Download NYXR {short}</Go></div></div></section>
      <section className="scene has-rows" data-core="0.93,0.16,0.07"><div className="side"><Words>{'What can\ncost money?'}</Words></div><ul className="rows">{[['Your AI', 'only if your own plan or key costs something'], ['Free limits', 'each company sets its own, and they change'], ['DeskBuddy', 'the five parts you buy'], ['Cobalt', 'nothing']].map(([a, b], i) => <li key={a} data-in="slide" style={{ '--n': i }}><div><strong>{a}</strong><span>{b}</span></div></li>)}</ul></section>
      <section className="scene has-rows" id="plans" data-core="0.9,0.5,0"><div className="side"><Words>{'Maybe later.'}</Words><p className="lead" data-in="up">Ideas for paid extras like backup and sharing. None of them exists yet, and you can’t buy anything.</p></div><ul className="rows">{plans.filter((p) => p.id !== 'core').map((p, i) => <li key={p.id} data-in="slide" style={{ '--n': i }}><div><strong>{p.name}</strong><span>planned: {formatPlanPrice(p.price)} {p.period}</span></div></li>)}</ul></section>
      <section className="doc get" aria-label="Questions"><h2>Questions</h2>{planFAQs.filter((q) => !/Preview plan/.test(q.question)).map((q) => <details className="fold" key={q.question}><summary>{q.question}</summary><p>{q.answer}</p></details>)}</section>
    </>
  );
}

const plays = {
  'Make a website for my bakery': ['Plans the pages', 'Writes it and finds photos', 'Opens it on a computer and a phone', 'Repairs a button that did nothing', 'Shows you the finished site'],
  'Remind me at 6 to call Mum': ['Understands the time', 'Sets the reminder', 'Tells you it’s done'],
  'Solve page 185, question 1': ['Finds the official textbook PDF', 'Opens the right page', 'Solves it, step by step', 'Checks the answer'],
};
export function Demo() {
  const all = Object.keys(plays), [ask, setAsk] = useState(all[0]), [at, setAt] = useState(0), t = useRef(0);
  useEffect(() => { clearInterval(t.current); if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setAt(plays[ask].length); return; } setAt(0); t.current = setInterval(() => setAt((v) => { if (v >= plays[ask].length) clearInterval(t.current); return v + 1; }), 1100); return () => clearInterval(t.current); }, [ask]);
  return (
    <section className="scene hero demo" data-core="0.82,0.4,0.15"><div className="side"><Words as="h1">{'Try one.'}</Words><div className="asks" role="group" aria-label="Pick a request">{all.map((a) => <button key={a} type="button" aria-pressed={a === ask} onClick={() => setAsk(a)}>“{a}”</button>)}</div>
      <ol className="steps" aria-live="polite">{plays[ask].map((s, i) => <li key={ask + s} className={i < at ? 'done' : ''}>{s}</li>)}</ol><p className="lead small">This is an example that always plays the same way. The real NYXR runs on your PC.</p></div></section>
  );
}
