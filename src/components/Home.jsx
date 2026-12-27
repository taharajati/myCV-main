import { contact } from '../config.js';
import { Cards, Coins, Fire, Ladder } from './Drawings.jsx';
import { Arrow, Badge, Basket, Branch, Check, Door, Down, Mail, Plane, Post, Up, Van } from './Icons.jsx';

const Out = ({ href, children, className = 'link' }) => (
  <a className={className} href={href} target="_blank" rel="noreferrer">{children}<Arrow /></a>
);

const Stack = ({ items }) => (
  <ul className="stack">{items.map((s) => <li key={s}><bdi>{s}</bdi></li>)}</ul>
);

function Nav({ t, root }) {
  const other = t.lang === 'en' ? { href: `${root}/fa/`, lang: 'fa' } : { href: `${root}/`, lang: 'en' };
  return (
    <header className="nav">
      <a className="brand" href="#top">{t.name}</a>
      <nav aria-label={t.nav.label}>
        <a className="wide" href="#work">{t.nav.work}</a>
        <a className="wide" href="#experience">{t.nav.experience}</a>
        <a className="wide" href="#services">{t.nav.services}</a>
        <a className="wide" href="#about">{t.nav.about}</a>
        <a href="#contact">{t.nav.contact}</a>
        <a href={other.href} lang={other.lang} hrefLang={other.lang}>{t.nav.other}</a>
      </nav>
    </header>
  );
}

function Hero({ t, root, cvFile }) {
  const h = t.hero;
  return (
    <section className="hero">
      <picture>
        <source media="(max-width: 760px)" srcSet={`${root}/img/hero-tall.webp`} width="960" height="1500" />
        <img src={`${root}/img/hero-wide${t.lang === 'fa' ? '-fa' : ''}.webp`} width="2400" height="1200" alt={h.photo} fetchPriority="high" />
      </picture>
      <div className="hero-copy">
        <h1>{h.title}</h1>
        <p>{h.text}</p>
      </div>
      <div className="hero-actions">
        <a className="btn" href="#contact" data-topic="project">{h.start}</a>
        <a className="btn dark" href={cvFile} download><Down />{h.cv}</a>
      </div>
      <p className="hero-stat">
        <strong>{h.stat.value}</strong>
        <span>{h.stat.label}<small>{h.stat.source}</small></span>
      </p>
    </section>
  );
}

function Work({ t, root }) {
  const w = t.work;
  const icons = [Basket, Check, Post, Van, Door];
  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="band title">{w.title}</h2>

      <article className="scene sky">
        <div className="band split">
          <div className="copy">
            <h3>{w.wrapped.name}</h3>
            <p>{w.wrapped.text}</p>
            <Stack items={w.wrapped.stack} />
            <Out href="https://t.me/wrapped_farsi_bot">{w.open}</Out>
          </div>
          <Cards label={w.wrapped.art} />
        </div>
      </article>

      <article className="scene night">
        <div className="band split flip phones-split">
          <div className="copy">
            <h3>{w.rozaneh.name}</h3>
            <p>{w.rozaneh.text}</p>
            <Stack items={w.rozaneh.stack} />
            <Out href="https://t.me/Rozanehgamesbot">{w.open}</Out>
          </div>
          <div className="phones">
            {['names', 'style', 'spy'].map((n, i) => (
              <img key={n} src={`${root}/img/rozaneh-${n}.webp`} width={n === 'style' ? 540 : 360} height={n === 'style' ? 1070 : 713} alt={w.rozaneh.shots[[1, 2, 0][i]]} loading="lazy" />
            ))}
          </div>
        </div>
      </article>

      <article className="scene paper">
        <div className="band">
          <div className="copy wide-copy">
            <h3>{w.foroshgram.name}</h3>
            <div>
              <p>{w.foroshgram.text}</p>
              <Stack items={w.foroshgram.stack} />
              <Out href="https://t.me/Foroshgrambot">{w.open}</Out>
            </div>
          </div>
          <ol className="track">
            {w.foroshgram.steps.map((s, i) => {
              const Icon = icons[i];
              return <li key={s} className={i === 3 ? 'now' : undefined}><span><Icon /></span>{s}</li>;
            })}
          </ol>
          <p className="caption">{w.foroshgram.caption}</p>
        </div>
      </article>

      <article className="scene olive">
        <div className="band split">
          <div className="copy">
            <h3>{w.nokteyar.name}</h3>
            <p>{w.nokteyar.text}</p>
            <Stack items={w.nokteyar.stack} />
            <Out href="https://github.com/taharajati/konkour">{w.code}</Out>
          </div>
          <Ladder t={w.nokteyar} rtl={t.dir === 'rtl'} />
        </div>
      </article>

      <div className="pair">
        <article className="half sand">
          <Coins label={w.salary.art} />
          <div className="copy">
            <h3>{w.salary.name}</h3>
            <p>{w.salary.text}</p>
            <Stack items={w.salary.stack} />
            <Out href="https://github.com/taharajati/hoghoogh-sanj">{w.code}</Out>
          </div>
        </article>
        <article className="half ink">
          <Fire label={w.campfire.art} />
          <div className="copy">
            <h3>{w.campfire.name}</h3>
            <p>{w.campfire.text}</p>
            <Stack items={w.campfire.stack} />
            <Out href="https://github.com/taharajati/Campfire">{w.code}</Out>
          </div>
        </article>
      </div>
    </section>
  );
}

function Experience({ t }) {
  return (
    <section id="experience" className="band jobs" aria-labelledby="experience-title">
      <h2 id="experience-title">{t.experience.title}</h2>
      <ol>
        {t.experience.items.map((j) => (
          <li key={j.when}>
            <p className="when">{j.when}</p>
            <div>
              <h3>{j.role}</h3>
              <p className="company"><bdi>{j.company}</bdi></p>
            </div>
            <div>
              {j.text && <p>{j.text}</p>}
              {j.stack && <small><bdi>{j.stack}</bdi></small>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Archive({ t, root }) {
  const a = t.archive;
  return (
    <section className="band archive" aria-labelledby="archive-title">
      <h2 id="archive-title">{a.title}</h2>
      <ul>
        {a.items.map((p) => (
          <li key={p.name}>
            <div className="thumb" aria-hidden="true">
              {p.img ? <img src={`${root}/img/${p.img}.webp`} width="480" height="280" alt="" loading="lazy" /> : <bdi>{p.stack.split(',')[0]}</bdi>}
            </div>
            <div>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <small><bdi>{p.stack}</bdi></small>
            </div>
            {p.url ? <a className="link" href={p.url} target="_blank" rel="noreferrer" aria-label={`${a.code}: ${p.name}`}>{a.code}<Arrow /></a> : <span className="muted">{a.private}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Services({ t, cvFile }) {
  const s = t.services;
  return (
    <section id="services" className="scene sky" aria-labelledby="services-title">
      <div className="band">
        <h2 id="services-title">{s.title}</h2>
        <div className="doors">
          {['project', 'hire'].map((k) => (
            <div key={k}>
              <h3>{s[k].title}</h3>
              <p>{s[k].text}</p>
              <ul>{s[k].list.map((x) => <li key={x}>{x}</li>)}</ul>
              {k === 'project'
                ? <a className="btn dark" href="#contact" data-topic="project">{s[k].action}</a>
                : <a className="btn line" href={cvFile} download><Down />{s[k].action}</a>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills({ t }) {
  return (
    <section className="band skills" aria-labelledby="skills-title">
      <h2 id="skills-title">{t.skills.title}</h2>
      <dl>
        {t.skills.rows.map(([name, tools, where]) => (
          <div key={name}><dt>{name}</dt><dd><bdi>{tools}</bdi></dd><dd className="where">{where}</dd></div>
        ))}
      </dl>
    </section>
  );
}

function About({ t, root }) {
  const a = t.about;
  return (
    <section id="about" className="band about" aria-labelledby="about-title">
      <img src={`${root}/img/taha.webp`} width="560" height="600" alt={a.photo} loading="lazy" />
      <div>
        <h2 id="about-title">{a.title}</h2>
        {a.text.map((p) => <p key={p}>{p}</p>)}
        <dl>
          {a.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

function Contact({ t }) {
  const c = t.contact;
  const links = [
    [Mail, c.links.email, `mailto:${contact.email}`, contact.email],
    [Plane, c.links.telegram, `https://t.me/${contact.telegram}`, `@${contact.telegram}`],
    [Badge, c.links.linkedin, contact.linkedin, 'taha-rajati'],
    [Branch, c.links.github, contact.github, 'taharajati'],
  ];
  return (
    <section id="contact" className="scene ink" aria-labelledby="contact-title">
      <div className="band contact">
        <div>
          <h2 id="contact-title">{c.title}</h2>
          <p>{c.text}</p>
          <ul className="reach">
            {links.map(([Icon, label, href, text]) => (
              <li key={label}><a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><Icon /><span>{label}</span><bdi>{text}</bdi></a></li>
            ))}
          </ul>
        </div>
        <form id="contact-form" noValidate data-lang={t.lang} data-hints={JSON.stringify(c.hint)} data-topics={JSON.stringify(c.topics)}
          data-text={JSON.stringify({ send: c.send, sending: c.sending, sent: c.sent, failed: c.failed, missing: c.missing, email: contact.email })}>
          <fieldset>
            <legend>{c.topic}</legend>
            {Object.entries(c.topics).map(([k, v]) => (
              <label key={k}><input type="radio" name="topic" value={k} defaultChecked={k === 'project'} /><span>{v}</span></label>
            ))}
          </fieldset>
          <label htmlFor="f-name">{c.name}<input id="f-name" name="user_name" autoComplete="name" required /></label>
          <label htmlFor="f-email">{c.email}<input id="f-email" name="user_email" type="email" autoComplete="email" dir="ltr" required /></label>
          <label htmlFor="f-message">{c.message}<textarea id="f-message" name="message" rows="5" placeholder={c.hint.project} required /></label>
          <button className="btn" type="submit">{c.send}</button>
          <p className="status" role="status" />
        </form>
      </div>
    </section>
  );
}

export default function Home({ t, root }) {
  const cvFile = `${root}/cv/taha-rajati-cv-${t.lang}.pdf`;
  return (
    <>
      <a className="skip" href="#work">{t.nav.skip}</a>
      <div id="top" className="stage">
        <Nav t={t} root={root} />
        <main>
          <Hero t={t} root={root} cvFile={cvFile} />
          <Work t={t} root={root} />
          <Experience t={t} />
          <Archive t={t} root={root} />
          <Services t={t} cvFile={cvFile} />
          <Skills t={t} />
          <About t={t} root={root} />
          <Contact t={t} />
        </main>
        <footer className="ink"><div className="band"><span>© 2026 {t.footer.rights}</span><a href="#top">{t.footer.top}<Up /></a></div></footer>
      </div>
    </>
  );
}
