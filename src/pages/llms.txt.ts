import type { APIRoute } from 'astro';
import { getNotes } from '../notes';
import { PROFILES } from '../structured-data';

// /llms.txt (https://llmstxt.org): a short Markdown overview of the site for language models.
export const GET: APIRoute = async ({ site }) => {
  const url = (p: string) => new URL(p, site).href;
  const notes = await getNotes();

  const lines = [
    '# Václav Parma',
    '',
    '> Personal website of Václav Parma, a student, programmer and maker from the Czech Republic. He studies at the Faculty of Information Technology of the Czech Technical University in Prague and works as a Founding Engineer at Oscillator Labs s.r.o.',
    '',
    'The site is in Czech and English; the notes are in English only.',
    '',
    '## About',
    '',
    `- [About me (English)](${url('/en')}): who I am, what I do and how to get in touch`,
    `- [O mně (Czech)](${url('/cs')}): the same in Czech`,
    `- [CV (English, PDF)](${url('/en/Parma_CV_EN.pdf')})`,
    `- [CV (Czech, PDF)](${url('/cs/Parma_CV_CS.pdf')})`,
    '',
    '## Notes',
    '',
    `- [All notes](${url('/notes')}): notes about my projects, thoughts and other stuff`,
    ...notes.map((n) => `- [${n.data.title}](${url(`/notes/${n.id}`)})${n.data.description ? `: ${n.data.description}` : ''}`),
    '',
    '## Contact',
    '',
    '- E-mail: contact@vaclavparma.cz',
    ...PROFILES.map((p) => `- ${p.name}: ${p.url}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
