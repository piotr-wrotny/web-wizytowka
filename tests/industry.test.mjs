import assert from 'node:assert/strict';
import test from 'node:test';
import { site } from '../src/content/site.js';
import { industryFromHash, industryHash, storyFor } from '../src/industry.js';

const { story } = site, { options } = story.industry;

test('the link names an industry, in any letter case', () => {
  assert.equal(industryFromHash('#branza=oprogramowanie', options), 'oprogramowanie');
  assert.equal(industryFromHash('#Branza=Oprogramowanie&x=1', options), 'oprogramowanie');
});

test('an unknown value is the general version, and other anchors are left alone', () => {
  assert.equal(industryFromHash('#branza=cokolwiek', options), '');
  assert.equal(industryFromHash('#branza=', options), '');
  assert.equal(industryFromHash('', options), null);
  assert.equal(industryFromHash('#tresc', options), null);
});

test('the general version is the story as written', () => {
  assert.equal(storyFor(story, ''), story);
  assert.equal(storyFor(story, 'cokolwiek'), story);
});

test('every industry fills every caption, within the limits of the film', () => {
  for (const option of options.filter(item => item.slug)) {
    assert.equal(industryFromHash(industryHash(option.slug), options), option.slug);
    const { meeting, ending } = storyFor(story, option.slug);
    assert.equal(meeting.talk.ask, story.meeting.talk.ask);
    assert.equal(meeting.talk.answers.length, 3);
    assert.equal(meeting.talk.tasks.length, 3);
    assert.ok(meeting.talk.answers.every(text => text.length <= 30));
    assert.ok(meeting.talk.tasks.every(text => text.length <= 25));
    assert.deepEqual(ending.rows.map(row => row.label), story.ending.rows.map(row => row.label));
    assert.ok(ending.rows.every((row, i) => row.text && row.text.length <= (i ? 65 : 90)));
    assert.equal(ending.sheet.label, 'Przykład fikcyjny');
    assert.notEqual(ending.sheet.title, story.ending.sheet.title);
    assert.notEqual(ending.action.label, story.ending.action.label);
  }
});
