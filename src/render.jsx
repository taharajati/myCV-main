import { renderToStaticMarkup } from 'react-dom/server';
import Cv from './components/Cv.jsx';
import Home from './components/Home.jsx';
import { SITE_URL, contact } from './config.js';
import en from './content/en.js';
import fa from './content/fa.js';

const routes = {
  '/': { t: en, page: 'home', root: '.' },
  '/fa/': { t: fa, page: 'home', root: '..' },
  '/cv/': { t: en, page: 'cv', root: '..' },
  '/fa/cv/': { t: fa, page: 'cv', root: '../..' },
};

function Head({ t, page, root, path }) {
  const title = page === 'cv' ? t.cv.title : t.meta.title;
  const suffix = page === 'cv' ? 'cv/' : '';
  const image = `${SITE_URL}/img/share-${t.lang}.png`;
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: en.name,
    alternateName: fa.name,
    jobTitle: t.role,
    description: t.meta.description,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/img/taha.webp`,
    knowsLanguage: ['fa', 'en'],
    sameAs: [contact.github, contact.linkedin, `https://t.me/${contact.telegram}`],
  };
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={t.meta.description} />
      <meta name="author" content={t.name} />
      <meta name="theme-color" content="#575d37" />
      <link rel="canonical" href={SITE_URL + path} />
      <link rel="alternate" hrefLang="en" href={`${SITE_URL}/${suffix}`} />
      <link rel="alternate" hrefLang="fa" href={`${SITE_URL}/fa/${suffix}`} />
      <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/${suffix}`} />
      <link rel="icon" href={`${root}/favicon.svg`} type="image/svg+xml" />
      <link rel="apple-touch-icon" href={`${root}/apple-touch-icon.png`} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={t.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={t.meta.description} />
      <meta property="og:url" content={SITE_URL + path} />
      <meta property="og:locale" content={t.lang === 'fa' ? 'fa_IR' : 'en_US'} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={t.hero.title} />
      <meta name="twitter:card" content="summary_large_image" />
      {page === 'home' && (
        <>
          <link rel="preload" as="image" type="image/webp" href={`${root}/img/hero-wide${t.lang === 'fa' ? '-fa' : ''}.webp`} media="(min-width: 761px)" />
          <link rel="preload" as="image" type="image/webp" href={`${root}/img/hero-tall.webp`} media="(max-width: 760px)" />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        </>
      )}
    </>
  );
}

export function render(path) {
  const { t, page, root } = routes[path] ?? routes['/'];
  const Page = page === 'cv' ? Cv : Home;
  return {
    lang: t.lang,
    dir: t.dir,
    head: renderToStaticMarkup(<Head t={t} page={page} root={root} path={path} />),
    app: renderToStaticMarkup(<Page t={t} root={root} />),
  };
}
