import { contact } from '../config.js';

const url = (u) => u.replace(/^https?:\/\/(www\.)?/, '');

// One A4 page. The PDF in public/cv is made from this page.
export default function Cv({ t, root }) {
  const c = t.cv;
  return (
    <>
      <nav className="tools"><a href={`${root}/${t.lang === 'fa' ? 'fa/' : ''}`}>{c.back}</a><button type="button" data-print>{c.print}</button></nav>
      <main className="sheet">
        <header>
          <h1>{t.name}</h1>
          <p className="role">{t.role}</p>
          <ul>
            <li><a href={`mailto:${contact.email}`}><bdi>{contact.email}</bdi></a></li>
            <li><a href={`https://t.me/${contact.telegram}`}><bdi>t.me/{contact.telegram}</bdi></a></li>
            <li><a href={contact.github}><bdi>{url(contact.github)}</bdi></a></li>
            <li><a href={contact.linkedin}><bdi>{url(contact.linkedin)}</bdi></a></li>
          </ul>
        </header>
        <p className="summary">{c.summary}</p>
        <section>
          <h2>{c.experience}</h2>
          {t.experience.items.map((j) => (
            <article key={j.when}>
              <span className="side">{j.when}</span>
              <h3>{j.role}<span><bdi>{j.company}</bdi></span></h3>
              {j.text && <p>{j.text}</p>}
              {j.stack && <p className="tech"><bdi>{j.stack}{j.link && ` · ${j.link}`}</bdi></p>}
            </article>
          ))}
        </section>
        <section>
          <h2>{c.projects}</h2>
          {c.list.map(([name, kind, text, stack, link]) => (
            <article key={name}>
              <a className="side" href={`https://${link}`}><bdi>{link}</bdi></a>
              <h3>{name}<span>{kind}</span></h3>
              <p>{text}</p>
              <p className="tech"><bdi>{stack}</bdi></p>
            </article>
          ))}
        </section>
        <section>
          <h2>{c.skills}</h2>
          <dl>{t.skills.rows.map(([n, tools]) => <div key={n}><dt>{n}</dt><dd><bdi>{tools}</bdi></dd></div>)}</dl>
        </section>
        <section className="cols">
          <div><h2>{c.education}</h2><p>{t.about.facts[0][1]}</p><p>{t.about.facts[2][1]}</p></div>
          <div><h2>{c.languages}</h2><p>{t.about.facts[1][1]}</p></div>
        </section>
      </main>
    </>
  );
}
