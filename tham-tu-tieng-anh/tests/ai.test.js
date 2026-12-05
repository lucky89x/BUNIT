const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/ai.js');
const ai = TT.ai;

const reply = (status, body) => async () => ({ ok: status >= 200 && status < 300, status, json: async () => body });
const gemini = text => ({ candidates: [{ content: { parts: [{ text }] } }] });
const job = { key: 'K', model: 'gemini-2.5-flash', task: 'Hỏi Minh lúc 5 giờ ở đâu', context: 'Detective asks Minh.', sentence: 'Where was you at five?' };

test('pickModel prefers the newest stable flash model', () => {
  assert.strictEqual(ai.pickModel(['models/gemini-2.5-flash', 'models/gemini-3.0-flash', 'models/gemini-3.5-flash-preview-0514',
    'models/gemini-3.0-flash-lite', 'models/gemini-3.0-flash-preview-tts', 'models/gemini-3.0-pro', 'models/gemini-embedding-001']), 'gemini-3.0-flash');
});
test('pickModel falls back to a preview flash, then to the default', () => {
  assert.strictEqual(ai.pickModel(['models/gemini-4-flash-preview', 'models/gemini-4-pro']), 'gemini-4-flash-preview');
  assert.strictEqual(ai.pickModel([]), 'gemini-2.5-flash');
});
test('listModels keeps only models that can generate content', async () => {
  const names = await ai.listModels('K', reply(200, { models: [
    { name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] },
    { name: 'models/embedding-1', supportedGenerationMethods: ['embedContent'] }] }));
  assert.deepStrictEqual(names, ['models/gemini-2.5-flash']);
});
test('grade calls the model endpoint with the key header and only the task and sentence', async () => {
  let seen;
  const out = await ai.grade(job, async (url, opts) => { seen = { url, opts }; return reply(200, gemini('{"ok":false,"corrected":"Where were you at five?","note":"Dùng were với you."}'))(); });
  assert.ok(seen.url.endsWith('/v1beta/models/gemini-2.5-flash:generateContent'));
  assert.strictEqual(seen.opts.headers['x-goog-api-key'], 'K');
  assert.ok(seen.opts.body.includes('Where was you at five?'));
  assert.ok(!seen.url.includes('K'));
  assert.deepStrictEqual(out, { ok: false, corrected: 'Where were you at five?', note: 'Dùng were với you.' });
});
test('grade reads a reply wrapped in a code fence', async () => {
  const out = await ai.grade(job, reply(200, gemini('```json\n{"ok":true,"corrected":"","note":"Tốt lắm"}\n```')));
  assert.strictEqual(out.ok, true);
});
test('grade rejects with code key on 403', async () => {
  await assert.rejects(ai.grade(job, reply(403, { error: {} })), e => e.code === 'key');
});
test('grade rejects with code network when fetch throws', async () => {
  await assert.rejects(ai.grade(job, async () => { throw new TypeError('Failed to fetch'); }), e => e.code === 'network');
});
test('grade rejects with code bad when the reply is not the expected JSON', async () => {
  await assert.rejects(ai.grade(job, reply(200, gemini('I think it is fine.'))), e => e.code === 'bad');
  await assert.rejects(ai.grade(job, reply(200, gemini('{"ok":"yes"}'))), e => e.code === 'bad');
  await assert.rejects(ai.grade(job, reply(200, {})), e => e.code === 'bad');
});
test('grade rejects with code bad on a server error', async () => {
  await assert.rejects(ai.grade(job, reply(500, {})), e => e.code === 'bad');
});
