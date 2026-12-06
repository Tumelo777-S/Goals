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
    date: '2026-12-12',
    frequency: 'once',
    why: 'Practice patience',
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
