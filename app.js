const STORAGE_KEY = 'rooted-goals-v1';
const THEME_KEY = 'rooted-theme-v1';
const PERSONALIZATION_KEY = 'rooted-personalization-v1';
const themes = {
  light: { label: 'Light', color: '#f7f7f7' },
  dark: { label: 'Dark', color: '#121212' },
  paper: { label: 'Paper', color: '#fbf7f0' },
  sage: { label: 'Sage', color: '#f2f5f0' },
  ocean: { label: 'Ocean', color: '#f1f6f8' },
  rose: { label: 'Rose', color: '#fbf3f4' },
  lavender: { label: 'Lavender', color: '#f5f2fa' },
  violet: { label: 'Violet', color: '#f4f1fb' },
  plum: { label: 'Plum', color: '#f8f2f7' },
  beige: { label: 'Beige', color: '#f7f2e9' },
  sand: { label: 'Sand', color: '#f4ecdf' },
  mint: { label: 'Mint', color: '#f0f7f3' },
  sky: { label: 'Sky', color: '#f0f6fb' }
};
const defaultPersonalization = { scriptureSize: 'medium', compactCards: false, reduceMotion: false };
const iconPaths = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"></path>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M16 3v4M8 3v4M3 11h18"></path>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"></path>',
  award: '<circle cx="12" cy="8" r="6"></circle><path d="m8.2 13.2-1.1 8.3 4.9-3 4.9 3-1.1-8.3"></path>',
  settings: '<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"></path><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.7-1.4-2.4L7.1 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 2z"></path>',
  printer: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="7"></rect><path d="M18 12h.01"></path>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path>',
  'chevron-left': '<path d="m15 18-6-6 6-6"></path>',
  'chevron-right': '<path d="m9 18 6-6-6-6"></path>',
  close: '<path d="m18 6-12 12M6 6l12 12"></path>',
  clock: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
  more: '<circle cx="5" cy="12" r="1"></circle><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle>',
  'arrow-right': '<path d="M5 12h14m-6-6 6 6-6 6"></path>',
  plus: '<path d="M12 5v14M5 12h14"></path>',
  sprout: '<path d="M12 21v-8m0 2c-5 0-8-3-8-8 5 0 8 3 8 8Zm0-4c0-5 3-8 8-8 0 5-3 8-8 8Z"></path>',
  leaf: '<path d="M20 4C11 4 5 8 5 15a5 5 0 0 0 5 5c7 0 11-7 10-16Z"></path><path d="M4 21c3-5 7-8 12-11"></path>',
  flower: '<path d="M12 14v7m0-7c-5 0-6-4-3-6-1-4 5-5 6-1 4-1 6 4 2 7m-5 0c-4 0-6-4-3-6m3 6c4 0 6-3 5-6M8 21h8"></path><circle cx="12" cy="11" r="2"></circle>',
  basket: '<path d="M3 10h18l-2 11H5L3 10Zm5 0 4-7 4 7m-6 3v5m4-5v5"></path>',
  trophy: '<path d="M8 21h8m-4-4v4m-5-18h10v5a5 5 0 0 1-10 0V3Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4"></path>',
  pencil: '<path d="m15 5 4 4M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"></path>',
  check: '<path d="m5 12 4 4L19 6"></path>'
};
function iconSvg(name) {
  return `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name]}</svg>`;
}
const growthBadges = [
  { id: 'first-bloom', name: 'First Bloom', icon: 'sprout', points: 10, description: 'Celebrate the first steps you take toward a goal.' },
  { id: 'steady-roots', name: 'Steady Roots', icon: 'leaf', points: 60, description: 'Keep showing up and tending the goals that matter.' },
  { id: 'faithful-flourish', name: 'Faithful Flourish', icon: 'flower', points: 150, description: 'Build momentum through faithful, consistent progress.' },
  { id: 'harvest-heart', name: 'Harvest Heart', icon: 'basket', points: 300, description: 'Celebrate the harvest of your completed efforts.' },
  { id: 'radiant-legacy', name: 'Radiant Legacy', icon: 'trophy', points: 600, description: 'A remarkable collection of purpose-filled progress.' }
];
const milestoneMultipliers = [1, 3, 5, 10, 25, 50, 100, 150, 250, 500, 1000];
const configuredApiOrigin = window.ROOTED_API_BASE
  || (window.location.hostname === 'rooted-goal-blueprint.onrender.com'
    ? 'https://rooted-goal-blueprint-api.onrender.com'
    : '');
const API_BASE_URL = String(configuredApiOrigin).replace(/\/$/, '');
const isDesktopApp = window.rootedDesktop?.enabled === true;
const validTimeframes = ['month', 'year'];
const validStatuses = ['Not Started', 'In Progress', 'Completed', 'Paused'];
const validFrequencies = ['once', 'daily', 'weekly', 'monthly'];
const visionMediaTypeByExtension = {
  avif: 'image/avif',
  apng: 'image/apng',
  bmp: 'image/bmp',
  gif: 'image/gif',
  jpeg: 'image/jpeg',
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  mp4: 'video/mp4'
};
const maxVisionItems = 20;
let authMode = 'login';
let goalSaveQueue = Promise.resolve();
const state = {
  goals: [],
  badges: [],
  view: 'dashboard',
  goalDetailId: '',
  goalDetailPage: 'overview',
  focus: 'month',
  calendarMode: 'month',
  calendarDate: startOfMonth(new Date()),
  selectedDate: dateKey(new Date()),
  scriptureOffset: Math.floor(Math.random() * 100),
  personalization: { ...defaultPersonalization },
  goalVisionDraft: []
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const goalDialog = $('#goal-dialog');
const reflectionDialog = $('#reflection-dialog');
const badgeDialog = $('#badge-dialog');
const toast = $('#toast');
let toastTimer;

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function dateFromKey(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3600);
}

function readLegacyGoals() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];
  const parsed = JSON.parse(saved);
  if (!Array.isArray(parsed)) throw new Error('Saved goals are not a list.');
  return parsed;
}

async function apiRequest(url, options = {}) {
  if (isDesktopApp) return window.rootedDesktop.request(url, options);
  const headers = { Accept: 'application/json', ...options.headers };
  if (options.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
  const response = await fetch(`${API_BASE_URL}${url}`, { credentials: 'include', ...options, headers });
  let result = {};
  try {
    result = await response.json();
  } catch {
    result = {};
  }
  if (!response.ok) {
    const error = new Error(result.error || `Request failed (${response.status}).`);
    error.status = response.status;
    throw error;
  }
  return result;
}

function visionFileType(file) {
  const allowedTypes = new Set(Object.values(visionMediaTypeByExtension));
  if (allowedTypes.has(file.type.toLowerCase())) return file.type.toLowerCase();
  const extension = file.name.split('.').pop()?.toLowerCase();
  return visionMediaTypeByExtension[extension] || '';
}

function readVisionFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(reader.result));
    reader.addEventListener('error', () => reject(new Error(`Could not read ${file.name}.`)));
    reader.readAsDataURL(file);
  });
}

async function uploadVisionMedia(goalId, file) {
  const type = visionFileType(file);
  if (!type) throw new Error(`${file.name} is not a supported image or MP4 video.`);
  if (isDesktopApp) {
    if (file.size > 10 * 1024 * 1024) throw new Error('Offline media files must be 10 MB or smaller.');
    return { id: createId(), name: file.name.slice(0, 255), type, dataUrl: await readVisionFile(file) };
  }
  const url = `/api/goals/${encodeURIComponent(goalId)}/media?name=${encodeURIComponent(file.name)}`;
  const media = await apiRequest(url, {
    method: 'POST',
    headers: { 'Content-Type': type },
    body: file
  });
  return media;
}

async function removeUnlinkedVisionMedia(goalId, media) {
  if (isDesktopApp || !media.length) return;
  for (const item of media) {
    try {
      await apiRequest(`/api/goals/${encodeURIComponent(goalId)}/media/${encodeURIComponent(item.id)}`, { method: 'DELETE' });
    } catch (error) {
      console.error(`Could not clean up uploaded media ${item.id}:`, error);
      showToast(`Could not remove the unused media file ${item.name}.`);
    }
  }
}

function persistGoals() {
  const snapshot = JSON.stringify(state.goals);
  const operation = goalSaveQueue.then(() => apiRequest('/api/goals', {
    method: 'PUT',
    body: JSON.stringify({ goals: JSON.parse(snapshot) })
  })).then((result) => {
    if (Array.isArray(result.badges)) state.badges = result.badges;
    return result;
  });
  goalSaveQueue = operation.catch(() => undefined);
  return operation.then(() => true, (error) => {
    console.error('Could not save goals:', error);
    if (error.status === 401) {
      state.goals = [];
      render();
      showAuthScreen('Your session expired. Sign in again; the last change was not saved.');
    } else {
      showToast(isDesktopApp ? 'Could not save your goals on this PC.' : 'Could not save your goals. Check your connection and try again.');
    }
    return false;
  });
}

function clearLegacyGoals() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Could not clear migrated browser data:', error);
  }
}

function goalProgress(goal) {
  if (goal.steps && goal.steps.length) {
    return Math.round((goal.steps.filter((step) => step.done).length / goal.steps.length) * 100);
  }
  return Math.max(0, Math.min(100, Number(goal.progress) || 0));
}

function statusClass(status) {
  return String(status || 'Not Started').toLowerCase().replaceAll(' ', '-');
}

function sortedGoals(goals) {
  return [...goals].sort((a, b) => (a.date || '9999-12-31').localeCompare(b.date || '9999-12-31'));
}

function timeframeGoals(timeframe) {
  return state.goals.filter((goal) => goal.timeframe === timeframe);
}

function isGoalOnDate(goal, key) {
  if (!goal.date || key < goal.date) return false;
  if (goal.frequency === 'once') return key === goal.date;
  const start = dateFromKey(goal.date);
  const current = dateFromKey(key);
  if (goal.frequency === 'daily') return true;
  if (goal.frequency === 'weekly') return start.getDay() === current.getDay();
  if (goal.frequency === 'monthly') {
    const lastDay = new Date(current.getFullYear(), current.getMonth() + 1, 0).getDate();
    return current.getDate() === Math.min(start.getDate(), lastDay);
  }
  return false;
}

function goalsOnDate(key) {
  return sortedGoals(state.goals.filter((goal) => isGoalOnDate(goal, key)));
}

function scriptureReference(goal) {
  const book = String(goal.scriptureBook || '').trim();
  const chapter = String(goal.scriptureChapter || '').trim();
  const verse = String(goal.scriptureVerse || '').trim();
  return `${book}${chapter ? ` ${chapter}` : ''}${verse ? `:${verse}` : ''}`.trim();
}

function scriptureWords(goal) {
  return String(goal.scriptureText || goal.scripture || '').trim();
}

function dailyScriptures() {
  return state.goals.filter((goal) => scriptureReference(goal) || scriptureWords(goal));
}

function renderDailyScripture(slideDirection = 0) {
  const scriptures = dailyScriptures();
  if (!scriptures.length) {
    $('#daily-scripture').textContent = 'Add a scripture to a goal.';
    $('#daily-reference').textContent = '';
    return;
  }
  state.scriptureOffset = ((state.scriptureOffset % scriptures.length) + scriptures.length) % scriptures.length;
  const item = scriptures[state.scriptureOffset % scriptures.length];
  $('#daily-scripture').textContent = scriptureWords(item);
  $('#daily-reference').textContent = scriptureReference(item);
  if (slideDirection && scriptures.length > 1 && !state.personalization.reduceMotion &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const startX = slideDirection > 0 ? 24 : -24;
    $('.banner-copy').animate(
      [{ transform: `translateX(${startX}px)`, opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }],
      { duration: 450, easing: 'ease-out' }
    );
  }
}

function advanceDailyScripture(direction = 1) {
  const scriptureCount = dailyScriptures().length;
  if (scriptureCount < 2) return;
  state.scriptureOffset = ((state.scriptureOffset % scriptureCount) + scriptureCount) % scriptureCount;
  const step = direction < 0 ? -1 : 1;
  state.scriptureOffset = (state.scriptureOffset + step + scriptureCount) % scriptureCount;
  renderDailyScripture(step);
  return true;
}

function renderStats() {
  const goals = timeframeGoals(state.focus);
  const average = goals.length
    ? Math.round(goals.reduce((total, goal) => total + goalProgress(goal), 0) / goals.length)
    : 0;
  const today = dateKey(new Date());
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  const deadlineCount = goals.filter((goal) =>
    goal.date && goal.date >= today && goal.date <= dateKey(nextWeek) && goal.status !== 'Completed'
  ).length;
  const stats = [
    { label: 'GOALS IN VIEW', value: goals.length, detail: state.focus === 'month' ? 'This month' : 'This year' },
    { label: 'AVERAGE PROGRESS', value: `${average}%`, detail: `Across ${goals.length} ${goals.length === 1 ? 'goal' : 'goals'}` },
    { label: 'UP NEXT', value: deadlineCount, detail: 'Due in the next 7 days' }
  ];
  $('#stats-grid').innerHTML = stats.map((stat) => `
    <article class="stat-card"><div class="stat-label">${stat.label}</div>
      <strong>${stat.value}</strong><small>${stat.detail}</small>
    </article>`).join('');
}

function growthProgress() {
  const completedSteps = state.goals.reduce((total, goal) =>
    total + (Array.isArray(goal.steps) ? goal.steps.filter((step) => step.done).length : 0), 0);
  const completedGoals = state.goals.filter((goal) => goal.status === 'Completed').length;
  const points = completedSteps * 10 + completedGoals * 50 +
    Math.floor(completedSteps / 5) * 20 + Math.floor(completedGoals / 3) * 40;
  return { completedSteps, completedGoals, points, badges: state.badges };
}

function renderAchievements() {
  const progress = growthProgress();
  const milestones = progress.badges.flatMap((badge) => badge.milestones.map((milestone) => ({
    ...milestone,
    badge
  }))).sort((a, b) => a.threshold - b.threshold);
  const nextMilestone = milestones.find((milestone) => !milestone.unlockedAt);
  const previousThreshold = nextMilestone
    ? milestones.filter((milestone) => milestone.unlockedAt).slice(-1)[0]?.threshold || 0
    : progress.points;
  const badgeActionCount = Math.max(progress.points, ...progress.badges.map((badge) => badge.rawActionCount));
  const percentage = nextMilestone
    ? Math.max(0, Math.min(100, Math.round(((badgeActionCount - previousThreshold) / (nextMilestone.threshold - previousThreshold)) * 100)))
    : 100;

  $('#growth-points').textContent = badgeActionCount.toLocaleString();
  $('#achievement-summary').textContent = `${progress.completedSteps} action milestones and ${progress.completedGoals} completed ${progress.completedGoals === 1 ? 'goal' : 'goals'} celebrated.`;
  $('#next-badge-label').textContent = nextMilestone ? `Next milestone: ${nextMilestone.badge.name} — Tier ${nextMilestone.tier}` : 'Every badge milestone earned!';
  $('#next-badge-points').textContent = nextMilestone ? `${Math.max(0, nextMilestone.threshold - badgeActionCount)} points to go` : 'Collection complete';
  $('#badge-progress').setAttribute('aria-valuenow', String(percentage));
  $('#badge-progress-fill').style.width = `${percentage}%`;
  $('#badge-grid').innerHTML = growthBadges.map((definition) => {
    const badge = progress.badges.find((item) => item.id === definition.id) || {
      ...definition,
      rawActionCount: 0,
      currentHighestTier: 0,
      milestones: milestoneMultipliers.map((multiplier, index) => ({
        tier: index + 1,
        threshold: definition.points * multiplier,
        unlockedAt: null
      }))
    };
    const earned = badge.currentHighestTier > 0;
    return `<button type="button" class="badge-item ${earned ? 'is-earned' : 'is-locked'}" data-badge-id="${badge.id}" aria-label="${escapeHTML(badge.name)}: ${earned ? `Tier ${badge.currentHighestTier} earned` : `${badge.points} points required`}">
      <span class="badge-mark">${iconSvg(definition.icon)}</span>
      <strong>${escapeHTML(badge.name)}</strong>
      <span class="badge-tier-pill">${earned ? `Tier ${badge.currentHighestTier}` : 'Locked'}</span>
    </button>`;
  }).join('');
}

function sendAppNotification(title, body) {
  if (window.rootedDesktop?.notify) {
    window.rootedDesktop.notify(title, body).catch((error) => console.error('Desktop notification failed:', error));
    return;
  }
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    new Notification(title, { body, icon: '/favicon.ico' });
  } catch (error) {
    console.error('Browser notification failed:', error);
  }
}

function scheduleGoalReminders() {
  const today = dateKey(new Date());
  const dueSoon = state.goals.filter((goal) => {
    if (!goal.date || goal.status === 'Completed') return false;
    const target = dateFromKey(goal.date);
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const days = Math.round((target.getTime() - start.getTime()) / 86400000);
    return days >= 0 && days <= 7;
  });
  dueSoon.forEach((goal) => {
    const key = `rooted-reminder:${goal.id}:${goal.date}:${today}`;
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, 'sent');
    sendAppNotification('Goal reminder', `${goal.title} is due by ${goal.date}.`);
  });
}

function initializeNotifications() {
  if (!window.rootedDesktop?.notify && 'Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().catch(() => undefined);
  }
  scheduleGoalReminders();
  window.setInterval(scheduleGoalReminders, 30 * 60 * 1000);
}

function celebrateMilestone(previousProgress, message) {
  const currentProgress = growthProgress();
  const newlyEarned = currentProgress.badges.flatMap((badge) => {
    const previous = previousProgress.badges.find((item) => item.id === badge.id);
    return badge.milestones.filter((milestone) =>
      milestone.unlockedAt && !previous?.milestones.some((previousMilestone) => previousMilestone.tier === milestone.tier && previousMilestone.unlockedAt)
    ).map((milestone) => `${badge.name} Tier ${milestone.tier}`);
  });
  const earnedBadges = newlyEarned.length
    ? ` Badge milestone unlocked: ${newlyEarned.join(', ')}!`
    : '';
  newlyEarned.forEach((badgeName) => sendAppNotification('Badge earned', badgeName));
  showToast(`${message} +${currentProgress.points - previousProgress.points} growth points.${earnedBadges}`);
}

function openBadgeDetails(id) {
  const definition = growthBadges.find((badge) => badge.id === id);
  const badge = state.badges.find((item) => item.id === id);
  if (!definition || !badge) return;
  const nextMilestone = badge.milestones.find((milestone) => !milestone.unlockedAt);
  const remaining = nextMilestone ? Math.max(0, nextMilestone.threshold - badge.rawActionCount) : 0;
  $('#badge-dialog-title').textContent = definition.name;
  const previousMilestone = nextMilestone
    ? badge.milestones.find((milestone) => milestone.tier === nextMilestone.tier - 1)
    : null;
  const progressStart = previousMilestone ? previousMilestone.threshold : 0;
  const milestoneProgress = nextMilestone
    ? Math.max(0, Math.min(100, Math.round(((badge.rawActionCount - progressStart) / (nextMilestone.threshold - progressStart)) * 100)))
    : 100;
  $('#badge-dialog-content').innerHTML = `
    <div class="badge-detail-hero ${badge.currentHighestTier ? 'is-earned' : 'is-locked'}"><span>${iconSvg(definition.icon)}</span><strong>${badge.currentHighestTier ? `Tier ${badge.currentHighestTier}` : 'Not earned yet'}</strong></div>
    <p class="badge-detail-description">${escapeHTML(definition.description)}</p>
    <section class="badge-detail-progress" aria-label="Progress to next milestone">
      <div class="badge-progress-label"><span>${nextMilestone ? `Tier ${nextMilestone.tier} milestone` : 'All milestones complete'}</span><strong>${nextMilestone ? `${remaining} points to go` : 'Complete'}</strong></div>
      ${nextMilestone ? `<div class="progress-track"><span style="width:${milestoneProgress}%"></span></div>` : ''}
    </section>
    <section class="badge-history"><h3>Milestone history</h3>${badge.milestones.some((milestone) => milestone.unlockedAt)
      ? `<ol>${badge.milestones.filter((milestone) => milestone.unlockedAt).map((milestone) => `<li><span>Tier ${milestone.tier}</span>${milestone.baseline ? '<span>Earned before tracking</span>' : `<time datetime="${escapeHTML(milestone.unlockedAt)}">${escapeHTML(new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(milestone.unlockedAt)))}</time>`}</li>`).join('')}</ol>`
      : '<p>No milestones unlocked yet. Keep taking small steps.</p>'}</section>`;
  badgeDialog.showModal();
}

function goalCategory(goal) {
  const category = String(goal?.category || '').trim();
  if (category) return category;
  const legacyWhere = String(goal?.where || '').trim();
  return ['Career', 'Desires', 'Seek and Delight in the Lord'].includes(legacyWhere)
    ? legacyWhere
    : '';
}

function renderGoalCard(goal) {
  const progress = goalProgress(goal);
  if (state.view === 'goals') {
    const reference = scriptureReference(goal);
    return `<article class="goal-card goal-card-summary" data-goal-card-id="${escapeHTML(goal.id)}">
      <button class="goal-summary-open" data-action="open-goal" data-id="${escapeHTML(goal.id)}" aria-label="View ${escapeHTML(goal.title)}">
        <strong class="goal-summary-title">${escapeHTML(goal.title)}</strong>
        <span class="goal-summary-progress"><span>Progress</span><strong>${progress}%</strong></span>
        <span class="progress-track" role="progressbar" aria-label="Goal progress" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"><span style="width:${progress}%"></span></span>
        <span class="goal-summary-scripture"><span>Scripture</span><strong>${escapeHTML(reference || 'No scripture added')}</strong></span>
      </button>
    </article>`;
  }
  const steps = Array.isArray(goal.steps) ? goal.steps : [];
  const groupedSteps = new Map();
  steps.forEach((step, index) => {
    const key = Number.isInteger(step.month) && step.month >= 0 && step.month <= 11 ? step.month : 'unscheduled';
    if (!groupedSteps.has(key)) groupedSteps.set(key, []);
    groupedSteps.get(key).push({ ...step, index });
  });
  const sortedGroups = [...groupedSteps.entries()].sort(([a], [b]) => {
    if (a === 'unscheduled') return 1;
    if (b === 'unscheduled') return -1;
    return a - b;
  });
  const stepMarkup = steps.length ? `
    <div class="card-steps">
      ${sortedGroups.map(([month, monthSteps]) => `
        <div class="step-month-group"><div class="steps-heading"><span>${month === 'unscheduled' ? 'Other steps' : new Intl.DateTimeFormat(undefined, { month: 'long' }).format(new Date(2020, month, 1))}</span><small>${monthSteps.filter((step) => step.done).length}/${monthSteps.length}</small></div>
          ${monthSteps.map((step) => `
            <label class="step-item ${step.done ? 'is-done' : ''}">
              <input class="step-check" type="checkbox" data-id="${escapeHTML(goal.id)}" data-step="${step.index}" ${step.done ? 'checked' : ''}>
              <span>${escapeHTML(step.text)}</span>
            </label>`).join('')}
        </div>`).join('')}
    </div>` : '';
  const reference = scriptureReference(goal);
  const words = scriptureWords(goal);
  const scripture = reference || words ? `<div class="goal-scripture"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.75h10a1 1 0 0 1 1 1V21l-6-4-6 4V5.75a1 1 0 0 1 1-1Z"></path></svg><div class="goal-scripture-copy">${reference ? `<strong>${escapeHTML(reference)}</strong>` : ''}${words ? `<span>${escapeHTML(words)}</span>` : ''}</div></div>` : '';
  return `<article class="goal-card" data-goal-card-id="${escapeHTML(goal.id)}">
    <div class="goal-card-top"><div class="goal-card-tags">${goal.where ? `<span class="where-tag">${escapeHTML(goal.where)}</span>` : ''}<span class="goal-tag ${goal.timeframe === 'year' ? 'tag-year' : 'tag-month'}">${goal.timeframe === 'year' ? 'YEARLY' : 'THIS MONTH'}${goal.quarter ? ` · ${escapeHTML(goal.quarter)}` : ''}</span></div><div class="goal-card-tools"><span class="goal-date">${goal.date ? `${iconSvg('clock')}${escapeHTML(new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(dateFromKey(goal.date)))}` : 'No date'}</span><span class="progress-ring" style="--progress:${progress * 3.6}deg" role="img" aria-label="${progress}% complete"><span>${progress}</span></span><button class="more-button" data-action="menu" data-id="${escapeHTML(goal.id)}" aria-label="Goal actions">${iconSvg('more')}</button></div></div>
    <button class="goal-title-button" data-action="open-goal" data-id="${escapeHTML(goal.id)}"><h3>${escapeHTML(goal.title)}</h3></button>
    ${goal.why ? `<p class="goal-why">${escapeHTML(goal.why)}</p>` : ''}
    <div class="progress-track" role="progressbar" aria-label="Goal progress" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"><span style="width:${progress}%"></span></div>
    ${steps.length ? stepMarkup : ''}
    ${scripture}
    <div class="goal-card-footer"><span class="status-pill status-${statusClass(goal.status)}">${escapeHTML(goal.status || 'Not Started')}</span><div class="card-actions">
      <button data-action="steps" data-id="${escapeHTML(goal.id)}" title="Add action step">${iconSvg('plus')} Step</button>
      <button data-action="reflect" data-id="${escapeHTML(goal.id)}" title="Add reflection">${iconSvg('pencil')} Reflect</button>
      ${goal.status !== 'Completed' ? `<button data-action="complete" data-id="${escapeHTML(goal.id)}" title="Mark complete">${iconSvg('check')} Complete</button>` : ''}
    </div></div>
    <form class="subtask-form hidden" data-goal-id="${escapeHTML(goal.id)}"><input maxlength="120" aria-label="New action step" placeholder="One small next step..."><select aria-label="Month for action step">${Array.from({ length: 12 }, (_, month) => `<option value="${month}" ${month === (goal.date ? dateFromKey(goal.date).getMonth() : new Date().getMonth()) ? 'selected' : ''}>${new Intl.DateTimeFormat(undefined, { month: 'short' }).format(new Date(2020, month, 1))}</option>`).join('')}</select><button type="submit" aria-label="Save action step">Add</button></form>
    <div class="goal-menu hidden" data-menu="${escapeHTML(goal.id)}"><button data-action="edit" data-id="${escapeHTML(goal.id)}">Edit goal</button><button data-action="duplicate" data-id="${escapeHTML(goal.id)}">Duplicate</button><button data-action="delete" data-id="${escapeHTML(goal.id)}">Delete</button></div>
  </article>`;
}

function renderGoalDetail() {
  const page = $('#goal-detail-page');
  const goal = findGoal(state.goalDetailId);
  if (!goal) {
    if (goalIdFromLocation()) {
      state.goalDetailId = '';
      state.goalDetailPage = 'overview';
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
    page.classList.add('hidden');
    $('#app-layout').hidden = false;
    document.body.classList.remove('goal-detail-open');
    return;
  }

  const progress = goalProgress(goal);
  const reference = scriptureReference(goal);
  const words = scriptureWords(goal);
  const steps = Array.isArray(goal.steps) ? goal.steps : [];
  const vision = Array.isArray(goal.vision) ? goal.vision : [];
  const visionMarkup = vision.length
    ? `<div class="vision-media-grid">${vision.map((media) => {
      const source = media.dataUrl || `${API_BASE_URL}/api/goals/${encodeURIComponent(goal.id)}/media/${encodeURIComponent(media.id)}`;
      const preview = media.type === 'video/mp4'
        ? `<video src="${escapeHTML(source)}" controls preload="metadata" crossorigin="use-credentials" aria-label="${escapeHTML(media.name)}"></video>`
        : `<img src="${escapeHTML(source)}" alt="${escapeHTML(media.name)}" loading="lazy" crossorigin="use-credentials">`;
      return `<figure class="vision-media-item">${preview}<figcaption>${escapeHTML(media.name)}</figcaption></figure>`;
    }).join('')}</div>`
    : '<p class="goal-detail-empty">Add an image or MP4 video to picture this goal.</p>';
  const whyPoints = String(goal.why || '').split(/\r?\n/).map((point) =>
    point.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim()
  ).filter(Boolean);
  const overviewMarkup = `
    <h1 class="goal-detail-title" id="goal-detail-title">${escapeHTML(goal.title)}</h1>
    <div class="goal-detail-columns">
      <section class="goal-detail-item goal-detail-when" aria-labelledby="goal-when-heading">
        <h2 class="goal-detail-card-heading" id="goal-when-heading">When</h2>
        <div class="goal-detail-card goal-when-card">
          <div class="goal-detail-progress">
            <div class="goal-detail-progress-label"><span>Progress</span><strong>${progress}%</strong></div>
            <div class="progress-track" role="progressbar" aria-label="Goal progress" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"><span style="width:${progress}%"></span></div>
          </div>
          <div class="goal-date-details" aria-label="Date to be accomplished">${iconSvg('clock')}<span><small>DATE TO BE ACCOMPLISHED</small>${goal.date ? `<time datetime="${escapeHTML(goal.date)}">${escapeHTML(new Intl.DateTimeFormat(undefined, { dateStyle: 'full' }).format(dateFromKey(goal.date)))}</time>` : '<strong>No target date set</strong>'}</span></div>
          <span class="status-pill status-${statusClass(goal.status)}">${escapeHTML(goal.status || 'Not Started')}</span>
        </div>
      </section>
      <section class="goal-detail-item" aria-labelledby="goal-why-heading">
        <h2 class="goal-detail-card-heading" id="goal-why-heading">Why?</h2>
        <div class="goal-detail-card">${whyPoints.length ? `<ul class="goal-detail-why-list">${whyPoints.map((point) => `<li>${escapeHTML(point)}</li>`).join('')}</ul>` : '<p class="goal-detail-empty">Add a reason for this goal.</p>'}</div>
      </section>
      ${goal.description ? `<section class="goal-detail-item" aria-labelledby="goal-description-heading">
        <h2 class="goal-detail-card-heading" id="goal-description-heading">Description</h2>
        <div class="goal-detail-card"><p class="goal-detail-description">${escapeHTML(goal.description)}</p></div>
      </section>` : ''}
      ${goalCategory(goal) ? `<section class="goal-detail-item" aria-labelledby="goal-category-heading">
        <h2 class="goal-detail-card-heading" id="goal-category-heading">Category</h2>
        <div class="goal-detail-card"><p class="goal-detail-category">${escapeHTML(goalCategory(goal))}</p></div>
      </section>` : ''}
      <section class="goal-detail-item" aria-labelledby="goal-where-heading">
        <h2 class="goal-detail-card-heading" id="goal-where-heading">Where?</h2>
        <div class="goal-detail-card"><p class="goal-detail-where">${escapeHTML(goal.where || 'Not specified')}</p></div>
      </section>
      <section class="goal-detail-item goal-detail-vision" aria-labelledby="goal-vision-heading">
        <h2 class="goal-detail-card-heading" id="goal-vision-heading">Vision</h2>
        <div class="goal-detail-card">${visionMarkup}</div>
      </section>
      <section class="goal-detail-item" aria-labelledby="goal-scripture-heading">
        <h2 class="goal-detail-card-heading" id="goal-scripture-heading">Scripture</h2>
        <div class="goal-detail-card goal-detail-scripture">${reference ? `<h3>${escapeHTML(reference)}</h3>` : ''}${words ? `<p>${escapeHTML(words)}</p>` : '<p class="goal-detail-empty">No scripture added.</p>'}</div>
      </section>
    </div>`;
  const stepsReflectionMarkup = `
    <h1 class="goal-detail-title" id="goal-detail-title">Steps and Reflection</h1>
    <p class="goal-detail-subtitle">${escapeHTML(goal.title)}</p>
    <div class="goal-detail-columns goal-steps-reflection-grid">
      <section class="goal-detail-item goal-detail-steps" aria-labelledby="goal-steps-heading">
        <h2 class="goal-detail-card-heading" id="goal-steps-heading">Steps</h2>
        <div class="goal-detail-card">
          <div class="goal-detail-section-heading"><span>${steps.filter((step) => step.done).length} of ${steps.length} complete</span></div>
          ${steps.length ? `<div class="goal-detail-step-list">${steps.map((step, index) => `<label class="goal-detail-step ${step.done ? 'is-done' : ''}"><input class="step-check" type="checkbox" data-id="${escapeHTML(goal.id)}" data-step="${index}" ${step.done ? 'checked' : ''}><span>${escapeHTML(step.text)}</span></label>`).join('')}</div>` : '<p class="goal-detail-empty">Add a first step to make this goal easier to begin.</p>'}
          <form class="subtask-form goal-detail-add-step" data-goal-id="${escapeHTML(goal.id)}"><input maxlength="120" aria-label="New action step" placeholder="One small next step..." required><select aria-label="Month for action step">${Array.from({ length: 12 }, (_, month) => `<option value="${month}" ${month === (goal.date ? dateFromKey(goal.date).getMonth() : new Date().getMonth()) ? 'selected' : ''}>${new Intl.DateTimeFormat(undefined, { month: 'long' }).format(new Date(2020, month, 1))}</option>`).join('')}</select><button class="button button-outline" type="submit">${iconSvg('plus')} Add step</button></form>
        </div>
      </section>
      <section class="goal-detail-item goal-detail-reflection" aria-labelledby="goal-reflection-heading">
        <div class="goal-detail-card-heading-row"><h2 class="goal-detail-card-heading" id="goal-reflection-heading">Reflection &amp; prayer</h2><button class="button button-outline" data-action="reflect" data-id="${escapeHTML(goal.id)}">${goal.reflection ? 'Edit reflection' : 'Add reflection'}</button></div>
        <div class="goal-detail-card">${goal.reflection ? `<p class="goal-detail-reflection-text">${escapeHTML(goal.reflection)}</p>` : '<p class="goal-detail-empty">Capture what you’re learning along the way.</p>'}</div>
      </section>
    </div>`;
  page.innerHTML = `
    <div class="goal-detail-header">
      ${state.goalDetailPage === 'steps'
        ? `<a class="button button-quiet" href="${escapeHTML(goalLocation(goal.id))}">${iconSvg('chevron-left')} Goal overview</a>`
        : `<button class="button button-quiet" data-action="back-to-goals">${iconSvg('chevron-left')} Back</button>`}
      <div class="goal-detail-actions">
        ${state.goalDetailPage === 'overview' ? `<a class="button button-outline goal-steps-nav-button" href="${escapeHTML(goalLocation(goal.id, 'steps'))}">Steps and Reflection ${iconSvg('arrow-right')}</a>` : ''}
        <button class="button button-outline" data-action="edit" data-id="${escapeHTML(goal.id)}">Edit goal</button>
        ${goal.status !== 'Completed' ? `<button class="button button-primary" data-action="complete" data-id="${escapeHTML(goal.id)}">${iconSvg('check')} Complete</button>` : ''}
        <button class="icon-button" data-action="menu" data-id="${escapeHTML(goal.id)}" aria-label="More goal actions">${iconSvg('more')}</button>
        <div class="goal-menu hidden" data-menu="${escapeHTML(goal.id)}"><button data-action="duplicate" data-id="${escapeHTML(goal.id)}">Duplicate</button><button data-action="delete" data-id="${escapeHTML(goal.id)}">Delete</button></div>
      </div>
    </div>
    <div class="goal-detail-content">${state.goalDetailPage === 'steps' ? stepsReflectionMarkup : overviewMarkup}
    </div>`;
  page.classList.remove('hidden');
  $('#app-layout').hidden = true;
  document.body.classList.add('goal-detail-open');
}

function renderDashboard() {
  const goals = sortedGoals(timeframeGoals(state.focus));
  const titleDate = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(new Date());
  $('#month-tab-label').textContent = titleDate;
  $('#focus-eyebrow').textContent = state.focus === 'month' ? 'YOUR MONTHLY FOCUS' : 'YOUR YEARLY BLUEPRINT';
  $('#focus-title').textContent = state.focus === 'month' ? 'Goals to grow into' : 'The bigger picture';
  $$('.focus-tab').forEach((tab) => {
    const selected = tab.dataset.focus === state.focus;
    tab.classList.toggle('is-selected', selected);
    tab.setAttribute('aria-selected', String(selected));
  });
  $$('.mobile-nav-button').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.view === 'dashboard'
      ? state.view === 'dashboard' && button.dataset.focus === state.focus
      : state.view === button.dataset.view);
  });
  $$('.quick-nav-button').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.view === state.view);
  });
  renderStats();
  $('#goal-count').textContent = state.goals.length;
  $('#dashboard-goals').innerHTML = goals.slice(0, 4).map(renderGoalCard).join('');
  $('#empty-invite').classList.toggle('hidden', state.goals.length !== 0);
  if (state.goals.length && !goals.length) {
    $('#dashboard-goals').innerHTML = '<div class="empty-state"><h3>No goals in this view just yet.</h3><p>Create a goal for this timeframe.</p></div>';
  }
}

function renderFilters() {
  const select = $('#filter-where');
  const current = select.value;
  const locations = [...new Set(state.goals.map((goal) => String(goal.where || '').trim()).filter(Boolean))].sort();
  select.innerHTML = '<option value="all">All locations</option>' + locations.map((location) =>
    `<option value="${escapeHTML(location)}">${escapeHTML(location)}</option>`
  ).join('');
  select.value = locations.includes(current) ? current : 'all';
}

function renderAllGoals() {
  renderFilters();
  const query = $('#goal-search').value.trim().toLowerCase();
  const timeframe = $('#filter-timeframe').value;
  const status = $('#filter-status').value;
  const category = $('#filter-category').value;
  const where = $('#filter-where').value;
  const goals = sortedGoals(state.goals.filter((goal) => {
    const searchText = [goal.title, goal.why, goalCategory(goal), goal.where, goal.scriptureBook, goal.scriptureChapter, goal.scriptureVerse, scriptureWords(goal)].join(' ').toLowerCase();
    return (!query || searchText.includes(query)) &&
      (timeframe === 'all' || goal.timeframe === timeframe) &&
      (status === 'all' || goal.status === status) &&
      (category === 'all' || goalCategory(goal) === category) &&
      (where === 'all' || goal.where === where);
  }));
  $('#list-summary').textContent = `${goals.length} ${goals.length === 1 ? 'goal' : 'goals'}${query || timeframe !== 'all' || status !== 'all' || category !== 'all' || where !== 'all' ? ' match your filters' : ' in your blueprint'}`;
  if (!goals.length) {
    $('#all-goals').innerHTML = `<div class="empty-state"><span>${iconSvg('search')}</span><h3>Nothing found in this space.</h3><p>Try another search or filter.</p></div>`;
    return;
  }

  const groups = new Map();
  goals.forEach((goal) => {
    const categoryName = goalCategory(goal) || 'Uncategorized';
    if (!groups.has(categoryName)) groups.set(categoryName, []);
    groups.get(categoryName).push(goal);
  });
  const categoryOrder = ['Career', 'Desires', 'Seek and Delight in the Lord'];
  const sortedGroups = [...groups.entries()].sort(([first], [second]) => {
    const firstIndex = categoryOrder.indexOf(first);
    const secondIndex = categoryOrder.indexOf(second);
    if (firstIndex !== -1 || secondIndex !== -1) {
      if (firstIndex === -1) return 1;
      if (secondIndex === -1) return -1;
      return firstIndex - secondIndex;
    }
    return first.localeCompare(second);
  });
  $('#all-goals').innerHTML = sortedGroups.map(([area, categoryGoals], index) => `
    <section class="goal-category-group" aria-labelledby="goal-category-heading-${index}">
      <div class="goal-category-heading">
        <h2 id="goal-category-heading-${index}">${escapeHTML(area)}</h2>
        <span class="goal-category-count">${categoryGoals.length} ${categoryGoals.length === 1 ? 'goal' : 'goals'}</span>
      </div>
      <div class="goal-grid">${categoryGoals.map(renderGoalCard).join('')}</div>
    </section>`).join('');
}

function renderMonthCalendar() {
  const year = state.calendarDate.getFullYear();
  const month = state.calendarDate.getMonth();
  $('#calendar-title').textContent = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(state.calendarDate);
  const firstDay = new Date(year, month, 1);
  const offset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < offset; i++) cells.push('<div class="calendar-cell calendar-blank" aria-hidden="true"></div>');
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const key = dateKey(date);
    const appointments = goalsOnDate(key);
    const classes = ['calendar-cell', 'calendar-day'];
    if (key === dateKey(new Date())) classes.push('is-today');
    if (key === state.selectedDate) classes.push('is-selected');
    cells.push(`<div class="${classes.join(' ')}">
      <button class="day-select" data-date="${key}" aria-label="${escapeHTML(new Intl.DateTimeFormat(undefined, { month: 'long', day: 'numeric', year: 'numeric' }).format(date))}"><span class="day-number">${day}</span></button>${appointments.length ? `<span class="day-events">${appointments.slice(0, 2).map((goal) => `<button class="day-event" data-action="open-goal" data-id="${escapeHTML(goal.id)}">${escapeHTML(goal.title)}</button>`).join('')}${appointments.length > 2 ? `<span class="event-overflow">+${appointments.length - 2} more</span>` : ''}</span>` : ''}
      ${appointments.length ? `<span class="day-dots" aria-label="${appointments.length} goal${appointments.length === 1 ? '' : 's'}"><i></i>${appointments.length > 1 ? '<i></i>' : ''}${appointments.length > 2 ? '<i></i>' : ''}</span>` : ''}
    </div>`);
  }
  while (cells.length % 7 !== 0) cells.push('<div class="calendar-cell calendar-blank" aria-hidden="true"></div>');
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => `<div class="weekday">${day}</div>`).join('');
  $('#calendar-content').innerHTML = `<div class="month-calendar"><div class="calendar-grid calendar-weekdays">${weekdays}</div><div class="calendar-grid">${cells.join('')}</div></div>`;
}

function renderYearCalendar() {
  const year = state.calendarDate.getFullYear();
  $('#calendar-title').textContent = String(year);
  const months = Array.from({ length: 12 }, (_, month) => {
    const first = new Date(year, month, 1);
    const offset = (first.getDay() + 6) % 7;
    const days = new Date(year, month + 1, 0).getDate();
    const blanks = Array.from({ length: offset }, () => '<span class="mini-blank"></span>').join('');
    const dateCells = Array.from({ length: days }, (_, index) => {
      const date = new Date(year, month, index + 1);
      const key = dateKey(date);
      const hasGoal = goalsOnDate(key).length > 0;
      return `<button class="mini-day ${key === state.selectedDate ? 'is-selected' : ''} ${key === dateKey(new Date()) ? 'is-today' : ''} ${hasGoal ? 'has-goal' : ''}" data-date="${key}" aria-label="${escapeHTML(new Intl.DateTimeFormat(undefined, { month: 'long', day: 'numeric', year: 'numeric' }).format(date))}${hasGoal ? ', has goals' : ''}">${index + 1}</button>`;
    }).join('');
    return `<article class="year-month"><button class="year-month-title" data-month="${month}">${new Intl.DateTimeFormat(undefined, { month: 'long' }).format(first)} ${iconSvg('arrow-right')}</button><div class="mini-calendar">${['M','T','W','T','F','S','S'].map((day) => `<span class="mini-weekday">${day}</span>`).join('')}${blanks}${dateCells}</div></article>`;
  }).join('');
  $('#calendar-content').innerHTML = `<div class="year-calendar">${months}</div>`;
}

function renderAgenda() {
  const date = dateFromKey(state.selectedDate);
  const goals = goalsOnDate(state.selectedDate);
  $('#agenda-date').textContent = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(date);
  $('#agenda-count').textContent = `${goals.length} ${goals.length === 1 ? 'intention' : 'intentions'}`;
  $('#agenda-list').innerHTML = goals.length ? goals.map((goal) => `
    <button class="agenda-item" data-action="open-goal" data-id="${escapeHTML(goal.id)}">
      <span class="agenda-time-dot"></span><span class="agenda-item-copy"><strong>${escapeHTML(goal.title)}</strong><small>${escapeHTML(goal.where || 'Personal')} · ${goal.frequency === 'once' ? 'One-time milestone' : `${goal.frequency[0].toUpperCase()}${goal.frequency.slice(1)} habit`}</small></span><span class="agenda-progress">${goalProgress(goal)}%</span>
    </button>`).join('') : '<p class="agenda-empty">Nothing scheduled for this day. Let it be a day of rest, or add a milestone when you’re ready.</p>';
}

function renderCalendar() {
  $$('.switch-button').forEach((button) => button.classList.toggle('is-on', button.dataset.calendarMode === state.calendarMode));
  if (state.calendarMode === 'month') renderMonthCalendar();
  else renderYearCalendar();
  renderAgenda();
}

function renderPersonalization() {
  $('#scripture-size').value = state.personalization.scriptureSize;
  $('#compact-cards').checked = state.personalization.compactCards;
  $('#reduce-motion').checked = state.personalization.reduceMotion;
  $$('input[name="color-theme"]').forEach((input) => {
    input.checked = input.value === (document.documentElement.dataset.theme || 'light');
  });
}

function renderView() {
  document.body.dataset.view = state.view;
  $$('.view-panel').forEach((panel) => panel.classList.add('hidden'));
  $(`#${state.view}-view`).classList.remove('hidden');
  $$('.nav-item[data-view]').forEach((item) => item.classList.toggle('is-active', item.dataset.view === state.view));
  $$('.mobile-nav-button').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.view === state.view &&
      (state.view !== 'dashboard' || button.dataset.focus === state.focus));
  });
  $$('.quick-nav-button').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.view === state.view);
  });
  $('#breadcrumb-current').textContent = state.view.toUpperCase();
  if (state.view === 'dashboard') renderDashboard();
  if (state.view === 'calendar') renderCalendar();
  if (state.view === 'goals') renderAllGoals();
  if (state.view === 'personalization') renderPersonalization();
}

function render() {
  $('#goal-count').textContent = state.goals.length;
  renderAchievements();
  renderView();
  renderGoalDetail();
  renderDailyScripture();
}

function renderVisionDraft() {
  const selectedFiles = [...$('#goal-vision-files').files];
  $('#goal-vision-current').innerHTML = `
    ${state.goalVisionDraft.map((media) => `
      <div class="vision-draft-item">
        <span>${escapeHTML(media.name)}</span>
        <button class="text-button" type="button" data-action="remove-vision-media" data-media-id="${escapeHTML(media.id)}" aria-label="Remove ${escapeHTML(media.name)}">Remove</button>
      </div>`).join('')}
    ${selectedFiles.map((file) => `<div class="vision-draft-item"><span>${escapeHTML(file.name)} <small>Ready to upload</small></span></div>`).join('')}`;
  $('#clear-vision-files').hidden = selectedFiles.length === 0;
  $('#vision-media-count').textContent = `${state.goalVisionDraft.length + selectedFiles.length} of ${maxVisionItems} files selected`;
}

function offlineVisionFileSize(media) {
  const prefix = `data:${media.type};base64,`;
  if (typeof media.dataUrl !== 'string' || !media.dataUrl.startsWith(prefix)) return null;
  const encoded = media.dataUrl.slice(prefix.length);
  if (!encoded || encoded.length % 4 !== 0 ||
      !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(encoded)) return null;
  return encoded.length / 4 * 3 - (encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0);
}

function openGoalDialog(goal = null) {
  $('#goal-form').reset();
  state.goalVisionDraft = Array.isArray(goal?.vision) ? goal.vision.map((media) => ({ ...media })) : [];
  renderVisionDraft();
  $('.advanced-fields').open = Boolean(goal && (
    goal.quarter || goal.frequency !== 'once' || goal.where ||
    goal.category ||
    goal.scriptureBook || goal.scriptureChapter || goal.scriptureVerse || goal.scriptureText || goal.scripture ||
    goal.vision?.length ||
    goal.status !== 'Not Started' || goalProgress(goal) > 0
  ));
  $('#goal-id').value = goal ? goal.id : '';
  $('#dialog-title').textContent = goal ? 'Edit your goal' : 'Create a goal';
  $('#save-goal').textContent = goal ? 'Save changes' : 'Save goal';
  $('#goal-title').value = goal?.title || '';
  $('#goal-description').value = goal?.description || '';
  $('#goal-timeframe').value = goal?.timeframe || (state.focus === 'year' ? 'year' : 'month');
  $('#goal-quarter').value = goal?.quarter || '';
  $('#goal-date').value = goal?.date || dateKey(new Date());
  $('#goal-frequency').value = goal?.frequency || 'once';
  $('#goal-why').value = goal?.why || '';
  $('#goal-category').value = goalCategory(goal);
  $('#goal-where').value = goal?.where || '';
  $('#goal-scripture-book').value = goal?.scriptureBook || '';
  $('#goal-scripture-chapter').value = goal?.scriptureChapter || '';
  $('#goal-scripture-verse').value = goal?.scriptureVerse || '';
  $('#goal-scripture-text').value = goal?.scriptureText || goal?.scripture || '';
  $('#goal-status').value = goal?.status || 'Not Started';
  $('#goal-progress').value = goal ? goalProgress(goal) : 0;
  $('#progress-value').textContent = `${$('#goal-progress').value}%`;
  $('#goal-progress').disabled = Boolean(goal?.steps?.length);
  $('#progress-hint').textContent = goal?.steps?.length ? 'Progress follows your completed action steps.' : 'You can update this as you go.';
  goalDialog.showModal();
  $('#goal-title').focus();
}

function findGoal(id) {
  return state.goals.find((goal) => goal.id === id);
}

function goalRouteFromLocation() {
  const match = window.location.hash.match(/^#goal\/([^/]+)(?:\/(steps))?$/);
  if (!match) return { id: '', page: 'overview' };
  try {
    return { id: decodeURIComponent(match[1]), page: match[2] || 'overview' };
  } catch {
    return { id: '', page: 'overview' };
  }
}

function goalIdFromLocation() {
  return goalRouteFromLocation().id;
}

function goalLocation(id, page = 'overview') {
  return `${window.location.pathname}${window.location.search}#goal/${encodeURIComponent(id)}${page === 'steps' ? '/steps' : ''}`;
}

function openGoalDetail(id) {
  if (!findGoal(id)) return;
  state.goalDetailId = id;
  state.goalDetailPage = 'overview';
  window.history.pushState({ goalDetailId: id, goalDetailPage: 'overview' }, '', goalLocation(id));
  renderGoalDetail();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function closeGoalDetail() {
  if (state.goalDetailId && window.history.state?.goalDetailId === state.goalDetailId && goalIdFromLocation() === state.goalDetailId) {
    window.history.back();
    return;
  }
  state.goalDetailId = '';
  state.goalDetailPage = 'overview';
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  render();
}

function createId() {
  return window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

async function saveGoalFromForm(event) {
  event.preventDefault();
  if (!$('#goal-form').reportValidity()) return;
  const previousProgress = growthProgress();
  const id = $('#goal-id').value;
  const previous = id ? findGoal(id) : null;
  const selectedFiles = [...$('#goal-vision-files').files];
  if (state.goalVisionDraft.length + selectedFiles.length > maxVisionItems) {
    showToast(`A goal can have up to ${maxVisionItems} vision files.`);
    return;
  }
  for (const file of selectedFiles) {
    const type = visionFileType(file);
    if (!type || file.size === 0) {
      showToast(`${file.name} is empty or is not a supported image or MP4 video.`);
      return;
    }
    const maxSize = isDesktopApp || type !== 'video/mp4' ? 10 * 1024 * 1024 : 50 * 1024 * 1024;
    if (file.size > maxSize) {
      showToast(`${file.name} exceeds the ${Math.floor(maxSize / (1024 * 1024))} MB file limit.`);
      return;
    }
  }
  const offlineVisionSizes = state.goalVisionDraft.map(offlineVisionFileSize);
  if (isDesktopApp && offlineVisionSizes.some((size) => size === null || size === 0 || size > 10 * 1024 * 1024)) {
    showToast('A saved vision file is invalid or oversized. Remove it and add it again.');
    return;
  }
  const offlineVisionBytes = offlineVisionSizes.reduce((total, size) => total + (size || 0), 0);
  if (isDesktopApp && offlineVisionBytes + selectedFiles.reduce((total, file) => total + file.size, 0) > 30 * 1024 * 1024) {
    showToast('Keep offline vision media under 30 MB per goal.');
    return;
  }
  const goalId = id || createId();
  const uploadedMedia = [];
  try {
    for (const file of selectedFiles) uploadedMedia.push(await uploadVisionMedia(goalId, file));
  } catch (error) {
    await removeUnlinkedVisionMedia(goalId, uploadedMedia);
    showToast(error.message || 'The vision media could not be uploaded.');
    return;
  }
  const previousGoals = state.goals;
  const vision = [...state.goalVisionDraft, ...uploadedMedia];
  const goal = {
    id: goalId,
    title: $('#goal-title').value.trim(),
    timeframe: $('#goal-timeframe').value,
    quarter: $('#goal-quarter').value,
    what: previous?.what || '',
    description: $('#goal-description').value.trim(),
    date: $('#goal-date').value,
    frequency: $('#goal-frequency').value,
    why: $('#goal-why').value.trim(),
    category: $('#goal-category').value,
    where: $('#goal-where').value.trim(),
    scripture: '',
    scriptureBook: $('#goal-scripture-book').value.trim(),
    scriptureChapter: $('#goal-scripture-chapter').value.trim(),
    scriptureVerse: $('#goal-scripture-verse').value.trim(),
    scriptureText: $('#goal-scripture-text').value.trim(),
    status: $('#goal-status').value,
    progress: Number($('#goal-progress').value),
    steps: previous?.steps || [],
    reflection: previous?.reflection || '',
    vision: isDesktopApp ? vision : vision.map(({ id: mediaId, name, type }) => ({ id: mediaId, name, type }))
  };
  state.goals = previous
    ? state.goals.map((item) => item.id === id ? goal : item)
    : [...state.goals, goal];
  const saved = await persistGoals();
  if (!saved) {
    state.goals = previousGoals;
    await removeUnlinkedVisionMedia(goal.id, uploadedMedia);
    render();
    return;
  }
  goalDialog.close();
  render();
  if (growthProgress().points > previousProgress.points) {
    celebrateMilestone(previousProgress, 'Milestone complete!');
  } else {
    showToast(previous ? 'Your goal has been updated.' : 'A new intention has been added.');
  }
}

async function updateStep(id, index, done) {
  const goal = findGoal(id);
  if (!goal || !goal.steps?.[index]) return;
  const previousProgress = growthProgress();
  goal.steps[index].done = done;
  const saved = await persistGoals();
  render();
  if (saved && done && growthProgress().points > previousProgress.points) {
    celebrateMilestone(previousProgress, 'Action step complete!');
  }
}

async function duplicateGoal(id) {
  const goal = findGoal(id);
  if (!goal) return;
  state.goals.push({ ...goal, id: createId(), title: `${goal.title} (copy)`, steps: (goal.steps || []).map((step) => ({ ...step })), status: 'Not Started', progress: 0, reflection: '' });
  const saved = await persistGoals();
  render();
  if (saved) showToast('Goal duplicated. Make it your own.');
}

async function deleteGoal(id) {
  const goal = findGoal(id);
  if (!goal || !window.confirm(`Delete “${goal.title}”? This cannot be undone.`)) return;
  state.goals = state.goals.filter((item) => item.id !== id);
  const saved = await persistGoals();
  if (state.goalDetailId === id) {
    state.goalDetailId = '';
    state.goalDetailPage = 'overview';
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }
  render();
  if (saved) showToast('Goal deleted.');
}

function openReflection(id) {
  const goal = findGoal(id);
  if (!goal) return;
  $('#reflection-form').dataset.goalId = id;
  $('#reflection-goal-title').textContent = goal.title;
  $('#reflection-text').value = goal.reflection || '';
  reflectionDialog.showModal();
}

function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let index = 0; index < text.length; index++) {
    const character = text[index];
    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        field += '"';
        index++;
      } else if (character === '"') quoted = false;
      else field += character;
    } else if (character === '"') quoted = true;
    else if (character === ',') {
      row.push(field);
      field = '';
    } else if (character === '\n') {
      row.push(field.replace(/\r$/, ''));
      if (row.some((cell) => cell.trim())) rows.push(row);
      row = [];
      field = '';
    } else field += character;
  }
  if (quoted) throw new Error('The CSV file contains an unfinished quoted field.');
  row.push(field.replace(/\r$/, ''));
  if (row.some((cell) => cell.trim())) rows.push(row);
  if (rows.length < 2) throw new Error('The CSV file has no goal rows.');
  const headers = rows[0].map((header) => header.trim());
  return rows.slice(1).map((cells) => Object.fromEntries(headers.map((header, index) => [header, cells[index] || ''])));
}

function validateImportedGoals(records) {
  if (!Array.isArray(records) || !records.length) throw new Error('The backup does not contain any goals.');
  const imported = records.map((item, index) => {
    if (!item || typeof item !== 'object' || typeof item.title !== 'string' || !item.title.trim()) {
      throw new Error(`Goal ${index + 1} needs a title.`);
    }
    if (!validTimeframes.includes(item.timeframe)) throw new Error(`Goal “${item.title}” has an invalid timeframe.`);
    if (!validStatuses.includes(item.status)) throw new Error(`Goal “${item.title}” has an invalid status.`);
    if (!validFrequencies.includes(item.frequency)) throw new Error(`Goal “${item.title}” has an invalid frequency.`);
    if (typeof item.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(item.date) || dateKey(dateFromKey(item.date)) !== item.date) {
      throw new Error(`Goal “${item.title}” has an invalid target date.`);
    }
    let steps = item.steps || [];
    if (typeof steps === 'string') {
      try { steps = JSON.parse(steps || '[]'); } catch { throw new Error(`Goal “${item.title}” has invalid action steps.`); }
    }
    if (!Array.isArray(steps) || steps.some((step) => !step || typeof step !== 'object' || typeof step.text !== 'string')) {
      throw new Error(`Goal “${item.title}” has invalid action steps.`);
    }
    const visionFiles = item.vision || [];
    if (!Array.isArray(visionFiles) || visionFiles.length > maxVisionItems) {
      throw new Error(`Goal “${item.title}” has too many vision files.`);
    }
    let visionBytes = 0;
    const vision = visionFiles.map((media) => {
      if (!media || typeof media.id !== 'string' || !media.id || media.id.length > 128 ||
          typeof media.name !== 'string' || !media.name.trim() || media.name.length > 255 ||
          !Object.values(visionMediaTypeByExtension).includes(media.type)) {
        throw new Error(`Goal “${item.title}” has invalid vision media.`);
      }
      if (isDesktopApp) {
        const fileSize = offlineVisionFileSize(media);
        if (fileSize === null || fileSize === 0 || fileSize > 10 * 1024 * 1024) {
          throw new Error(`Goal “${item.title}” has an invalid or oversized offline vision file.`);
        }
        visionBytes += fileSize;
        return { id: media.id, name: media.name, type: media.type, dataUrl: media.dataUrl };
      }
      if (media.dataUrl !== undefined) {
        throw new Error(`Goal “${item.title}” contains offline vision files. Upload them to the signed-in account before importing this backup.`);
      }
      return { id: media.id, name: media.name, type: media.type };
    });
    if (isDesktopApp && visionBytes > 30 * 1024 * 1024) {
      throw new Error(`Goal “${item.title}” exceeds the 30 MB offline vision limit.`);
    }
    return {
      id: typeof item.id === 'string' && item.id ? item.id : createId(),
      title: item.title.trim(),
      timeframe: item.timeframe,
      quarter: typeof item.quarter === 'string' ? item.quarter : '',
      what: typeof item.what === 'string' ? item.what : '',
      description: typeof item.description === 'string' ? item.description : '',
      date: typeof item.date === 'string' ? item.date : '',
      frequency: item.frequency,
      why: typeof item.why === 'string' ? item.why : '',
      where: typeof item.where === 'string' ? item.where : '',
      scripture: typeof item.scripture === 'string' ? item.scripture : '',
      scriptureBook: typeof item.scriptureBook === 'string' ? item.scriptureBook : '',
      scriptureChapter: typeof item.scriptureChapter === 'string' ? item.scriptureChapter : '',
      scriptureVerse: typeof item.scriptureVerse === 'string' ? item.scriptureVerse : '',
      scriptureText: typeof item.scriptureText === 'string' ? item.scriptureText : '',
      status: item.status,
      progress: Math.max(0, Math.min(100, Number(item.progress) || 0)),
      steps: steps.map((step) => ({ text: step.text, month: Number.isInteger(step.month) && step.month >= 0 && step.month <= 11 ? step.month : null, done: Boolean(step.done) })),
      reflection: typeof item.reflection === 'string' ? item.reflection : '',
      vision
    };
  });
  if (new Set(imported.map((goal) => goal.id)).size !== imported.length) {
    throw new Error('The backup contains duplicate goal IDs.');
  }
  return imported;
}

function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function goalExportRows(goal) {
  const timeframe = goal.timeframe === 'year'
    ? `Yearly blueprint${goal.quarter ? ` - ${goal.quarter}` : ''}`
    : 'This month';
  const steps = Array.isArray(goal.steps) ? goal.steps : [];
  const vision = Array.isArray(goal.vision) ? goal.vision.map((media) => media.name).filter(Boolean).join('\n') : '';
  const scripture = [scriptureReference(goal), scriptureWords(goal)].filter(Boolean).join('\n');
  return [
    ['When', [timeframe, goal.date ? new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(dateFromKey(goal.date)) : '', goal.status || 'Not Started', `${goalProgress(goal)}% complete`].filter(Boolean).join(' · ')],
    ['Description', goal.description],
    ['Why?', goal.why],
    ['Category', goalCategory(goal)],
    ['Where?', goal.where],
    ['Vision', vision],
    ['Frequency', goal.frequency],
    ['Scripture', scripture],
    ['Steps', steps.map((step) => `${step.done ? 'Complete' : 'To do'}: ${step.text}`).join('\n')],
    ['Reflection', goal.reflection]
  ].filter(([, value]) => value !== undefined && value !== null && String(value).trim());
}

function buildCategoryPdfDocument(goals, category) {
  const { jsPDF } = window.jspdf;
  const document = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageWidth = document.internal.pageSize.getWidth();
  const pageHeight = document.internal.pageSize.getHeight();
  const margin = 12;
  const gap = 8;
  const columnWidth = (pageWidth - margin * 2 - gap) / 2;
  const bottom = pageHeight - 12;
  const palette = [[53, 70, 62], [83, 112, 91], [172, 111, 77], [98, 116, 153], [145, 104, 138]];
  let pageNumber = 0;
  let columnY = [0, 0];

  const startPage = (goal, goalIndex, continuation = false) => {
    if (pageNumber > 0) document.addPage();
    pageNumber += 1;
    document.setFillColor(247, 247, 244);
    document.rect(0, 0, pageWidth, pageHeight, 'F');
    document.setFillColor(...palette[0]);
    document.rect(0, 0, pageWidth, 27, 'F');
    document.setTextColor(255, 255, 255);
    document.setFont('helvetica', 'bold');
    document.setFontSize(12);
    const categoryLines = document.splitTextToSize(`ROOTED  /  ${category}`, pageWidth - margin * 2).slice(0, 2);
    document.text(categoryLines, margin, categoryLines.length > 1 ? 9 : 12);
    document.setFont('helvetica', 'normal');
    document.setFontSize(7);
    document.text(`${goals.length} ${goals.length === 1 ? 'goal' : 'goals'} in this category`, margin, 20);
    document.setTextColor(67, 83, 73);
    document.setFont('helvetica', 'normal');
    document.setFontSize(8);
    document.text(`GOAL ${goalIndex + 1}${continuation ? ' · CONTINUED' : ''}`, pageWidth - margin, 20, { align: 'right' });

    document.setFillColor(255, 250, 213);
    document.setDrawColor(...palette[0]);
    document.setLineWidth(0.7);
    document.roundedRect(margin + 30, 34, pageWidth - (margin + 30) * 2, 20, 6, 6, 'FD');
    document.setTextColor(38, 52, 45);
    document.setFont('helvetica', 'bold');
    document.setFontSize(14);
    const titleLines = document.splitTextToSize(goal.title || 'Untitled goal', pageWidth - 100).slice(0, 2);
    document.text(titleLines, pageWidth / 2, titleLines.length > 1 ? 42 : 46, { align: 'center' });
    document.setDrawColor(...palette[0]);
    document.setLineWidth(0.8);
    document.line(pageWidth / 2, 54, pageWidth / 2, 61);
    columnY = [63, 63];
  };

  const drawCard = (label, lines, x, y, width, color) => {
    const lineHeight = 4;
    const height = 13 + Math.max(1, lines.length) * lineHeight;
    document.setFillColor(255, 255, 255);
    document.setDrawColor(216, 222, 216);
    document.setLineWidth(0.35);
    document.roundedRect(x, y, width, height, 3, 3, 'FD');
    document.setFillColor(...color);
    document.roundedRect(x, y, width, 8, 3, 3, 'F');
    document.rect(x, y + 5, width, 3, 'F');
    document.setTextColor(255, 255, 255);
    document.setFont('helvetica', 'bold');
    document.setFontSize(8);
    document.text(label, x + 4, y + 5.5);
    document.setTextColor(42, 54, 46);
    document.setFont('helvetica', 'normal');
    document.setFontSize(8);
    document.text(lines.length ? lines : ['—'], x + 4, y + 12);
    return height;
  };

  goals.forEach((goal, goalIndex) => {
    startPage(goal, goalIndex);
    const rows = goalExportRows(goal);
    rows.forEach(([label, value], rowIndex) => {
      const color = palette[(rowIndex % (palette.length - 1)) + 1];
      const column = columnY[0] <= columnY[1] ? 0 : 1;
      const x = margin + column * (columnWidth + gap);
      const lines = document.splitTextToSize(String(value), columnWidth - 10);
      const maxCardHeight = bottom - 63;
      if (13 + lines.length * 4 > maxCardHeight) {
        const linesPerPage = Math.floor((maxCardHeight - 13) / 4);
        if (columnY.some((position) => position > 63)) startPage(goal, goalIndex, true);
        for (let offset = 0; offset < lines.length; offset += linesPerPage) {
          if (offset > 0) startPage(goal, goalIndex, true);
          const part = lines.slice(offset, offset + linesPerPage);
          drawCard(`${label}${offset ? ' · CONTINUED' : ''}`, part, margin, 63, pageWidth - margin * 2, color);
        }
        columnY = [bottom, bottom];
        return;
      }
      const cardHeight = 13 + Math.max(1, lines.length) * 4;
      if (columnY[column] + cardHeight > bottom) {
        startPage(goal, goalIndex, true);
      }
      const cardColumn = columnY[0] <= columnY[1] ? 0 : 1;
      const cardX = margin + cardColumn * (columnWidth + gap);
      const drawnHeight = drawCard(label, lines, cardX, columnY[cardColumn], columnWidth, color);
      columnY[cardColumn] += drawnHeight + 5;
    });
  });
  return document.output('blob');
}

function categoryFileSlug(category) {
  return category.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'uncategorized';
}

async function downloadCategoryPdfs(goals) {
  const categories = new Map();
  goals.forEach((goal) => {
    const category = goalCategory(goal) || 'Uncategorized';
    if (!categories.has(category)) categories.set(category, []);
    categories.get(category).push(goal);
  });
  const archive = new window.JSZip();
  [...categories.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .forEach(([category, categoryGoals], index) => {
      const filename = `rooted-${categoryFileSlug(category)}-${index + 1}.pdf`;
      archive.file(filename, buildCategoryPdfDocument(sortedGoals(categoryGoals), category));
    });
  const blob = await archive.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
  downloadBlob('rooted-goals-by-category.zip', blob);
}

function wrapCanvasText(context, text, maxWidth) {
  const lines = [];
  const splitWord = (word) => {
    let part = '';
    for (const character of Array.from(word)) {
      if (part && context.measureText(part + character).width > maxWidth) {
        lines.push(part);
        part = character;
      } else {
        part += character;
      }
    }
    return part;
  };
  String(text).split(/\r?\n/).forEach((paragraph) => {
    let line = '';
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      if (context.measureText(word).width > maxWidth) {
        if (line) lines.push(line);
        line = splitWord(word);
        continue;
      }
      const candidate = line ? `${line} ${word}` : word;
      if (line && context.measureText(candidate).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    if (line || !paragraph) lines.push(line);
  });
  return lines;
}

function downloadGoalsImage(goals) {
  const width = 1400;
  const margin = 64;
  const contentWidth = width - margin * 2;
  const labelWidth = 250;
  const valueWidth = contentWidth - labelWidth;
  const lineHeight = 30;
  const rowPadding = 18;
  const context = document.createElement('canvas').getContext('2d');
  if (!context) {
    showToast('Your browser could not prepare the goals image.');
    return;
  }
  const blocks = goals.map((goal) => {
    context.font = 'bold 24px Arial, Helvetica, sans-serif';
    const titleLines = wrapCanvasText(context, String(goal.title || 'Untitled goal'), contentWidth - 36);
    context.font = '20px Arial, Helvetica, sans-serif';
    return {
      titleLines,
      rows: goalExportRows(goal).map(([label, value]) => ({
      label,
      lines: wrapCanvasText(context, value, valueWidth - rowPadding * 2)
      }))
    };
  });
  const headingHeight = 132;
  const blockGap = 28;
  const imageHeight = margin + headingHeight + blocks.reduce((height, block) =>
    height + Math.max(58, block.titleLines.length * lineHeight + 20) + block.rows.reduce((rowsHeight, row) =>
      rowsHeight + Math.max(58, row.lines.length * lineHeight + rowPadding * 2), 0) + blockGap, 0);
  if (imageHeight > 16000) {
    showToast('This goals image would be too tall. Choose PDF to export all goals legibly.');
    return;
  }
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = imageHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    showToast('Your browser could not prepare the goals image.');
    return;
  }
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#f7f7f7';
  ctx.fillRect(0, 0, width, imageHeight);
  ctx.fillStyle = '#263c31';
  ctx.font = 'bold 38px Arial, Helvetica, sans-serif';
  ctx.fillText('Rooted - My Goals', margin, margin + 43);
  ctx.fillStyle = '#596a60';
  ctx.font = '20px Arial, Helvetica, sans-serif';
  ctx.fillText(`${goals.length} goal${goals.length === 1 ? '' : 's'} - Exported ${new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(new Date())}`, margin, margin + 82);
  let y = margin + headingHeight;
  blocks.forEach((block) => {
    const blockHeaderHeight = Math.max(58, block.titleLines.length * lineHeight + 20);
    ctx.fillStyle = '#35463e';
    ctx.fillRect(margin, y, contentWidth, blockHeaderHeight);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Arial, Helvetica, sans-serif';
    block.titleLines.forEach((line, lineIndex) => {
      ctx.fillText(line, margin + 18, y + 10 + lineIndex * lineHeight);
    });
    y += blockHeaderHeight;
    block.rows.forEach((row, index) => {
      const rowHeight = Math.max(58, row.lines.length * lineHeight + rowPadding * 2);
      ctx.fillStyle = index % 2 ? '#ffffff' : '#f0f3f0';
      ctx.fillRect(margin, y, contentWidth, rowHeight);
      ctx.strokeStyle = '#d7dfd9';
      ctx.lineWidth = 1;
      ctx.strokeRect(margin, y, contentWidth, rowHeight);
      ctx.beginPath();
      ctx.moveTo(margin + labelWidth, y);
      ctx.lineTo(margin + labelWidth, y + rowHeight);
      ctx.stroke();
      ctx.fillStyle = '#35463e';
      ctx.font = 'bold 18px Arial, Helvetica, sans-serif';
      ctx.fillText(row.label, margin + rowPadding, y + rowPadding);
      ctx.fillStyle = '#26342d';
      ctx.font = '20px Arial, Helvetica, sans-serif';
      row.lines.forEach((line, lineIndex) => {
        ctx.fillText(line, margin + labelWidth + rowPadding, y + rowPadding + lineIndex * lineHeight);
      });
      y += rowHeight;
    });
    y += blockGap;
  });
  canvas.toBlob((blob) => {
    if (!blob) {
      showToast('Your browser could not create the goals image.');
      return;
    }
    downloadBlob('rooted-goals.png', blob);
  }, 'image/png');
}

async function exportGoals(format) {
  if (!state.goals.length) {
    showToast('Add a goal before exporting your blueprint.');
    return;
  }
  const goals = sortedGoals(state.goals);
  if (format === 'pdf') {
    try {
      await downloadCategoryPdfs(goals);
      showToast('Downloaded a ZIP with a separate PDF for each category.');
    } catch (error) {
      console.error('Could not export category PDFs:', error);
      showToast('Could not create the category PDFs. Please try again.');
    }
  } else if (format === 'png') {
    downloadGoalsImage(goals);
  } else {
    showToast('Choose category PDFs or a PNG image to export your goals.');
  }
}

function exportGoalsBackup() {
  if (!state.goals.length) {
    showToast('Add a goal before downloading a backup.');
    return;
  }
  const backup = new Blob([JSON.stringify(sortedGoals(state.goals), null, 2)], { type: 'application/json' });
  downloadBlob('rooted-goals-backup.json', backup);
  showToast('Your goal backup has been downloaded.');
}

function importGoals(file) {
  const reader = new FileReader();
  reader.addEventListener('load', async () => {
    try {
      const content = String(reader.result || '');
      const records = file.name.toLowerCase().endsWith('.csv') ? parseCSV(content) : JSON.parse(content);
      const imported = validateImportedGoals(records);
      if (!window.confirm(`Replace your ${state.goals.length} current goal${state.goals.length === 1 ? '' : 's'} with ${imported.length} imported goal${imported.length === 1 ? '' : 's'}?`)) return;
      state.goals = imported;
      const saved = await persistGoals();
      render();
      if (saved) showToast(`${imported.length} goal${imported.length === 1 ? '' : 's'} imported successfully.`);
    } catch (error) {
      console.error('Could not import blueprint:', error);
      showToast(error instanceof SyntaxError ? 'This backup could not be read. Check the file format and try again.' : error.message);
    } finally {
      $('#import-file').value = '';
    }
  });
  reader.addEventListener('error', () => {
    showToast('The selected backup could not be read.');
    $('#import-file').value = '';
  });
  reader.readAsText(file);
}

function changeView(view) {
  state.view = view;
  setSidebarOpen(false);
  renderView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function completeGoal(id) {
  const goal = findGoal(id);
  if (!goal) return;
  const previousProgress = growthProgress();
  goal.status = 'Completed';
  goal.progress = 100;
  if (Array.isArray(goal.steps)) goal.steps = goal.steps.map((step) => ({ ...step, done: true }));
  const saved = await persistGoals();
  render();
  if (saved && growthProgress().points > previousProgress.points) {
    celebrateMilestone(previousProgress, 'Goal complete!');
  }
}

function setAuthFeedback(message, success = false) {
  const feedback = $('#auth-feedback');
  feedback.textContent = message;
  feedback.classList.toggle('is-success', success);
  feedback.hidden = !message;
}

function setAuthMode(mode) {
  authMode = mode;
  const registering = mode === 'register';
  $('#auth-heading').textContent = registering ? 'Create account' : 'Sign in';
  $('#auth-description').textContent = registering
    ? 'Create an account. Passwords must be at least 12 characters.'
    : 'Sign in to your account.';
  $('#auth-submit').textContent = registering ? 'Create account' : 'Sign in';
  $('#auth-switch').textContent = registering ? 'Already have an account? Sign in' : 'Create an account';
  $('#auth-password').autocomplete = registering ? 'new-password' : 'current-password';
  $('#auth-password').minLength = registering ? 12 : 0;
  $('#auth-form').reset();
  $('#legacy-import-option').hidden = true;
  if (registering) {
    try {
      const count = readLegacyGoals().length;
      if (count) {
        $('#legacy-import-label').textContent = `Import ${count} goal${count === 1 ? '' : 's'} saved in this browser`;
        $('#legacy-import-option').hidden = false;
      }
    } catch (error) {
      console.error('Could not read browser goals:', error);
    }
  }
  setAuthFeedback('');
}

function showAuthScreen(message = '', success = false) {
  $('#app-layout').hidden = true;
  $('#auth-view').hidden = false;
  $('#auth-loading').hidden = true;
  if (isDesktopApp) {
    $('#auth-heading').textContent = 'Rooted could not start';
    $('#auth-description').textContent = 'Your local data could not be opened.';
    $('#auth-form').hidden = true;
    $('#auth-switchline').hidden = true;
    setAuthFeedback(message || 'Close and reopen the app. Your saved data has not been removed.');
    return;
  }
  $('#auth-form').hidden = false;
  $('#auth-switchline').hidden = false;
  setAuthFeedback(message, success);
}

async function enterApp(user) {
  const [result, badgeResult] = await Promise.all([
    apiRequest('/api/goals'),
    apiRequest('/api/badges')
  ]);
  if (!Array.isArray(result.goals)) throw new Error('The saved goals could not be loaded.');
  if (!Array.isArray(badgeResult.badges)) throw new Error('Your badge progress could not be loaded.');
  state.goals = result.goals;
  state.badges = badgeResult.badges;
  const goalRoute = goalRouteFromLocation();
  state.goalDetailId = goalRoute.id;
  state.goalDetailPage = goalRoute.page;
  $('#account-email').textContent = isDesktopApp ? 'This device' : user.email;
  $('#account-email').nextElementSibling.textContent = isDesktopApp ? 'Stored on this PC' : 'Signed in';
  $('#logout-button').hidden = isDesktopApp;
  $('#auth-view').hidden = true;
  $('#app-layout').hidden = false;
  render();
  initializeNotifications();

  const banner = $('#legacy-import-banner');
  try {
    const legacyGoals = readLegacyGoals();
    banner.hidden = legacyGoals.length === 0;
    if (!banner.hidden) {
      $('#legacy-import-count').textContent = `${legacyGoals.length} goal${legacyGoals.length === 1 ? '' : 's'} saved in this browser.`;
    }
  } catch (error) {
    console.error('Could not read browser goals:', error);
    banner.hidden = true;
  }
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  const submit = $('#auth-submit');
  const body = {
    email: $('#auth-email').value.trim(),
    password: $('#auth-password').value
  };
  let importExistingGoals = false;
  if (authMode === 'register' && $('#legacy-import-checkbox').checked) {
    try {
      body.importGoals = validateImportedGoals(readLegacyGoals());
      importExistingGoals = body.importGoals.length > 0;
    } catch (error) {
      setAuthFeedback(error.message);
      return;
    }
  }

  submit.disabled = true;
  setAuthFeedback('');
  try {
    const endpoint = authMode === 'register' ? '/api/auth/register' : '/api/auth/login';
    const result = await apiRequest(endpoint, { method: 'POST', body: JSON.stringify(body) });
    if (importExistingGoals && result.importedCount === body.importGoals.length) clearLegacyGoals();
    $('#auth-password').value = '';
    await enterApp(result.user);
  } catch (error) {
    console.error('Could not authenticate:', error);
    setAuthFeedback(error.message || 'Could not reach your account. Try again.');
  } finally {
    submit.disabled = false;
  }
}

async function importLegacyGoals() {
  try {
    const imported = validateImportedGoals(readLegacyGoals());
    if (state.goals.length + imported.length > 500) {
      throw new Error('This account can store up to 500 goals.');
    }
    if (!window.confirm(`Add ${imported.length} browser goal${imported.length === 1 ? '' : 's'} to this account?`)) return;
    const ids = new Set(state.goals.map((goal) => goal.id));
    const additions = imported.map((goal) => {
      const id = ids.has(goal.id) ? createId() : goal.id;
      ids.add(id);
      return { ...goal, id };
    });
    state.goals = [...state.goals, ...additions];
    const saved = await persistGoals();
    if (!saved) {
      state.goals = [];
      render();
      return;
    }
    clearLegacyGoals();
    $('#legacy-import-banner').hidden = true;
    render();
    showToast(`${imported.length} goal${imported.length === 1 ? '' : 's'} imported.`);
  } catch (error) {
    console.error('Could not import browser goals:', error);
    showToast(error.message || 'Browser goals could not be imported.');
  }
}

async function signOut() {
  const button = $('#logout-button');
  button.disabled = true;
  try {
    await apiRequest('/api/auth/logout', { method: 'POST', body: '{}' });
    state.goals = [];
    state.badges = [];
    $('#legacy-import-banner').hidden = true;
    render();
    setAuthMode('login');
    showAuthScreen('You have signed out.', true);
  } catch (error) {
    console.error('Could not sign out:', error);
    showToast('Could not sign out. Check your connection and try again.');
  } finally {
    button.disabled = false;
  }
}

function bindEvents() {
  $('#auth-form').addEventListener('submit', handleAuthSubmit);
  $('#auth-switch').addEventListener('click', () => setAuthMode(authMode === 'login' ? 'register' : 'login'));
  $('#logout-button').addEventListener('click', signOut);
  $('#legacy-import-button').addEventListener('click', importLegacyGoals);
  $('#legacy-import-dismiss').addEventListener('click', () => {
    $('#legacy-import-banner').hidden = true;
  });

  $$('.nav-item[data-view]').forEach((item) => item.addEventListener('click', () => {
    changeView(item.dataset.view);
    setSidebarOpen(false);
  }));
  $$('.quick-nav-button').forEach((item) => item.addEventListener('click', () => {
    changeView(item.dataset.view);
  }));
  $$('.mobile-nav-button').forEach((item) => item.addEventListener('click', () => {
    if (item.dataset.focus) state.focus = item.dataset.focus;
    changeView(item.dataset.view);
    setSidebarOpen(false);
  }));
  $$('.focus-tab').forEach((tab) => tab.addEventListener('click', () => {
    state.focus = tab.dataset.focus;
    renderDashboard();
  }));
  ['#empty-add-goal', '#add-goal-calendar', '#add-goal-list'].forEach((selector) => {
    $(selector).addEventListener('click', () => openGoalDialog());
  });
  $('#view-all-goals').addEventListener('click', () => changeView('goals'));
  $('#badge-grid').addEventListener('click', (event) => {
    const item = event.target.closest('[data-badge-id]');
    if (item) openBadgeDetails(item.dataset.badgeId);
  });
  $('#badge-dialog-close').addEventListener('click', () => badgeDialog.close());
  badgeDialog.addEventListener('click', (event) => {
    if (event.target === badgeDialog) badgeDialog.close();
  });
  $('#goal-form').addEventListener('submit', saveGoalFromForm);
  $('#cancel-goal').addEventListener('click', () => goalDialog.close());
  $('.dialog-close').addEventListener('click', () => goalDialog.close());
  goalDialog.addEventListener('click', (event) => {
    if (event.target === goalDialog) goalDialog.close();
  });
  $('#goal-vision-files').addEventListener('change', renderVisionDraft);
  $('#clear-vision-files').addEventListener('click', () => {
    $('#goal-vision-files').value = '';
    renderVisionDraft();
  });
  $('#goal-progress').addEventListener('input', (event) => {
    $('#progress-value').textContent = `${event.target.value}%`;
  });
  $('#goal-search').addEventListener('input', renderAllGoals);
  ['#filter-timeframe', '#filter-status', '#filter-category', '#filter-where'].forEach((selector) => $(selector).addEventListener('change', renderAllGoals));

  document.addEventListener('click', (event) => {
    if (event.target instanceof Element &&
        !event.target.closest('#sidebar, #mobile-menu') &&
        $('#sidebar').classList.contains('sidebar-open')) {
      setSidebarOpen(false, false);
    }
    if (!event.target.closest('.export-wrap')) {
      $('#export-menu').classList.add('hidden');
      $('#export-button').setAttribute('aria-expanded', 'false');
    }
    const action = event.target.closest('[data-action]');
    const goalCard = event.target.closest('.goal-card[data-goal-card-id]');
    if (!action && goalCard &&
        !event.target.closest('button, input, select, textarea, a, label, form, [role="button"], [role="checkbox"]')) {
      openGoalDetail(goalCard.dataset.goalCardId);
      return;
    }
    if (action) {
      const { id } = action.dataset;
      if (action.dataset.action === 'open-goal') openGoalDetail(id);
      if (action.dataset.action === 'back-to-goals') closeGoalDetail();
      if (action.dataset.action === 'remove-vision-media') {
        state.goalVisionDraft = state.goalVisionDraft.filter((media) => media.id !== action.dataset.mediaId);
        renderVisionDraft();
      }
      if (action.dataset.action === 'edit') openGoalDialog(findGoal(id));
      if (action.dataset.action === 'duplicate') duplicateGoal(id);
      if (action.dataset.action === 'delete') deleteGoal(id);
      if (action.dataset.action === 'reflect') openReflection(id);
      if (action.dataset.action === 'complete') completeGoal(id);
      if (action.dataset.action === 'steps') {
        const form = $(`.subtask-form[data-goal-id="${CSS.escape(id)}"]`);
        form.classList.toggle('hidden');
        if (!form.classList.contains('hidden')) $('input', form).focus();
      }
      if (action.dataset.action === 'menu') {
        const menuScope = action.closest('.goal-detail-actions, .goal-card');
        const menu = menuScope.querySelector(`[data-menu="${CSS.escape(id)}"]`);
        menu.classList.toggle('hidden');
      }
      if (action.dataset.action !== 'menu') $$('.goal-menu').forEach((menu) => menu.classList.add('hidden'));
    } else if (!event.target.closest('.goal-menu')) {
      $$('.goal-menu').forEach((menu) => menu.classList.add('hidden'));
    }
  });

  document.addEventListener('change', (event) => {
    if (event.target.matches('.step-check')) {
      updateStep(event.target.dataset.id, Number(event.target.dataset.step), event.target.checked);
    }
  });
  document.addEventListener('submit', async (event) => {
    const form = event.target.closest('.subtask-form');
    if (!form) return;
    event.preventDefault();
    const input = $('input', form);
    const text = input.value.trim();
    if (!text) return;
    const goal = findGoal(form.dataset.goalId);
    if (!goal) return;
    if (!Array.isArray(goal.steps)) goal.steps = [];
    goal.steps.push({ text, month: Number($('select', form).value), done: false });
    const saved = await persistGoals();
    render();
    if (saved) showToast('Action step added.');
  });

  $$('.reflection-close').forEach((button) => button.addEventListener('click', () => reflectionDialog.close()));
  $('#reflection-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const goal = findGoal(event.currentTarget.dataset.goalId);
    if (goal) {
      goal.reflection = $('#reflection-text').value.trim();
      const saved = await persistGoals();
      if (saved) reflectionDialog.close();
      render();
      if (saved) showToast('Reflection saved.');
    }
  });
  reflectionDialog.addEventListener('click', (event) => {
    if (event.target === reflectionDialog) reflectionDialog.close();
  });

  $$('.switch-button').forEach((button) => button.addEventListener('click', () => {
    state.calendarMode = button.dataset.calendarMode;
    renderCalendar();
  }));
  $('#calendar-prev').addEventListener('click', () => {
    state.calendarDate = state.calendarMode === 'month'
      ? new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() - 1, 1)
      : new Date(state.calendarDate.getFullYear() - 1, 0, 1);
    renderCalendar();
  });
  $('#calendar-next').addEventListener('click', () => {
    state.calendarDate = state.calendarMode === 'month'
      ? new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() + 1, 1)
      : new Date(state.calendarDate.getFullYear() + 1, 0, 1);
    renderCalendar();
  });
  $('#calendar-today').addEventListener('click', () => {
    state.calendarDate = startOfMonth(new Date());
    state.selectedDate = dateKey(new Date());
    renderCalendar();
  });
  $('#calendar-content').addEventListener('click', (event) => {
    const monthButton = event.target.closest('[data-month]');
    if (monthButton) {
      state.calendarDate = new Date(state.calendarDate.getFullYear(), Number(monthButton.dataset.month), 1);
      state.calendarMode = 'month';
      renderCalendar();
      return;
    }
    const dayButton = event.target.closest('[data-date]');
    if (!dayButton) return;
    state.selectedDate = dayButton.dataset.date;
    if (state.calendarMode === 'year') {
      state.calendarDate = startOfMonth(dateFromKey(state.selectedDate));
      state.calendarMode = 'month';
    }
    renderCalendar();
  });
  const renderGoalRoute = () => {
    const goalRoute = goalRouteFromLocation();
    state.goalDetailId = goalRoute.id;
    state.goalDetailPage = goalRoute.page;
    render();
  };
  window.addEventListener('popstate', renderGoalRoute);
  window.addEventListener('hashchange', renderGoalRoute);

  $('#export-button').addEventListener('click', () => {
    const menu = $('#export-menu');
    menu.classList.toggle('hidden');
    $('#export-button').setAttribute('aria-expanded', String(!menu.classList.contains('hidden')));
  });
  [['#export-pdf', 'pdf'], ['#export-image', 'png']].forEach(([selector, format]) => {
    $(selector).addEventListener('click', () => {
      $('#export-menu').classList.add('hidden');
      $('#export-button').setAttribute('aria-expanded', 'false');
      exportGoals(format);
    });
  });
  $('#export-json').addEventListener('click', () => {
    $('#export-menu').classList.add('hidden');
    $('#export-button').setAttribute('aria-expanded', 'false');
    exportGoalsBackup();
  });
  $('#import-button').addEventListener('click', () => $('#import-file').click());
  $('#import-file').addEventListener('change', (event) => {
    if (event.target.files?.[0]) importGoals(event.target.files[0]);
  });
  $('#print-button').addEventListener('click', () => {
    $('#goal-search').value = '';
    $('#filter-timeframe').value = 'all';
    $('#filter-status').value = 'all';
    $('#filter-category').value = 'all';
    $('#filter-where').value = 'all';
    changeView('goals');
    window.setTimeout(() => window.print(), 100);
  });
  $('#refresh-scripture').addEventListener('click', () => advanceDailyScripture(1));
  const scriptureDialog = $('#scripture-dialog');
  const openScriptureDialog = () => {
    $('#expanded-scripture').textContent = $('#daily-scripture').textContent;
    $('#expanded-reference').textContent = $('#daily-reference').textContent;
    scriptureDialog.showModal();
  };
  const scriptureCard = $('#scripture-card');
  let scripturePointerStart = null;
  let suppressScriptureClick = false;
  scriptureCard.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0 ||
        (event.target instanceof Element && event.target.closest('#refresh-scripture'))) return;
    scripturePointerStart = { id: event.pointerId, x: event.clientX };
    scriptureCard.setPointerCapture(event.pointerId);
  });
  scriptureCard.addEventListener('pointerup', (event) => {
    if (!scripturePointerStart || event.pointerId !== scripturePointerStart.id) return;
    const distance = event.clientX - scripturePointerStart.x;
    scripturePointerStart = null;
    if (Math.abs(distance) < 45) return;
    advanceDailyScripture(distance < 0 ? 1 : -1);
    suppressScriptureClick = true;
    window.setTimeout(() => { suppressScriptureClick = false; }, 0);
  });
  scriptureCard.addEventListener('pointercancel', () => {
    scripturePointerStart = null;
  });
  scriptureCard.addEventListener('click', (event) => {
    if (suppressScriptureClick) {
      event.preventDefault();
      suppressScriptureClick = false;
      return;
    }
    openScriptureDialog();
  });
  scriptureCard.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openScriptureDialog();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      advanceDailyScripture(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  $('#scripture-dialog-close').addEventListener('click', () => scriptureDialog.close());
  scriptureDialog.addEventListener('click', (event) => {
    if (event.target === scriptureDialog) scriptureDialog.close();
  });
  $('#theme-options').addEventListener('change', (event) => {
    if (event.target.name !== 'color-theme' || !themes[event.target.value]) return;
    applyTheme(event.target.value);
    saveThemePreference(event.target.value);
  });
  ['#scripture-size', '#compact-cards', '#reduce-motion'].forEach((selector) => {
    $(selector).addEventListener('change', () => {
      state.personalization.scriptureSize = $('#scripture-size').value;
      state.personalization.compactCards = $('#compact-cards').checked;
      state.personalization.reduceMotion = $('#reduce-motion').checked;
      applyPersonalization();
      savePersonalization();
    });
  });
  $('#reset-personalization').addEventListener('click', () => {
    state.personalization = { ...defaultPersonalization };
    applyTheme('light');
    applyPersonalization();
    renderPersonalization();
    saveThemePreference('light');
    savePersonalization();
  });
  $('#mobile-menu').addEventListener('click', () => {
    setSidebarOpen(!$('#sidebar').classList.contains('sidebar-open'));
  });
  $('#sidebar-backdrop').addEventListener('click', () => setSidebarOpen(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setSidebarOpen(false);
  });
}

function setSidebarOpen(open, restoreFocus = true) {
  const sidebar = $('#sidebar');
  if (sidebar.classList.contains('sidebar-open') === open) return;
  sidebar.classList.toggle('sidebar-open', open);
  $('#sidebar-backdrop').classList.toggle('hidden', !open);
  $('#mobile-menu').setAttribute('aria-expanded', String(open));
  $('#mobile-menu').setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  document.body.classList.toggle('sidebar-open', open);
  if (open) $('.nav-item[data-view]', sidebar).focus();
  else if (restoreFocus) $('#mobile-menu').focus();
}

function applyTheme(theme) {
  if (!themes[theme]) return;
  document.documentElement.dataset.theme = theme;
  $$('input[name="color-theme"]').forEach((input) => {
    input.checked = input.value === theme;
  });
  document.querySelector('meta[name="theme-color"]').content = themes[theme].color;
}

function saveThemePreference(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Could not save appearance preference:', error);
    showToast('Your appearance preference could not be saved.');
  }
}

function readPersonalization() {
  try {
    const saved = localStorage.getItem(PERSONALIZATION_KEY);
    if (!saved) return { ...defaultPersonalization };
    const parsed = JSON.parse(saved);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Saved personalization settings are invalid.');
    }
    return {
      scriptureSize: ['small', 'medium', 'large'].includes(parsed.scriptureSize)
        ? parsed.scriptureSize
        : defaultPersonalization.scriptureSize,
      compactCards: parsed.compactCards === true,
      reduceMotion: parsed.reduceMotion === true
    };
  } catch (error) {
    console.error('Could not read personalization settings:', error);
    return { ...defaultPersonalization };
  }
}

function applyPersonalization() {
  document.documentElement.dataset.scriptureSize = state.personalization.scriptureSize;
  document.documentElement.dataset.reducedMotion = String(state.personalization.reduceMotion);
  $('#app-layout').dataset.density = state.personalization.compactCards ? 'compact' : 'comfortable';
}

function savePersonalization() {
  try {
    localStorage.setItem(PERSONALIZATION_KEY, JSON.stringify(state.personalization));
  } catch (error) {
    console.error('Could not save personalization settings:', error);
    showToast('Your personalization settings could not be saved.');
  }
}

async function initialize() {
  let theme = 'light';
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (Object.prototype.hasOwnProperty.call(themes, savedTheme)) theme = savedTheme;
  } catch (error) {
    console.error('Could not read appearance preference:', error);
  }
  state.personalization = readPersonalization();
  applyTheme(theme);
  applyPersonalization();
  if (isDesktopApp) document.documentElement.dataset.desktopApp = 'true';
  $('#today-label').textContent = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date()).toUpperCase();
  setAuthMode('login');
  bindEvents();
  try {
    const result = await apiRequest('/api/auth/session');
    await enterApp(result.user);
  } catch (error) {
    if (error.status === 401) {
      showAuthScreen();
    } else {
      showAuthScreen(error.status
        ? error.message
        : 'Could not reach the server. Check your connection and try again.');
    }
  }
}

initialize();
