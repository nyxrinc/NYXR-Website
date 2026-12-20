import { useState } from 'react';
import Icon from '../components/Icon';
import { Button, Eyebrow } from '../components/Primitives';
import {
  cobalt, cobaltAlone, cobaltAsks, cobaltControl, cobaltNotYet, cobaltSite, cobaltSteps, cobaltThemes,
} from '../data/cobalt';

/** NYXR's app logo and Cobalt's logo, joined by a beam: the 5.3 emblem. */
export function CobaltLink() {
  return (
    <div className="cobalt-link" aria-hidden="true">
      <span className="cobalt-mark nyxr-mark"><img src="/cobalt/nyxr-logo.webp" alt="" width="512" height="512" /></span>
      <span className="cobalt-beam"><i /><i /><i /></span>
      <span className="cobalt-mark"><img src="/cobalt/cobalt-logo.svg" alt="" width="120" height="120" /></span>
    </div>
  );
}

/** Pick a theme and the photo, its frame and the light behind it all change. */
export function CobaltThemes({ eager = false }) {
  const [index, setIndex] = useState(0);
  const theme = cobaltThemes[index];
  const light = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`);
  };
  return (
    <div className="cobalt-themes" style={{ '--glow': theme.glow }}>
      <div className="cobalt-frame" onPointerMove={light}>
        <img
          key={theme.id}
          src={`/cobalt/${theme.id}.webp`}
          alt={`Cobalt’s home page in the ${theme.name} theme: ${theme.says}, with tabs in the sidebar, a clock and a search box`}
          width="1440"
          height="900"
          loading={eager ? 'eager' : 'lazy'}
        />
      </div>
      <div className="cobalt-picker" role="group" aria-label="Cobalt themes">
        {cobaltThemes.map((t, i) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={i === index}
            style={{ '--dot': t.glow }}
            onPointerEnter={() => { new Image().src = `/cobalt/${t.id}.webp`; }}
            onClick={() => setIndex(i)}
          >
            <i /> {t.name}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Home: the launch, right under the hero. */
export function CobaltHome() {
  return (
    <section className="cobalt-home container" aria-labelledby="cobalt-home-title">
      <header data-reveal>
        <CobaltLink />
        <Eyebrow>JUST LAUNCHED / NYXR 5.3 · WITH COBALT</Eyebrow>
        <h2 id="cobalt-home-title">
          We made a browser. <span>NYXR can use it.</span>
        </h2>
        <p>
          Cobalt is our own free browser for Windows. Ask NYXR to open a page, read it or fill in a
          form, and watch it happen, with a Stop button in reach. It’s a good browser without NYXR too.
        </p>
        <div className="button-row">
          <Button href="/cobalt/">Meet Cobalt</Button>
          <Button href={cobalt.download} icon="download" secondary>
            Download Cobalt
          </Button>
        </div>
      </header>
      <div data-reveal>
        <CobaltThemes />
      </div>
    </section>
  );
}

export default function Cobalt() {
  return (
    <div className="nyxr5-page cobalt-page">
      <section className="cobalt-hero container" aria-labelledby="cobalt-title">
        <div data-reveal>
          <CobaltLink />
          <span className="nyxr5-status">
            <i /> Cobalt {cobalt.version} · Out now, with NYXR 5.3
          </span>
          <h1 id="cobalt-title">
            The browser <span className="text-cyan">NYXR works in.</span>
          </h1>
          <p>
            Cobalt is our own free browser for Windows. Turn on Cobalt mode and ask: NYXR opens the page,
            reads it, clicks, types and fills in forms, and checks each change while you watch.
          </p>
          <div className="button-row">
            <Button href={cobalt.download} icon="download">Download Cobalt</Button>
            <Button href="/download/#nyxr5-preview" icon="download" secondary>Download NYXR 5.3</Button>
          </div>
          <p className="nyxr5-note">
            Cobalt {cobalt.version} · {cobalt.size} · Windows 10 and 11, 64-bit. Already have NYXR 5.3? Get it in Settings → Cobalt mode.
          </p>
        </div>
      </section>

      <section className="cobalt-proof container" aria-labelledby="cobalt-how-title">
        <header data-reveal>
          <Eyebrow>HOW IT WORKS</Eyebrow>
          <h2 id="cobalt-how-title">Ask. Watch. Check.</h2>
        </header>
        <ol className="db-steps">
          {cobaltSteps.map(([title, text], i) => (
            <li key={title} data-reveal>
              <span className="db-step-no">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <figure className="cobalt-run" data-reveal>
          <img src="/cobalt/nyxr-at-work.webp" alt="NYXR filling in a pizza order form in Cobalt: a large pizza with bacon and extra cheese, with its steps listed in the NYXR panel" width="1456" height="908" loading="lazy" />
          <figcaption>A real run on a public test form. We asked for a large pizza with bacon and extra cheese, not submitted. It took 22 seconds with Claude Haiku.</figcaption>
        </figure>
      </section>

      <section className="nyxr5-highlights container" aria-labelledby="cobalt-ask-title">
        <header data-reveal>
          <Eyebrow>TRY SAYING</Eyebrow>
          <h2 id="cobalt-ask-title">Things to ask for.</h2>
        </header>
        <div className="cobalt-asks">
          {cobaltAsks.map(([say, does]) => (
            <article key={say} data-reveal>
              <h3>{say}</h3>
              <p>{does}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="nyxr5-highlights container" aria-labelledby="cobalt-look-title">
        <header data-reveal>
          <Eyebrow>THE BROWSER</Eyebrow>
          <h2 id="cobalt-look-title">Pick a look. It moves.</h2>
        </header>
        <CobaltThemes />
        <div className="nyxr5-grid">
          {cobaltAlone.map((item) => (
            <article key={item.title} data-reveal>
              <Icon name={item.icon} size={22} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="button-row">
          <Button href={cobaltSite} secondary>See Cobalt’s own website</Button>
        </div>
      </section>

      <section className="cobalt-control container" aria-labelledby="cobalt-control-title">
        <header data-reveal>
          <Eyebrow>YOU’RE IN CHARGE</Eyebrow>
          <h2 id="cobalt-control-title">It’s your browser.</h2>
        </header>
        <dl>
          {cobaltControl.map(([title, text]) => (
            <div key={title} data-reveal>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <aside className="cobalt-notyet" data-reveal>
          <strong>What it doesn’t do yet</strong>
          <ul>
            {cobaltNotYet.map((text) => <li key={text}>{text}</li>)}
          </ul>
        </aside>
      </section>

      <section className="nyxr5-cta container" aria-labelledby="cobalt-cta-title" data-reveal>
        <h2 id="cobalt-cta-title">Get them both.</h2>
        <p>
          Install NYXR 5.3 and Cobalt, open NYXR’s Settings and switch on Cobalt mode. Both are free.
        </p>
        <div className="button-row">
          <Button href={cobalt.download} icon="download">Download Cobalt</Button>
          <Button href="/download/#nyxr5-preview" icon="download" secondary>Download NYXR 5.3</Button>
        </div>
        <p className="nyxr5-note">
          <a href="/blog/#nyxr-5-3">How we built it</a> · <a href={cobalt.notes}>Cobalt’s release notes</a>
        </p>
      </section>
    </div>
  );
}
