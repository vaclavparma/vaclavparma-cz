// RSS feed of the notes, for feed readers.
import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getNotes } from '../notes';

export const GET: APIRoute = async ({ site }) => {
  const notes = await getNotes();
  return rss({
    title: 'Václav Parma — Notes',
    description: 'Read me yap about nothing and everything.',
    site: site!,
    items: notes.map((note) => ({
      title: note.data.title,
      pubDate: note.data.date,
      description: note.data.description,
      link: `/notes/${note.id}`,
      // The whole note, so it can be read in the feed reader.
      content: note.rendered?.html,
    })),
    customData: '<language>en</language>',
    trailingSlash: false,
  });
};
