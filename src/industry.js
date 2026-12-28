// The industry of the example in the story (founder, 2026-12-28). It is named after the # of the link he sends
// (/#branza=oprogramowanie), so it stays in the visitor's browser and never reaches the server, and it is not stored anywhere.
// Only a name from `story.industry.options` counts; anything else means the general version.

/* The slug from the address; '' when the link names the general version or an unknown one, null when it names none. */
export function industryFromHash(hash, options) {
  const named = /^#branza=([^&]*)/i.exec(hash || '');
  if (!named) return null;
  const slug = named[1].toLowerCase();
  return options.some(option => option.slug === slug) ? slug : '';
}

export const industryHash = slug => (slug ? `#branza=${slug}` : '');

/* The story with the captions of one industry in place of the general ones. Drawings, order and all other texts are shared. */
export function storyFor(story, slug) {
  const option = story.industry.options.find(item => item.slug === slug);
  if (!option?.answers) return story;
  const { meeting, ending } = story;
  return {
    ...story,
    meeting: { ...meeting, talk: { ...meeting.talk, answers: option.answers, tasks: option.tasks } },
    ending: {
      ...ending,
      action: { ...ending.action, label: option.opinionLink },
      sheet: { ...ending.sheet, title: option.opinionTitle },
      rows: ending.rows.map((row, i) => ({ ...row, text: option.verdict[i] })),
    },
  };
}
