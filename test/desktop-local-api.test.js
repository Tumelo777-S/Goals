const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const { createLocalApi } = require('../electron/local-api.cjs');

test('standalone goal data persists locally and updates badge milestones', async (t) => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'rooted-local-api-'));
  t.after(() => fs.rm(directory, { recursive: true, force: true }));
  const dataFile = path.join(directory, 'rooted-data.json');
  const api = createLocalApi(dataFile);
  const goal = {
    id: 'goal-one',
    title: 'Build a prayer habit',
    status: 'Completed',
    steps: [{ text: 'Pray', done: true }, { text: 'Reflect', done: true }],
    vision: [{ id: 'vision-one', name: 'goal.png', type: 'image/png', dataUrl: 'data:image/png;base64,AQID' }]
  };

  const session = await api({ url: '/api/auth/session' });
  assert.equal(session.user.email, 'This device');
  await api({ url: '/api/goals', method: 'PUT', body: JSON.stringify({ goals: [goal] }) });

  const restartedApi = createLocalApi(dataFile);
  const stored = await restartedApi({ url: '/api/goals' });
  assert.deepEqual(stored.goals, [goal]);

  const badges = await restartedApi({ url: '/api/badges' });
  const firstBloom = badges.badges.find((badge) => badge.id === 'first-bloom');
  assert.equal(firstBloom.currentHighestTier, 3);
  assert.equal(firstBloom.milestones[0].baseline, true);
  assert.ok(firstBloom.milestones[0].unlockedAt);
});

test('standalone API rejects duplicate goal IDs without overwriting local data', async (t) => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'rooted-local-api-'));
  t.after(() => fs.rm(directory, { recursive: true, force: true }));
  const api = createLocalApi(path.join(directory, 'rooted-data.json'));

  await assert.rejects(
    api({ url: '/api/goals', method: 'PUT', body: JSON.stringify({ goals: [{ id: 'duplicate' }, { id: 'duplicate' }] }) }),
    /unique ID/
  );
  assert.deepEqual((await api({ url: '/api/goals' })).goals, []);
});
