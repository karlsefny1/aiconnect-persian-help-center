import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchFaq, getServices, getProjects, getProfile } from './data.mjs';

test('search_faq finds Persian TTS entry from English query', () => {
  const hits = searchFaq('Persian TTS homograph');
  assert.ok(hits.length > 0);
  assert.equal(hits[0].id, 'persian-tts');
});

test('search_faq finds entry from Persian query', () => {
  const hits = searchFaq('خدمات');
  assert.ok(hits.some((h) => h.id === 'services'));
});

test('search_faq empty query returns entries', () => {
  assert.ok(searchFaq('').length > 0);
});

test('search_faq nonsense query returns nothing', () => {
  assert.equal(searchFaq('zzzzqqqq').length, 0);
});

test('services/projects/profile are truthful and complete', () => {
  assert.ok(getServices().length >= 4);
  assert.equal(getProjects().length, 3);
  assert.equal(getProfile().github, 'https://github.com/karlsefny1');
  assert.match(getProfile().freelanceSince, /March 2026/);
});
