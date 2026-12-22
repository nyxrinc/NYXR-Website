import Core from '../components/Core';
import Icon from '../components/Icon';
import { Button, Eyebrow } from '../components/Primitives';
import { DeskBuddyHome } from './DeskBuddy';
import { carriesOver, cobaltSite, comparison, highlights, highlights51, highlights55, measured51, nyxr5, shots, timeline } from '../data/nyxr5';

/** Introducing NYXR 5.5: what is new, what we measured, and how it grew from the first NYXR 4 build. */
export default function Nyxr5() {
  return (
    <div className="nyxr5-page">
      <section className="nyxr5-hero container" aria-labelledby="nyxr5-title">
        <div className="nyxr5-hero-copy" data-reveal>
          <Eyebrow>NYXR / INTRODUCING</Eyebrow>
          <span className="nyxr5-status">
            <i /> NYXR 5.5 · {nyxr5.status}
          </span>
          <h1 id="nyxr5-title">
            Introducing <span className="text-cyan">NYXR 5.5.</span>
          </h1>
          <h2>Made Real.</h2>
          <p>
            Describe a website, a phone app or a Windows program. NYXR 5.5 builds it, opens it, uses it like a
            visitor and fixes what breaks. Then one button puts your site online. And everything else is still
            here: Cobalt, the browser it can work in, DeskBuddy on your desk, homework from your actual textbook
            page and answers that check themselves.
          </p>
          <div className="button-row">
            <Button href="/download/#nyxr5-preview" icon="download">
              Download NYXR 5.5
            </Button>
            <Button href="/cobalt/" secondary>
              Meet Cobalt
            </Button>
          </div>
          <p className="nyxr5-note">{nyxr5.statusNote}</p>
        </div>
        <div className="nyxr5-hero-core" aria-hidden="true">
          <div className="nyxr5-rings">
            <i />
            <i />
            <i />
          </div>
          <Core />
          <span className="nyxr5-five">5.5</span>
        </div>
      </section>

      <section className="nyxr5-highlights container" aria-labelledby="nyxr55-title">
        <header data-reveal>
          <Eyebrow>NEW / MADE REAL</Eyebrow>
          <h2 id="nyxr55-title">Describe it. Then open it.</h2>
          <p>
            Writing the code is only half the work. In 5.5 NYXR goes on: it builds the thing, opens it, uses it
            like the person you made it for, and repairs what doesn’t work.
          </p>
        </header>
        <figure data-reveal style={{ margin: '28px 0 34px' }}>
          <img src="/screenshots/nyxr55-projects.webp" alt="NYXR Projects with a finished website: the conversation and its checked steps on the left, the site in the preview on the right" width="1440" height="860" loading="lazy" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 16 }} />
          <figcaption className="nyxr5-note" style={{ marginTop: 10 }}>A shop made from one request, in NYXR 5.5. NYXR opened every page and tried the basket, the checkout and the booking before showing it. Photo on the site: <a href="https://commons.wikimedia.org/wiki/File:Okopod_-_Pottery_Studio.jpg">Lorna Satchell</a>, CC BY 4.0, found by NYXR.</figcaption>
        </figure>
        <div className="nyxr5-grid">
          {highlights55.map((h, i) => (
            <article key={h.title} data-reveal style={{ '--i': i }}>
              <span className="source-feature-icon">
                <Icon name={h.icon} size={23} />
              </span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
              <p className="source-feature-detail">{h.detail}</p>
            </article>
          ))}
        </div>
        <div className="button-row" style={{ marginTop: 22 }}>
          <Button href="/blog/#nyxr-5-5" secondary>
            How it works, and what it can’t do
          </Button>
        </div>
      </section>

      <section className="nyxr5-gallery container" id="cobalt" aria-labelledby="cobalt-title">
        <header data-reveal>
          <Eyebrow>COBALT</Eyebrow>
          <h2 id="cobalt-title">A browser NYXR can work in.</h2>
          <p>
            Cobalt is our free Chromium browser for Windows: tabs down the side, six moving themes and a
            built-in shield. Say “turn on Cobalt mode” and NYXR can open tabs, read pages, click and fill in
            forms there. It looks at the page again after each change, and a Stop button is always in reach.
          </p>
        </header>
        <figure data-reveal style={{ margin: '28px 0 0' }}>
          <a href="/cobalt/">
            <img src="/cobalt/nyxr-finished.webp" alt="A pizza order form NYXR filled in inside Cobalt, with its checked steps and its answer in the NYXR panel" width="1440" height="900" loading="lazy" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 16 }} />
          </a>
        </figure>
        <div className="button-row" style={{ marginTop: 28 }}>
          <Button href="/cobalt/">More about Cobalt</Button>
          <Button href={cobaltSite} secondary>Cobalt’s own website</Button>
        </div>
      </section>

      <section className="container" aria-label="NYXR DeskBuddy">
        <DeskBuddyHome />
      </section>

      <section className="nyxr5-highlights container" aria-labelledby="nyxr51-highlights-title">
        <header data-reveal>
          <Eyebrow>INSIDE NYXR 5</Eyebrow>
          <h2 id="nyxr51-highlights-title">Six more things the first NYXR 5 couldn’t do.</h2>
        </header>
        <div className="nyxr5-grid">
          {highlights51.map((h, i) => (
            <article key={h.title} data-reveal style={{ '--i': i }}>
              <span className="source-feature-icon">
                <Icon name={h.icon} size={23} />
              </span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
              <p className="source-feature-detail">{h.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="nyxr5-highlights container" aria-labelledby="nyxr51-measured-title">
        <header data-reveal>
          <Eyebrow>MEASURED</Eyebrow>
          <h2 id="nyxr51-measured-title">Numbers, not adjectives.</h2>
          <p>
            Measured on a Windows 11 PC through NYXR’s own engine. The method, every table and what
            we didn’t get right are on the blog.
          </p>
        </header>
        <div className="nyxr51-measured" data-reveal>
          {measured51.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="button-row" style={{ marginTop: 22 }}>
          <Button href="/blog/#checks-its-own-work" secondary>
            Read the write-up
          </Button>
        </div>
      </section>

      <section className="nyxr5-gallery container" aria-labelledby="nyxr5-gallery-title">
        <header data-reveal>
          <Eyebrow>SEE IT</Eyebrow>
          <h2 id="nyxr5-gallery-title">The real app.</h2>
          <p>Screenshots of NYXR 5 on a fresh data folder.</p>
        </header>
        <div className="nyxr5-shots">
          {shots.map((s) => (
            <figure key={s.src} data-reveal>
              <img src={s.src} alt={s.alt} width={s.width || 1600} height={s.height || 1000} loading="lazy" />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="nyxr5-highlights container" aria-labelledby="nyxr5-highlights-title">
        <header data-reveal>
          <Eyebrow>FROM NYXR 5</Eyebrow>
          <h2 id="nyxr5-highlights-title">Still here, and still light.</h2>
        </header>
        <div className="nyxr5-grid">
          {highlights.map((h, i) => (
            <article key={h.title} data-reveal style={{ '--i': i }}>
              <span className="source-feature-icon">
                <Icon name={h.icon} size={23} />
              </span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
              <p className="source-feature-detail">{h.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="nyxr5-compare container" id="what-changed" aria-labelledby="nyxr5-compare-title">
        <header data-reveal>
          <Eyebrow>THEN / NOW</Eyebrow>
          <h2 id="nyxr5-compare-title">From the first NYXR 4 build to NYXR 5.5.</h2>
          <p>
            The first NYXR 4 build was a single Python file: one window, one model, a HUD and a
            command terminal. Here is what each part became, side by side.
          </p>
        </header>
        <div className="nyxr5-table" role="table" aria-label="First NYXR 4 build compared with NYXR 5.5">
          <div className="nyxr5-row nyxr5-row-head" role="row">
            <span role="columnheader">Area</span>
            <span role="columnheader">First NYXR 4 build</span>
            <span role="columnheader">NYXR 5.5</span>
          </div>
          {comparison.map(([area, then, now]) => (
            <div className="nyxr5-row" role="row" key={area} data-reveal>
              <span role="rowheader">{area}</span>
              <span role="cell" data-label="First NYXR 4 build" className={then === 'None.' ? 'nyxr5-none' : ''}>{then}</span>
              <span role="cell" data-label="NYXR 5.5">{now}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="nyxr5-keeps container" aria-labelledby="nyxr5-keeps-title">
        <div data-reveal>
          <Eyebrow>WHAT STAYS</Eyebrow>
          <h2 id="nyxr5-keeps-title">
            A new app.
            <br />
            <span className="text-cyan">The same engine.</span>
          </h2>
          <p>
            NYXR 5 did not start over. The engine behind every NYXR 4 beta runs inside it, so
            everything you rely on comes along, and 5.5 makes that engine sharper.
          </p>
        </div>
        <ul>
          {carriesOver.map((item) => (
            <li key={item} data-reveal>
              <Icon name="check" size={15} /> {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="nyxr5-timeline container" aria-labelledby="nyxr5-timeline-title">
        <Eyebrow>HOW WE GOT HERE</Eyebrow>
        <h2 id="nyxr5-timeline-title">Six steps, one core.</h2>
        <ol>
          {timeline.map(([title, text], i) => (
            <li key={title} data-reveal>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <strong>{title}</strong>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="nyxr5-cta container" aria-labelledby="nyxr5-cta-title" data-reveal>
        <h2 id="nyxr5-cta-title">Get NYXR 5.5.</h2>
        <p>
          One click installs it, no admin rights needed. A short setup finds the AI you already have and tests your microphone and voice, then a starter quest shows you around. It installs over NYXR 5 previews, keeps your chats, projects and settings, and from now on updates only download what changed.
        </p>
        <div className="button-row">
          <Button href="/download/#nyxr5-preview" icon="download">
            Download NYXR 5.5
          </Button>
          <Button href="/updates/#nyxr-5-5" secondary>
            NYXR 5.5 release notes
          </Button>
        </div>
      </section>
    </div>
  );
}

/** The home page's banner for NYXR 5.5. */
export function Nyxr5Intro() {
  return (
    <section className="nyxr5-intro container" aria-labelledby="nyxr5-intro-title">
      <a href="/nyxr-5-5/" className="nyxr5-intro-card" data-reveal>
        <div className="nyxr5-intro-copy">
          <Eyebrow>INSIDE NYXR 5.5 / MADE REAL</Eyebrow>
          <h2 id="nyxr5-intro-title">
            Introducing <span className="text-cyan">NYXR 5.5.</span>
          </h2>
          <p>
            It builds real websites, phone apps and Windows programs, uses them like a visitor, fixes what
            breaks and puts your site online with one button.
          </p>
          <span className="text-link">
            See what’s new <Icon size={16} />
          </span>
        </div>
        <ul className="nyxr5-intro-points" aria-label="NYXR 5.5 highlights">
          {highlights55.slice(0, 4).map((h) => (
            <li key={h.title}>
              <Icon name={h.icon} size={17} />
              {h.title}
            </li>
          ))}
        </ul>
      </a>
    </section>
  );
}
