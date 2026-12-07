const fs = require('node:fs/promises');
const path = require('node:path');

const badgeDefinitions = [
  { id: 'first-bloom', name: 'First Bloom', icon: 'sprout', points: 10, description: 'Celebrate the first steps you take toward a goal.' },
  { id: 'steady-roots', name: 'Steady Roots', icon: 'leaf', points: 60, description: 'Keep showing up and tending the goals that matter.' },
  { id: 'faithful-flourish', name: 'Faithful Flourish', icon: 'flower', points: 150, description: 'Build momentum through faithful, consistent progress.' },
  { id: 'harvest-heart', name: 'Harvest Heart', icon: 'basket', points: 300, description: 'Celebrate the harvest of purpose-filled progress.' },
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

function buildBadges(goals, storedBadges) {
  const points = calculateGrowthPoints(goals);
  const unlockedAt = new Date().toISOString();
  return badgeDefinitions.map((definition) => {
    const previous = storedBadges.find((badge) => badge.id === definition.id);
    const rawActionCount = Math.max(Number(previous?.rawActionCount || 0), points);
    const unlockedTiers = (previous?.milestones || [])
      .filter((milestone) => milestone.unlockedAt)
      .map(({ tier, unlockedAt: date, baseline }) => ({ tier, unlockedAt: date, baseline }));
    const unlocked = new Set(unlockedTiers.map((milestone) => Number(milestone.tier)));
    const milestones = milestoneMultipliers.map((multiplier, index) => {
      const tier = index + 1;
      const threshold = definition.points * multiplier;
      if (rawActionCount >= threshold && !unlocked.has(tier)) {
        unlockedTiers.push({ tier, unlockedAt, baseline: !previous });
        unlocked.add(tier);
      }
      const progress = unlockedTiers.find((milestone) => Number(milestone.tier) === tier);
      return {
        tier,
        threshold,
        unlockedAt: progress?.unlockedAt || null,
        ...(progress?.baseline ? { baseline: true } : {})
      };
    });
    return {
      ...definition,
      rawActionCount,
      currentHighestTier: Math.max(Number(previous?.currentHighestTier || 0), ...unlockedTiers.map((item) => Number(item.tier))),
      milestones
    };
  });
}

function createLocalApi(dataFile) {
  let writeQueue = Promise.resolve();

  async function readData() {
    try {
      const raw = await fs.readFile(dataFile, 'utf8');
      const data = JSON.parse(raw);
      if (!data || !Array.isArray(data.goals) || !Array.isArray(data.badges)) {
        throw new Error('Local Rooted data has an invalid format.');
      }
      return data;
    } catch (error) {
      if (error.code === 'ENOENT') return { version: 1, goals: [], badges: [] };
      throw error;
    }
  }

  function updateData(update) {
    const operation = writeQueue.then(async () => {
      const data = await readData();
      const result = await update(data);
      await fs.mkdir(path.dirname(dataFile), { recursive: true });
      const temporaryFile = `${dataFile}.${process.pid}.tmp`;
      await fs.writeFile(temporaryFile, JSON.stringify(data), 'utf8');
      await fs.rename(temporaryFile, dataFile);
      return result;
    });
    writeQueue = operation.catch(() => undefined);
    return operation;
  }

  return async function localApiRequest(request) {
    const url = new URL(request.url, 'http://rooted.local');
    const method = String(request.method || 'GET').toUpperCase();

    if (method === 'GET' && url.pathname === '/api/auth/session') {
      return { user: { email: 'This device' } };
    }
    if (method === 'POST' && url.pathname === '/api/auth/logout') {
      return {};
    }
    if (method === 'GET' && url.pathname === '/api/goals') {
      await writeQueue;
      const data = await readData();
      return { goals: data.goals };
    }
    if (method === 'GET' && url.pathname === '/api/badges') {
      return updateData((data) => {
        data.badges = buildBadges(data.goals, data.badges);
        return { badges: data.badges };
      });
    }
    if (method === 'PUT' && url.pathname === '/api/goals') {
      let payload;
      try {
        payload = typeof request.body === 'string' ? JSON.parse(request.body) : request.body;
      } catch {
        throw new Error('The local goal update was not valid JSON.');
      }
      if (!payload || !Array.isArray(payload.goals) || payload.goals.length > 500) {
        throw new Error('The local goal update must contain a list of 500 goals or fewer.');
      }
      const ids = payload.goals.map((goal) => goal?.id);
      if (ids.some((id) => typeof id !== 'string' || !id) || new Set(ids).size !== ids.length) {
        throw new Error('Each local goal must have a unique ID.');
      }
      return updateData((data) => {
        data.goals = payload.goals;
        data.badges = buildBadges(data.goals, data.badges);
        return { saved: data.goals.length, badges: data.badges };
      });
    }

    const error = new Error('This API action is not available in the standalone app.');
    error.status = 404;
    throw error;
  };
}

module.exports = { createLocalApi };
