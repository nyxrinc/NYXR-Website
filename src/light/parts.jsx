import { useEffect, useRef, useState } from 'react';
import { startCore } from './coreCanvas';
import Icon from '../components/Icon';

/** The one light behind every page. */
export function LivingCore({ path }) {
  const ref = useRef(null), core = useRef(null);
  useEffect(() => { core.current = startCore(ref.current); return () => core.current.stop(); }, []);
  useEffect(() => { const t = setTimeout(() => core.current?.scan(), 30); return () => clearTimeout(t); }, [path]);
  return (<><div className="daylight" aria-hidden="true" /><canvas ref={ref} className="living-core" aria-hidden="true" /></>);
}

export function Go({ href, children, quiet = false, icon = 'arrow', ...rest }) {
  const Tag = href ? 'a' : 'button';
  return <Tag href={href} className={quiet ? 'go go-quiet' : 'go'} {...rest}><span>{children}</span><Icon name={icon} size={18} /></Tag>;
}

/** Words that arrive one after another. */
export function Words({ as: Tag = 'h2', children, ...rest }) {
  let n = 0;
  return (
    <Tag data-in="words" {...rest}>
      {String(children).split('\n').map((line, i) => (
        <span className="line" key={i}>{line.split(' ').map((w, j) => <span key={j}><span className="w" style={{ '--n': n++ }}>{w}</span>{' '}</span>)}</span>
      ))}
    </Tag>
  );
}

/** One picture of the real app; it stands up while you scroll to it and runs off the right edge. */
export function Picture({ src, alt, w = 1600, h = 1000, eager = false, className = '' }) {
  return (<div className={`picture ${className}`} data-go><img src={src} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} decoding="async" /></div>);
}

/** Types real requests, one after another. */
export function Typed({ lines, className = '' }) {
  const [text, setText] = useState(lines[0]), ref = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0, n = lines[0].length, back = true, t, seen = false; const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }); io.observe(ref.current);
    const step = () => {
      if (!seen || document.documentElement.dataset.motion === 'off') { t = setTimeout(step, 500); return; }
      if (back) { n -= 2; if (n <= 0) { n = 0; back = false; i = (i + 1) % lines.length; } } else n += 1;
      setText(lines[i].slice(0, n)); if (!back && n >= lines[i].length) { back = true; t = setTimeout(step, 2300); } else t = setTimeout(step, back ? 18 : 48);
    };
    t = setTimeout(step, 2300); return () => { clearTimeout(t); io.disconnect(); };
  }, [lines]);
  return <p className={`typed ${className}`} ref={ref}><span className="sr-only">{lines[0]}</span><span aria-hidden="true">“{text}<i />”</span></p>;
}

export function Keycap({ children, big = false, ...rest }) {
  return big ? <button type="button" className="key key-big" {...rest}><span>{children}</span></button> : <kbd className="key">{children}</kbd>;
}
