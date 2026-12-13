const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const session = require('express-session');
const { newDb } = require('pg-mem');
const request = require('supertest');
const { createApp, initializeDatabase } = require('../server');

let server;
let pool;
let sessionStore;
let allowedOrigins;
let origin;

before(async () => {
  const database = newDb();
  const { Pool } = database.adapters.createPg();
  pool = new Pool();
  await initializeDatabase(pool);
  allowedOrigins = new Set();
  const app = createApp(pool, {
    sessionSecret: 'test-only-session-secret',
    sessionStore: new session.MemoryStore(),
    allowedOrigins,
    isProduction: false
  });
  sessionStore = app.locals.sessionStore;
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
  allowedOrigins.add(origin);
});

after(async () => {
  if (server) {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
  if (sessionStore?.close) await sessionStore.close();
  if (pool) await pool.end();
});

test('accounts only read and update their own goals', async () => {
  const firstUser = request.agent(server);
  const secondUser = request.agent(server);
  const goal = {
    id: 'goal-one',
    title: 'Tend the garden',
    timeframe: 'month',
    quarter: '',
    what: 'Plant seeds',
    description: 'Grow vegetables in raised beds.',
    date: '2026-12-12',
    frequency: 'once',
    why: 'Practice patience',
    category: 'Desires',
    where: 'Home',
    scripture: '',
    scriptureBook: 'John',
    scriptureChapter: '3',
    scriptureVerse: '16',
    scriptureText: 'For God so loved the world.',
    status: 'Not Started',
    progress: 0,
    steps: [],
    reflection: ''
  };
  const blockedOrigin = await firstUser
    .post('/api/auth/register')
    .set('Origin', 'https://untrusted.example')
    .send({ email: 'blocked@example.com', password: 'P@sswordLong!000' });
  assert.equal(blockedOrigin.status, 403);

  const firstSignup = await firstUser
    .post('/api/auth/register')
    .set('Origin', origin)
    .send({ email: 'One@Example.com', password: 'P@sswordLong!123', importGoals: [goal] });
  assert.equal(firstSignup.status, 201);
  assert.equal(firstSignup.body.importedCount, 1);
  const duplicateSignup = await secondUser
    .post('/api/auth/register')
    .set('Origin', origin)
    .send({ email: 'one@example.com', password: 'P@sswordLong!456' });
  assert.equal(duplicateSignup.status, 409);
  const invalidSave = await firstUser
    .put('/api/goals')
    .set('Origin', origin)
    .send({ goals: [{ ...goal, date: '2026-02-31' }] });
  assert.equal(invalidSave.status, 400);

  const firstSave = await firstUser
    .put('/api/goals')
    .set('Origin', origin)
    .send({ goals: [goal] });
  assert.equal(firstSave.status, 200);

  const secondSignup = await secondUser
    .post('/api/auth/register')
    .set('Origin', origin)
    .send({ email: 'two@example.com', password: 'P@sswordLong!456' });
  assert.equal(secondSignup.status, 201);

  const secondGoals = await secondUser.get('/api/goals');
  assert.deepEqual(secondGoals.body.goals, []);
  const legacyGoal = { ...goal };
  delete legacyGoal.scriptureBook;
  delete legacyGoal.scriptureChapter;
  delete legacyGoal.scriptureVerse;
  delete legacyGoal.scriptureText;
  const legacySave = await secondUser
    .put('/api/goals')
    .set('Origin', origin)
    .send({ goals: [legacyGoal] });
  assert.equal(legacySave.status, 200);
  const legacyGoals = await secondUser.get('/api/goals');
  assert.equal(legacyGoals.body.goals[0].scriptureBook, '');
  assert.equal(legacyGoals.body.goals[0].scriptureText, '');

  const firstGoals = await firstUser.get('/api/goals');
  assert.deepEqual(firstGoals.body.goals.map((item) => item.id), ['goal-one']);
  assert.equal(firstGoals.body.goals[0].scriptureBook, 'John');
  assert.equal(firstGoals.body.goals[0].scriptureChapter, '3');
  assert.equal(firstGoals.body.goals[0].scriptureVerse, '16');
  assert.equal(firstGoals.body.goals[0].scriptureText, 'For God so loved the world.');
  assert.equal(firstGoals.body.goals[0].description, 'Grow vegetables in raised beds.');
  assert.equal(firstGoals.body.goals[0].category, 'Desires');

  const signedOut = await firstUser
    .post('/api/auth/logout')
    .set('Origin', origin)
    .send({});
  assert.equal(signedOut.status, 204);
  const denied = await firstUser.get('/api/goals');
  assert.equal(denied.status, 401);

  const firstLogin = await firstUser
    .post('/api/auth/login')
    .set('Origin', origin)
    .send({ email: 'ONE@EXAMPLE.COM', password: 'P@sswordLong!123' });
  assert.equal(firstLogin.status, 200);
  const restoredGoals = await firstUser.get('/api/goals');
  assert.deepEqual(restoredGoals.body.goals.map((item) => item.id), ['goal-one']);
  const initialBadges = await firstUser.get('/api/badges');
  assert.equal(initialBadges.status, 200);

  const completedGoal = { ...goal, status: 'Completed', progress: 100 };
  const completedSave = await firstUser
    .put('/api/goals')
    .set('Origin', origin)
    .send({ goals: [completedGoal] });
  assert.equal(completedSave.status, 200);
  const earnedBadges = await firstUser.get('/api/badges');
  const firstBloom = earnedBadges.body.badges.find((badge) => badge.id === 'first-bloom');
  assert.equal(firstBloom.rawActionCount, 50);
  assert.equal(firstBloom.currentHighestTier, 3);
  assert.ok(firstBloom.milestones.slice(0, 3).every((milestone) => milestone.unlockedAt));
  assert.ok(firstBloom.milestones.slice(0, 3).every((milestone) => !milestone.baseline));

  const revertedSave = await firstUser
    .put('/api/goals')
    .set('Origin', origin)
    .send({ goals: [goal] });
  assert.equal(revertedSave.status, 200);
  const retainedBadges = await firstUser.get('/api/badges');
  const retainedFirstBloom = retainedBadges.body.badges.find((badge) => badge.id === 'first-bloom');
  assert.equal(retainedFirstBloom.rawActionCount, 50);
  assert.equal(retainedFirstBloom.currentHighestTier, 3);
});

test('goal vision media is private, persists with its goal, and is removed when unlinked', async () => {
  const owner = request.agent(server);
  const otherUser = request.agent(server);
  const signup = await owner
    .post('/api/auth/register')
    .set('Origin', origin)
    .send({ email: 'vision-owner@example.com', password: 'P@sswordLong!789' });
  assert.equal(signup.status, 201);

  const goal = {
    id: 'vision-goal',
    title: 'Picture the next step',
    timeframe: 'month',
    quarter: '',
    date: '2026-12-20',
    frequency: 'once',
    why: '',
    where: 'Home',
    scripture: '',
    scriptureBook: '',
    scriptureChapter: '',
    scriptureVerse: '',
    scriptureText: '',
    status: 'Not Started',
    progress: 0,
    steps: [],
    reflection: ''
  };
  const file = Buffer.from([0, 1, 2, 127, 128, 255]);
  const upload = await owner
    .post(`/api/goals/${goal.id}/media`)
    .set('Origin', origin)
    .set('Content-Type', 'image/webp')
    .query({ name: 'vision.webp' })
    .send(file);
  assert.equal(upload.status, 201);
  assert.equal(upload.body.name, 'vision.webp');
  assert.equal(upload.body.type, 'image/webp');

  const notLinked = await owner.get(`/api/goals/${goal.id}/media/${upload.body.id}`);
  assert.equal(notLinked.status, 404);

  goal.vision = [{ id: upload.body.id, name: upload.body.name, type: upload.body.type }];
  const save = await owner
    .put('/api/goals')
    .set('Origin', origin)
    .send({ goals: [goal] });
  assert.equal(save.status, 200);

  const download = await owner.get(`/api/goals/${goal.id}/media/${upload.body.id}`);
  assert.equal(download.status, 200);
  assert.deepEqual(download.body, file);
  assert.equal(download.headers['x-content-type-options'], 'nosniff');
  assert.equal(download.headers['cache-control'], 'private, no-store');

  const otherSignup = await otherUser
    .post('/api/auth/register')
    .set('Origin', origin)
    .send({ email: 'vision-other@example.com', password: 'P@sswordLong!987' });
  assert.equal(otherSignup.status, 201);
  const privateMedia = await otherUser.get(`/api/goals/${goal.id}/media/${upload.body.id}`);
  assert.equal(privateMedia.status, 404);

  const unlink = await owner
    .put('/api/goals')
    .set('Origin', origin)
    .send({ goals: [{ ...goal, vision: [] }] });
  assert.equal(unlink.status, 200);
  const removed = await owner.get(`/api/goals/${goal.id}/media/${upload.body.id}`);
  assert.equal(removed.status, 404);
});
