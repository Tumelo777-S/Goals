require('dotenv').config();

const { randomUUID } = require('node:crypto');
const path = require('node:path');
const bcrypt = require('bcryptjs');
const connectPgSimple = require('connect-pg-simple');
const cors = require('cors');
const express = require('express');
const { rateLimit } = require('express-rate-limit');
const session = require('express-session');
const helmet = require('helmet');
const { Pool } = require('pg');
const { z } = require('zod');

const SESSION_COOKIE = 'rooted.sid';
const DIST_DIR = path.join(__dirname, 'dist');
const imageMediaTypes = ['image/avif', 'image/apng', 'image/bmp', 'image/gif', 'image/jpeg', 'image/png', 'image/webp'];
const mediaTypes = [...imageMediaTypes, 'video/mp4'];
const maxGoalMediaItems = 20;
const maxStagedGoalMediaItems = maxGoalMediaItems * 2;
const maxAccountMediaItems = 500;
const maxAccountMediaBytes = 512 * 1024 * 1024;
const maxImageMediaBytes = 10 * 1024 * 1024;
const maxVideoMediaBytes = 50 * 1024 * 1024;
const statuses = ['Not Started', 'In Progress', 'Completed', 'Paused'];
const frequencies = ['once', 'daily', 'weekly', 'monthly'];
const badgeDefinitions = [
  { id: 'first-bloom', name: 'First Bloom', icon: 'sprout', points: 10, description: 'Celebrate the first steps you take toward a goal.' },
  { id: 'steady-roots', name: 'Steady Roots', icon: 'leaf', points: 60, description: 'Keep showing up and tending the goals that matter.' },
  { id: 'faithful-flourish', name: 'Faithful Flourish', icon: 'flower', points: 150, description: 'Build momentum through faithful, consistent progress.' },
  { id: 'harvest-heart', name: 'Harvest Heart', icon: 'basket', points: 300, description: 'Celebrate the harvest of your completed efforts.' },
  { id: 'radiant-legacy', name: 'Radiant Legacy', icon: 'trophy', points: 600, description: 'A remarkable collection of purpose-filled progress.' }
];
const milestoneMultipliers = [1, 3, 5, 10, 25, 50, 100, 150, 250, 500, 1000];

function calculateGrowthPoints(goals) {
  const completedSteps = goals.reduce((total, goal) =>
    total + (Array.isArray(goal.steps) ? goal.steps.filter((step) => step.done).length : 0), 0);
  const completedGoals = goals.filter((goal) => goal.status === 'Completed').length;
  return completedSteps * 10 + completedGoals * 50 +
    Math.floor(completedSteps / 5) * 20 + Math.floor(completedGoals / 3) * 40;
}

function badgeMilestones(badge) {
  return milestoneMultipliers.map((multiplier, index) => ({
    tier: index + 1,
    threshold: badge.points * multiplier
  }));
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year
    && date.getUTCMonth() === month - 1
    && date.getUTCDate() === day;
}

const stepSchema = z.object({
  text: z.string().trim().min(1).max(120),
  month: z.number().int().min(0).max(11).nullable().default(null),
  done: z.boolean().default(false)
}).strict();

const visionMediaSchema = z.object({
  id: z.string().min(1).max(128),
  name: z.string().min(1).max(255),
  type: z.enum(mediaTypes)
}).strict();

const goalSchema = z.object({
  id: z.string().min(1).max(128),
  title: z.string().trim().min(1).max(100),
  timeframe: z.enum(['month', 'year']),
  quarter: z.enum(['', 'Q1', 'Q2', 'Q3', 'Q4']).default(''),
  what: z.string().max(4000).default(''),
  description: z.string().max(4000).default(''),
  date: z.string().refine(isValidDate, 'must be a valid YYYY-MM-DD date'),
  frequency: z.enum(frequencies),
  why: z.string().max(4000).default(''),
  category: z.enum(['', 'Career', 'Desires', 'Seek and Delight in the Lord']).default(''),
  where: z.string().max(120).default(''),
  scripture: z.string().max(8000).default(''),
  scriptureBook: z.string().max(60).default(''),
  scriptureChapter: z.string().max(3).default(''),
  scriptureVerse: z.string().max(30).default(''),
  scriptureText: z.string().max(8000).default(''),
  status: z.enum(statuses),
  progress: z.number().int().min(0).max(100).default(0),
  steps: z.array(stepSchema).max(200).default([]),
  reflection: z.string().max(8000).default(''),
  vision: z.array(visionMediaSchema).max(maxGoalMediaItems).default([])
}).strict();

const goalsSchema = z.object({
  goals: z.array(goalSchema).max(500)
}).strict();

const emailSchema = z.string().trim().toLowerCase().email().max(254);
const passwordSchema = z.string().min(12).max(72);
const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  importGoals: z.array(goalSchema).max(500).optional()
}).strict();
const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema
}).strict();

function validationMessage(error) {
  const issue = error.issues[0];
  return `${issue.path.join('.') || 'Request'} ${issue.message}.`;
}

async function initializeDatabase(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS rooted_users (
      id UUID PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS rooted_goals (
      user_id UUID NOT NULL REFERENCES rooted_users(id) ON DELETE CASCADE,
      goal_id TEXT NOT NULL,
      goal_data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (user_id, goal_id)
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS rooted_goal_media (
      user_id UUID NOT NULL REFERENCES rooted_users(id) ON DELETE CASCADE,
      goal_id TEXT NOT NULL,
      media_id UUID NOT NULL,
      file_name TEXT NOT NULL,
      content_type TEXT NOT NULL,
      file_size INTEGER NOT NULL,
      file_data TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (user_id, media_id)
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS rooted_badge_progress (
      user_id UUID NOT NULL REFERENCES rooted_users(id) ON DELETE CASCADE,
      badge_id TEXT NOT NULL,
      raw_action_count INTEGER NOT NULL DEFAULT 0,
      current_highest_tier INTEGER NOT NULL DEFAULT 0,
      unlocked_tiers JSONB NOT NULL DEFAULT '[]'::jsonb,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (user_id, badge_id)
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS rooted_sessions (
      sid VARCHAR NOT NULL PRIMARY KEY,
      sess TEXT NOT NULL,
      expire TIMESTAMP(6) NOT NULL
    )
  `);
  await pool.query('CREATE INDEX IF NOT EXISTS rooted_sessions_expire_idx ON rooted_sessions (expire)');
}

async function insertGoals(client, userId, goals) {
  for (const goal of goals) {
    await client.query(
      'INSERT INTO rooted_goals (user_id, goal_id, goal_data) VALUES ($1, $2, $3::jsonb)',
      [userId, goal.id, JSON.stringify(goal)]
    );
  }
}

async function syncBadgeProgress(client, userId, growthPoints) {
  const result = await client.query(
    'SELECT badge_id, raw_action_count, current_highest_tier, unlocked_tiers FROM rooted_badge_progress WHERE user_id = $1 FOR UPDATE',
    [userId]
  );
  const existing = new Map(result.rows.map((row) => [row.badge_id, row]));
  const unlockedAt = new Date().toISOString();
  const badges = [];

  for (const badge of badgeDefinitions) {
    const row = existing.get(badge.id);
    const rawActionCount = Math.max(Number(row?.raw_action_count || 0), growthPoints);
    const unlockedTiers = Array.isArray(row?.unlocked_tiers) ? row.unlocked_tiers : [];
    const unlockedSet = new Set(unlockedTiers.map((item) => Number(item.tier)));
    for (const milestone of badgeMilestones(badge)) {
      if (rawActionCount >= milestone.threshold && !unlockedSet.has(milestone.tier)) {
        unlockedTiers.push({ tier: milestone.tier, unlockedAt, baseline: !row });
        unlockedSet.add(milestone.tier);
      }
    }
    const currentHighestTier = Math.max(
      Number(row?.current_highest_tier || 0),
      ...unlockedTiers.map((item) => Number(item.tier))
    );
    await client.query(`
      INSERT INTO rooted_badge_progress
        (user_id, badge_id, raw_action_count, current_highest_tier, unlocked_tiers, updated_at)
      VALUES ($1, $2, $3, $4, $5::jsonb, NOW())
      ON CONFLICT (user_id, badge_id) DO UPDATE SET
        raw_action_count = EXCLUDED.raw_action_count,
        current_highest_tier = EXCLUDED.current_highest_tier,
        unlocked_tiers = EXCLUDED.unlocked_tiers,
        updated_at = NOW()
    `, [userId, badge.id, rawActionCount, currentHighestTier, JSON.stringify(unlockedTiers)]);
    badges.push({
      ...badge,
      rawActionCount,
      currentHighestTier,
      milestones: badgeMilestones(badge).map((milestone) => ({
        ...milestone,
        ...(unlockedTiers.find((item) => Number(item.tier) === milestone.tier) || {}),
        unlockedAt: unlockedTiers.find((item) => Number(item.tier) === milestone.tier)?.unlockedAt || null
      }))
    });
  }
  return badges;
}

function parseAllowedOrigins(value) {
  return new Set(String(value || '').split(',').map((origin) => origin.trim()).filter(Boolean));
}

function sameOrigin(allowedOrigins) {
  return (req, res, next) => {
    if (!allowedOrigins.has(req.get('origin'))) {
      return res.status(403).json({ error: 'Request origin could not be verified.' });
    }
    next();
  };
}

function asyncRoute(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function createApp(pool, options = {}) {
  const app = express();
  const isProduction = options.isProduction ?? process.env.NODE_ENV === 'production';
  const secret = options.sessionSecret || process.env.SESSION_SECRET;
  const allowedOrigins = options.allowedOrigins instanceof Set
    ? options.allowedOrigins
    : parseAllowedOrigins(options.allowedOrigins || process.env.CORS_ORIGINS);
  if (!secret && isProduction) throw new Error('SESSION_SECRET must be configured in production.');
  if (isProduction && !allowedOrigins.size) throw new Error('CORS_ORIGINS must be configured in production.');

  app.disable('x-powered-by');
  app.set('trust proxy', isProduction ? 1 : false);
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'blob:'],
        mediaSrc: ["'self'", 'data:', 'blob:'],
        fontSrc: ["'self'"],
        connectSrc: ["'self'", ...allowedOrigins],
        formAction: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"]
      }
    }
  }));
  app.use(cors({
    origin(origin, callback) {
      callback(null, Boolean(origin && allowedOrigins.has(origin)));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
  }));
  app.use(express.json({ limit: '2mb' }));

  const PgStore = connectPgSimple(session);
  const sessionStore = options.sessionStore || new PgStore({
    pool,
    tableName: 'rooted_sessions',
    createTableIfMissing: false
  });
  app.locals.sessionStore = sessionStore;
  app.use(session({
    name: SESSION_COOKIE,
    store: sessionStore,
    secret: secret || 'local-development-only-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: 14 * 24 * 60 * 60 * 1000,
      path: '/'
    }
  }));

  const registerLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_req, res) => res.status(429).json({ error: 'Too many account attempts. Try again later.' })
  });
  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_req, res) => res.status(429).json({ error: 'Too many sign-in attempts. Try again later.' })
  });
  const verifyOrigin = sameOrigin(allowedOrigins);

  function requireUser(req, res, next) {
    if (!req.session.userId || !req.session.email) {
      return res.status(401).json({ error: 'Please sign in to continue.' });
    }
    next();
  }

  function establishSession(req, user) {
    return new Promise((resolve, reject) => {
      req.session.regenerate((error) => {
        if (error) return reject(error);
        req.session.userId = user.id;
        req.session.email = user.email;
        req.session.save((saveError) => saveError ? reject(saveError) : resolve());
      });
    });
  }

  app.post('/api/goals/:goalId/media', verifyOrigin, requireUser, express.raw({ type: '*/*', limit: '50mb' }), asyncRoute(async (req, res) => {
    const contentType = String(req.get('content-type') || '').split(';', 1)[0].trim().toLowerCase();
    const fileData = req.body;
    if (!mediaTypes.includes(contentType)) {
      return res.status(415).json({ error: 'Choose a supported image or an MP4 video.' });
    }
    if (!Buffer.isBuffer(fileData) || fileData.length === 0) {
      return res.status(400).json({ error: 'The selected media file is empty.' });
    }
    const maxFileSize = contentType === 'video/mp4' ? maxVideoMediaBytes : maxImageMediaBytes;
    if (fileData.length > maxFileSize) {
      const maxSizeInMb = Math.floor(maxFileSize / (1024 * 1024));
      return res.status(413).json({ error: `Keep each ${contentType === 'video/mp4' ? 'video' : 'image'} under ${maxSizeInMb} MB.` });
    }
    const requestedName = typeof req.query.name === 'string' ? req.query.name : '';
    const fileName = path.basename(requestedName.replace(/\\/g, '/'))
      .replace(/[\u0000-\u001f\u007f]/g, '')
      .trim()
      .slice(0, 255);
    if (!fileName) return res.status(400).json({ error: 'The media file needs a valid name.' });

    const totals = await pool.query(
      'SELECT COUNT(*) AS item_count, COALESCE(SUM(file_size), 0) AS total_bytes FROM rooted_goal_media WHERE user_id = $1',
      [req.session.userId]
    );
    if (Number(totals.rows[0].item_count) >= maxAccountMediaItems ||
        Number(totals.rows[0].total_bytes) + fileData.length > maxAccountMediaBytes) {
      return res.status(413).json({ error: 'Your account has reached its media storage limit. Remove unused media before uploading more.' });
    }
    const goalMedia = await pool.query(
      'SELECT COUNT(*) AS item_count FROM rooted_goal_media WHERE user_id = $1 AND goal_id = $2',
      [req.session.userId, req.params.goalId]
    );
    if (Number(goalMedia.rows[0].item_count) >= maxStagedGoalMediaItems) {
      return res.status(413).json({ error: 'Save the goal before uploading more vision files.' });
    }

    const mediaId = randomUUID();
    await pool.query(
      'INSERT INTO rooted_goal_media (user_id, goal_id, media_id, file_name, content_type, file_size, file_data) VALUES ($1, $2, $3, $4, $5, $6, $7)',
      [req.session.userId, req.params.goalId, mediaId, fileName, contentType, fileData.length, fileData.toString('base64')]
    );
    res.status(201).json({ id: mediaId, name: fileName, type: contentType });
  }));

  app.get('/api/goals/:goalId/media/:mediaId', requireUser, asyncRoute(async (req, res) => {
    const goal = await pool.query(
      'SELECT goal_data FROM rooted_goals WHERE user_id = $1 AND goal_id = $2',
      [req.session.userId, req.params.goalId]
    );
    const mediaReference = goal.rows[0]?.goal_data.vision?.find((item) => item.id === req.params.mediaId);
    if (!mediaReference) return res.status(404).json({ error: 'That goal media was not found.' });

    const media = await pool.query(
      'SELECT content_type, file_data FROM rooted_goal_media WHERE user_id = $1 AND media_id = $2',
      [req.session.userId, req.params.mediaId]
    );
    if (!media.rows[0]) return res.status(404).json({ error: 'That goal media was not found.' });
    res.set('X-Content-Type-Options', 'nosniff')
      .set('Cross-Origin-Resource-Policy', 'cross-origin')
      .set('Cache-Control', 'private, no-store')
      .type(media.rows[0].content_type)
      .send(Buffer.from(media.rows[0].file_data, 'base64'));
  }));

  app.delete('/api/goals/:goalId/media/:mediaId', verifyOrigin, requireUser, asyncRoute(async (req, res) => {
    const goals = await pool.query(
      'SELECT goal_data FROM rooted_goals WHERE user_id = $1',
      [req.session.userId]
    );
    const referenced = goals.rows.some((row) =>
      row.goal_data.vision?.some((item) => item.id === req.params.mediaId)
    );
    if (referenced) return res.status(409).json({ error: 'Save the goal without this media before deleting its file.' });
    await pool.query(
      'DELETE FROM rooted_goal_media WHERE user_id = $1 AND media_id = $2',
      [req.session.userId, req.params.mediaId]
    );
    res.status(204).end();
  }));

  app.get('/api/health', asyncRoute(async (_req, res) => {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  }));

  app.get('/api/auth/session', (req, res) => {
    if (!req.session.userId || !req.session.email) {
      return res.status(401).json({ error: 'Not signed in.' });
    }
    res.json({ user: { email: req.session.email } });
  });

  app.post('/api/auth/register', verifyOrigin, registerLimiter, asyncRoute(async (req, res) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: validationMessage(parsed.error) });
    if (Buffer.byteLength(parsed.data.password, 'utf8') > 72) {
      return res.status(400).json({ error: 'Password must be no more than 72 bytes.' });
    }

    const goals = parsed.data.importGoals || [];
    const user = {
      id: randomUUID(),
      email: parsed.data.email,
      passwordHash: await bcrypt.hash(parsed.data.password, 12)
    };
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(
        'INSERT INTO rooted_users (id, email, password_hash) VALUES ($1, $2, $3)',
        [user.id, user.email, user.passwordHash]
      );
      await insertGoals(client, user.id, goals);
      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      if (error.code === '23505') {
        return res.status(409).json({ error: 'An account with that email already exists.' });
      }
      throw error;
    } finally {
      client.release();
    }

    await establishSession(req, user);
    res.status(201).json({ user: { email: user.email }, importedCount: goals.length });
  }));

  app.post('/api/auth/login', verifyOrigin, loginLimiter, asyncRoute(async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: validationMessage(parsed.error) });
    if (Buffer.byteLength(parsed.data.password, 'utf8') > 72) {
      return res.status(400).json({ error: 'Invalid email or password.' });
    }

    const result = await pool.query(
      'SELECT id, email, password_hash FROM rooted_users WHERE email = $1',
      [parsed.data.email]
    );
    const user = result.rows[0];
    const passwordMatches = user
      ? await bcrypt.compare(parsed.data.password, user.password_hash)
      : false;
    if (!passwordMatches) return res.status(401).json({ error: 'Invalid email or password.' });

    await establishSession(req, user);
    res.json({ user: { email: user.email } });
  }));

  app.post('/api/auth/logout', verifyOrigin, (req, res, next) => {
    req.session.destroy((error) => {
      if (error) return next(error);
      res.clearCookie(SESSION_COOKIE, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? 'none' : 'lax',
        path: '/'
      });
      res.status(204).end();
    });
  });

  app.get('/api/goals', requireUser, asyncRoute(async (req, res) => {
    const result = await pool.query(
      'SELECT goal_data FROM rooted_goals WHERE user_id = $1 ORDER BY goal_data->>\'date\', goal_id',
      [req.session.userId]
    );
    res.json({ goals: result.rows.map((row) => row.goal_data) });
  }));

  app.get('/api/badges', requireUser, asyncRoute(async (req, res) => {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const result = await client.query(
        'SELECT goal_data FROM rooted_goals WHERE user_id = $1',
        [req.session.userId]
      );
      const badges = await syncBadgeProgress(
        client,
        req.session.userId,
        calculateGrowthPoints(result.rows.map((row) => row.goal_data))
      );
      await client.query('COMMIT');
      res.json({ badges });
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }));

  app.put('/api/goals', verifyOrigin, requireUser, asyncRoute(async (req, res) => {
    const parsed = goalsSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: validationMessage(parsed.error) });
    const ids = parsed.data.goals.map((goal) => goal.id);
    if (new Set(ids).size !== ids.length) {
      return res.status(400).json({ error: 'Goal IDs must be unique.' });
    }

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('DELETE FROM rooted_goals WHERE user_id = $1', [req.session.userId]);
      await insertGoals(client, req.session.userId, parsed.data.goals);
      const referencedMediaIds = new Set(parsed.data.goals.flatMap((goal) => goal.vision.map((item) => item.id)));
      const storedMedia = await client.query(
        'SELECT media_id FROM rooted_goal_media WHERE user_id = $1',
        [req.session.userId]
      );
      for (const media of storedMedia.rows) {
        if (!referencedMediaIds.has(media.media_id)) {
          await client.query(
            'DELETE FROM rooted_goal_media WHERE user_id = $1 AND media_id = $2',
            [req.session.userId, media.media_id]
          );
        }
      }
      const badges = await syncBadgeProgress(
        client,
        req.session.userId,
        calculateGrowthPoints(parsed.data.goals)
      );
      await client.query('COMMIT');
      res.json({ saved: parsed.data.goals.length, badges });
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }));

  app.use('/api', (_req, res) => res.status(404).json({ error: 'API route not found.' }));
  app.use(express.static(DIST_DIR, { index: 'index.html', maxAge: '1h' }));
  app.use((req, res) => {
    if (req.method === 'GET' && !path.extname(req.path)) {
      return res.sendFile(path.join(DIST_DIR, 'index.html'));
    }
    res.status(404).send('Not found.');
  });
  app.use((error, _req, res, next) => {
    console.error('Request failed:', error);
    if (res.headersSent) return next(error);
    if (error.type === 'entity.too.large') {
      return res.status(413).json({ error: 'The upload is larger than the server allows.' });
    }
    res.status(500).json({ error: 'The request could not be completed. Please try again.' });
  });

  return app;
}

async function startServer() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL must be configured.');
  if (!process.env.SESSION_SECRET && process.env.NODE_ENV === 'production') {
    throw new Error('SESSION_SECRET must be configured in production.');
  }
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000
  });
  pool.on('error', (error) => console.error('Unexpected PostgreSQL pool error:', error));
  await initializeDatabase(pool);
  const app = createApp(pool);
  const server = app.listen(Number(process.env.PORT) || 3000, '0.0.0.0', () => {
    console.log('Rooted server is ready.');
  });

  const shutdown = () => {
    server.close(async () => {
      try {
        await app.locals.sessionStore.close?.();
      } finally {
        await pool.end();
        process.exit(0);
      }
    });
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Could not start Rooted:', error);
    process.exit(1);
  });
}

module.exports = { createApp, initializeDatabase, isValidDate };
