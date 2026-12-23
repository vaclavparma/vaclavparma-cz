// Structured data (JSON-LD, schema.org) about the site and its author, for search engines and AI crawlers.
// Every page links to the same person and website by their @id, so they read as one entity.

type Lang = 'cs' | 'en';

const SITE = 'https://vaclavparma.cz';
export const PERSON_ID = `${SITE}/#person`;
export const WEBSITE_ID = `${SITE}/#website`;

/** Profiles elsewhere (schema.org sameAs). */
export const PROFILES = [
  { name: 'LinkedIn', url: 'https://linkedin.com/in/vaclavparma' },
  { name: 'GitHub', url: 'https://github.com/vaclavparma' },
];

const texts = {
  cs: {
    email: 'kontakt@vaclavparma.cz',
    description: 'Student, programátor a maker z České republiky.',
    jobTitle: 'Founding Engineer',
    university: 'České vysoké učení technické v Praze, Fakulta informačních technologií',
    country: 'Česká republika',
    knowsAbout: ['Programování', 'Vývoj softwaru', 'Elektronika', 'Arduino'],
  },
  en: {
    email: 'contact@vaclavparma.cz',
    description: 'Student, programmer and maker from the Czech Republic.',
    jobTitle: 'Founding Engineer',
    university: 'Czech Technical University in Prague, Faculty of Information Technology',
    country: 'Czech Republic',
    knowsAbout: ['Programming', 'Software development', 'Electronics', 'Arduino'],
  },
} satisfies Record<Lang, unknown>;

export function person(lang: Lang) {
  const t = texts[lang];
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Václav Parma',
    givenName: 'Václav',
    familyName: 'Parma',
    url: `${SITE}/${lang}`,
    email: `mailto:${t.email}`,
    description: t.description,
    jobTitle: t.jobTitle,
    worksFor: { '@type': 'Organization', name: 'Oscillator Labs s.r.o.' },
    affiliation: { '@type': 'CollegeOrUniversity', name: t.university, url: 'https://fit.cvut.cz' },
    nationality: { '@type': 'Country', name: t.country },
    knowsAbout: t.knowsAbout,
    sameAs: PROFILES.map((p) => p.url),
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE,
    name: 'Václav Parma',
    inLanguage: ['cs', 'en'],
    author: { '@id': PERSON_ID },
  };
}

/** The landing page: a profile page about the person. */
export function profilePage(lang: Lang, url: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${url}#page`,
        url,
        name: 'Václav Parma',
        description,
        inLanguage: lang,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
      },
      person(lang),
      website(),
    ],
  };
}

/** The list of notes. */
export function blog(url: string, description: string, posts: { url: string; title: string; date: Date }[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${url}#blog`,
        url,
        name: 'Notes — Václav Parma',
        description,
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': PERSON_ID },
        blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: p.url, datePublished: p.date.toISOString() })),
      },
      person('en'),
      website(),
    ],
  };
}

/** A single note. */
export function blogPosting(url: string, title: string, description: string, date: Date, image: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: title,
        description,
        image,
        datePublished: date.toISOString(),
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE}/notes#blog` },
        author: { '@id': PERSON_ID },
        publisher: { '@id': PERSON_ID },
      },
      person('en'),
      website(),
    ],
  };
}
