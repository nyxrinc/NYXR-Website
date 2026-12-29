import { useState } from 'react';
import { Go, Keycap, Picture, Typed, Words } from './parts';
import { DeskBuddyDevice } from '../pages/DeskBuddy';
import { deskbuddy } from '../data/deskbuddy';
import { stories } from '../data/stories';
import { themes } from '../data/product';
import { cobalt, cobaltSite } from '../data/cobalt';
import { Ending } from './Home';

const where = (h) => (h === 'cobalt' ? cobalt.download : h === 'site' ? cobaltSite : h);
function Shown({ pic, eager }) {
  return <Picture {...pic} eager={eager} className={pic.small ? 'small' : pic.tall ? 'tall' : ''} />;
}

function Part({ part, n }) {
  const { t, p, rows, facts, keys, pic, day, link, id } = part; const kind = rows ? 'has-rows' : pic ? 'has-pic' : '';
  const inside = (
    <>
      <div className="side">
        <Words>{t}</Words>
        {p && <p className="lead" data-in="up">{p}</p>}
        {keys && <ul className="keys">{keys.map(([k, what], i) => <li key={k} data-in="slide" style={{ '--n': i }}><Keycap>{k}</Keycap><span>{what}</span></li>)}</ul>}
        {facts && <dl className="facts">{facts.map(([v, what], i) => <div key={v} data-in="slide" style={{ '--n': i }}><dt>{v}</dt><dd>{what}</dd></div>)}</dl>}
        {link && <div className="row" data-in="up"><Go href={where(link[1])} quiet>{link[0]}</Go></div>}
      </div>
      {rows && <ul className="rows">{rows.map(([a, b, href], i) => { const x = <><strong>{a}</strong><span>{b}</span></>; return <li key={a} data-in={n % 2 ? 'slide' : 'up'} style={{ '--n': i }}>{href ? <a href={href}>{x}</a> : <div>{x}</div>}</li>; })}</ul>}
      {pic && <Shown pic={pic} />}
    </>
  );
  if (day) return <section id={id} className={`dayscene shorter ${kind} ${rows || pic ? '' : 'lit'}`} data-pin="day" data-core="0.82,0.42,0.13"><div className="stick">{inside}</div></section>;
  return <section id={id} className={`scene ${kind} ${part.core ? 'lit' : ''}`} data-core={part.core || (n % 2 ? '0.93,0.16,0.07' : '0.9,0.5,0')} data-wave={part.wave ? 1 : 0}>{inside}</section>;
}

function Looks() {
  const [now, setNow] = useState('nemesis'); const look = themes.find((t) => t.id === now);
  return (
    <section className="scene looks" data-core="0.9,0.5,0" aria-labelledby="looks-title">
      <div className="side"><h2 id="looks-title" className="sr-only">Themes</h2><div className="look-names" role="group" aria-label="Choose a theme to see">{themes.map((t) => <button key={t.id} type="button" aria-pressed={now === t.id} onClick={() => setNow(t.id)}>{t.name}</button>)}</div><p className="lead" aria-live="polite">{look.description}</p></div>
      <div className="picture look-pic" data-go><img key={now} src={`/screenshots/theme-${now}.webp`} alt={`NYXR in its ${look.name} theme`} width="1650" height="920" /></div>
    </section>
  );
}

function Build() {
  return (
    <section className="scene build" id="build" data-core="0.9,0.5,0" aria-labelledby="build-title">
      <div className="side"><Words id="build-title">{'Five parts\nand a cable.'}</Words><p className="lead" data-in="up">Wire it up and plug it in. Open Settings, then NYXR DeskBuddy Connector, type your Wi-Fi and click Install.</p></div>
      <ul className="rows">{deskbuddy.parts.map(([a, b], i) => <li key={a} data-in="slide" style={{ '--n': i }}><div><strong>{a}</strong><span>{b}</span></div></li>)}</ul>
      <details className="fold" id="wiring"><summary>Which wire goes where</summary><div className="table"><table><thead><tr><th scope="col">Part</th><th scope="col">Pin</th><th scope="col">ESP32</th></tr></thead><tbody>{deskbuddy.wiring.map(([a, b, c]) => <tr key={a + b}><td>{a}</td><td>{b}</td><td>{c}</td></tr>)}</tbody></table></div><p>{deskbuddy.firmwareNote}</p></details>
    </section>
  );
}

const inMotion = { src: '/videos/nyxr-in-motion.webm', type: 'video/webm', poster: '/screenshots/nyxr5-home.webp', label: 'Twenty seconds inside an earlier NYXR' };
function Film({ film }) {
  const f = film === true ? inMotion : film;
  return <div className="film" data-in="up"><video controls preload="metadata" playsInline poster={f.poster} aria-label={f.label}><source src={f.src} type={f.type} /></video>{f.credit && <p style={{ margin: '10px 4px 0', fontSize: 14, opacity: 0.75 }}>{f.credit}</p>}</div>;
}

export default function Story({ id }) {
  const s = stories[id];
  return (
    <>
      <section className={`scene hero ${s.pic || s.device || s.film ? '' : 'lit'} ${s.pic ? 'has-pic' : ''} ${s.film ? 'has-film' : ''} story-${id}`} data-core={s.core || '0.9,0.5,0'} data-wave={s.wave ? 1 : 0}>
        <div className="side">
          <Words as="h1">{s.title}</Words>
          {s.typed && <Typed lines={s.typed} />}
          <p className="lead" data-in="up">{s.lead}</p>
          <div className="row" data-in="up"><Go href={where(s.go[1])} icon={/ownload/.test(s.go[0]) ? 'download' : 'arrow'}>{s.go[0]}</Go>{s.extra && <Go href={where(s.extra[1])} quiet>{s.extra[0]}</Go>}</div>
        </div>
        {s.pic && <Shown pic={s.pic} eager />}
        {s.device && <div className="desk-pic" data-in="up"><DeskBuddyDevice /></div>}
        {s.film && <Film film={s.film} />}
      </section>
      {s.looks && <Looks />}
      {s.parts.map((p, i) => <Part key={p.t} part={p} n={i} />)}
      {id === 'deskbuddy' && <Build />}
      {!['in-motion', 'cobalt'].includes(id) && <Ending />}
    </>
  );
}
