import Icon from '../components/Icon';
import { Button, Eyebrow } from '../components/Primitives';
import { deskbuddy } from '../data/deskbuddy';

/** The DeskBuddy illustration: drawn in code (no photo), so it stays sharp and follows the site's colours. */
export function DeskBuddyDevice({ small = false }) {
  return (
    <svg
      className={small ? 'db-device db-device-small' : 'db-device'}
      viewBox="0 0 420 300"
      role="img"
      aria-label="NYXR DeskBuddy: a small speaker cube with a microphone, a blue status light and sound waves"
    >
      <defs>
        <linearGradient id="db-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--db-body-top)" />
          <stop offset="1" stopColor="var(--db-body-bottom)" />
        </linearGradient>
        <radialGradient id="db-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="var(--db-accent)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--db-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="210" cy="262" rx="150" ry="16" className="db-shadow" />
      <g className="db-waves">
        <path d="M318 120 q22 30 0 60" />
        <path d="M338 104 q36 46 0 92" />
        <path d="M358 88 q50 62 0 124" />
        <path d="M102 120 q-22 30 0 60" />
        <path d="M82 104 q-36 46 0 92" />
      </g>
      <rect x="110" y="58" width="200" height="196" rx="34" fill="url(#db-body)" className="db-shell" />
      <rect x="110" y="58" width="200" height="196" rx="34" className="db-edge" />
      <g className="db-grille">
        {Array.from({ length: 7 }).map((_, row) =>
          Array.from({ length: 7 }).map((__, col) => {
            const x = 150 + col * 20;
            const y = 118 + row * 16;
            const d = Math.hypot(x - 210, y - 166);
            return d < 64 ? <circle key={`${row}-${col}`} cx={x} cy={y} r="3.2" /> : null;
          }),
        )}
      </g>
      <circle cx="210" cy="86" r="22" fill="url(#db-glow)" className="db-led-glow" />
      <circle cx="210" cy="86" r="5.5" className="db-led" />
      <circle cx="166" cy="86" r="3" className="db-mic" />
      <circle cx="254" cy="86" r="3" className="db-mic" />
      <text x="210" y="238" textAnchor="middle" className="db-label">
        NYXR
      </text>
    </svg>
  );
}

/** Home: a DeskBuddy card right under the hero (the phone companion no longer has a home-page section). */
export function DeskBuddyHome() {
  return (
    <section className="deskbuddy-home container" aria-labelledby="deskbuddy-home-title">
      <a href="/deskbuddy/" className="deskbuddy-home-card" data-reveal>
        <div className="deskbuddy-home-copy">
          <Eyebrow>NEW / NYXR 5.2 · OFFICIALLY FRONTIER</Eyebrow>
          <h2 id="deskbuddy-home-title">
            NYXR, <span className="text-cyan">on your desk.</span>
          </h2>
          <p>
            Meet DeskBuddy: a little Wi-Fi speaker with a microphone that we built around an ESP32.
            Hold F8 anywhere on your PC and talk. DeskBuddy listens, NYXR does it, and the answer comes
            back from DeskBuddy itself.
          </p>
          <ul className="deskbuddy-home-points" aria-label="DeskBuddy highlights">
            {deskbuddy.highlights.slice(0, 4).map((h) => (
              <li key={h.title}>
                <Icon name={h.icon} size={17} />
                {h.title}
              </li>
            ))}
          </ul>
          <span className="text-link">
            Meet DeskBuddy <Icon size={16} />
          </span>
        </div>
        <DeskBuddyDevice small />
      </a>
    </section>
  );
}

export default function DeskBuddy() {
  return (
    <div className="nyxr5-page deskbuddy-page">
      <section className="nyxr5-hero deskbuddy-hero container" aria-labelledby="deskbuddy-title">
        <div className="nyxr5-hero-copy" data-reveal>
          <Eyebrow>NYXR 5.2 / OFFICIALLY FRONTIER</Eyebrow>
          <span className="nyxr5-status">
            <i /> New in NYXR 5.2 · Windows
          </span>
          <h1 id="deskbuddy-title">
            Meet <span className="text-cyan">NYXR DeskBuddy.</span>
          </h1>
          <h2>NYXR, off the screen and on your desk.</h2>
          <p>
            A small Wi-Fi speaker with its own microphone, built by us on an ESP32. Hold F8 anywhere on
            your PC and talk to it. DeskBuddy listens, NYXR does the work (opens apps, answers questions,
            sets reminders, runs your commands), and the reply comes back from DeskBuddy’s own speaker.
          </p>
          <div className="button-row">
            <Button href="/download/#nyxr5-preview" icon="download">
              Download NYXR 5.2
            </Button>
            <Button href="#build" secondary>
              Build your own
            </Button>
          </div>
          <p className="nyxr5-note">
            DeskBuddy is a do-it-yourself device: the parts list, wiring and firmware are below, and NYXR
            installs the firmware for you over USB. Another PC can then pair with it over Wi-Fi, no cable needed,
            and away from home NYXR can run DeskBuddy’s Wi-Fi as a hotspot from your PC.
          </p>
        </div>
        <div className="deskbuddy-hero-device" aria-hidden="false">
          <DeskBuddyDevice />
        </div>
      </section>

      <section className="nyxr5-highlights container" aria-labelledby="deskbuddy-how-title">
        <header data-reveal>
          <Eyebrow>HOW IT WORKS</Eyebrow>
          <h2 id="deskbuddy-how-title">Hold F8. Talk. Let go.</h2>
        </header>
        <ol className="db-steps">
          {deskbuddy.steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ '--i': i }}>
              <span className="db-step-no">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="nyxr5-highlights container" aria-labelledby="deskbuddy-highlights-title">
        <header data-reveal>
          <Eyebrow>WHAT MAKES IT DIFFERENT</Eyebrow>
          <h2 id="deskbuddy-highlights-title">A gadget that just works.</h2>
        </header>
        <div className="nyxr5-grid">
          {deskbuddy.highlights.map((h, i) => (
            <article key={h.title} data-reveal style={{ '--i': i }}>
              <span className="source-feature-icon">
                <Icon name={h.icon} size={23} />
              </span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="nyxr5-highlights container" aria-labelledby="deskbuddy-measured-title">
        <header data-reveal>
          <Eyebrow>MEASURED ON THE REAL BOARD</Eyebrow>
          <h2 id="deskbuddy-measured-title">Numbers, not adjectives.</h2>
          <p>{deskbuddy.measuredNote}</p>
        </header>
        <div className="nyxr51-measured" data-reveal>
          {deskbuddy.measured.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="nyxr5-highlights container" id="build" aria-labelledby="deskbuddy-build-title">
        <header data-reveal>
          <Eyebrow>BUILD YOUR OWN</Eyebrow>
          <h2 id="deskbuddy-build-title">Five parts and a USB cable.</h2>
          <p>
            Wire it up, plug it into your PC, then open NYXR → Settings → NYXR DeskBuddy Connector, type
            your Wi-Fi and click <strong>Install on DeskBuddy</strong>. NYXR copies the firmware, checks
            it, restarts the board and waits until it is connected. Plug it in whenever you like: NYXR notices.
            If Windows doesn’t see the board, <strong>Check for hardware changes</strong> and <strong>Reset USB</strong> are
            right there.
          </p>
        </header>
        <div className="db-build" data-reveal>
          <ul className="db-parts" aria-label="Parts">
            {deskbuddy.parts.map(([part, note]) => (
              <li key={part}>
                <Icon name="check" size={16} />
                <span>
                  <strong>{part}</strong>
                  <small>{note}</small>
                </span>
              </li>
            ))}
          </ul>
          <table className="db-wiring">
            <caption>Wiring (ESP32 GPIO)</caption>
            <thead>
              <tr>
                <th scope="col">Part</th>
                <th scope="col">Pin</th>
                <th scope="col">ESP32</th>
              </tr>
            </thead>
            <tbody>
              {deskbuddy.wiring.map(([part, pin, gpio]) => (
                <tr key={part + pin}>
                  <td>{part}</td>
                  <td>{pin}</td>
                  <td>{gpio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="nyxr5-note" style={{ marginTop: 18 }}>{deskbuddy.firmwareNote}</p>
      </section>

      <section className="nyxr5-highlights container" aria-labelledby="deskbuddy-also-title">
        <header data-reveal>
          <Eyebrow>ALSO IN NYXR 5.2</Eyebrow>
          <h2 id="deskbuddy-also-title">Your AI apps, one click away.</h2>
          <p>
            Already use Claude Code, Codex or Antigravity? Settings → AI now finds them on your PC and
            connects each one with a single click, through its own sign-in. NYXR never sees your login.
          </p>
        </header>
        <div className="button-row">
          <Button href="/download/#nyxr5-preview" icon="download">
            Download NYXR 5.2
          </Button>
          <Button href="/updates/#nyxr-5-2" secondary>
            Release notes
          </Button>
        </div>
      </section>
    </div>
  );
}
