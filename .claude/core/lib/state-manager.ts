/**
 * State Manager - Centralized state access for Learning System Framework
 *
 * This utility provides a single source of truth for all learning state,
 * enabling consistent access across CLI commands and AI agents.
 *
 * Features:
 * - Type-safe JSON data access
 * - Atomic writes (write to .tmp then rename)
 * - Schema validation using Ajv
 * - Computed metrics and analytics
 * - Session management helpers
 *
 * Usage:
 *   import * as state from '.claude/core/lib/state-manager';
 *   const profile = state.getLearnerProfile();
 *   state.updateSkill('code_reading_speed', { level: 2 });
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import Ajv, { type ErrorObject } from 'ajv';
import addFormats from 'ajv-formats';

// ESM __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import type {
  // Core types
  LearnerProfile,
  Skills,
  Sessions,
  Patterns,
  Quizzes,
  Curriculum,
  Metrics,
  // Sub-types
  Skill,
  SkillName,
  SkillChangeRecord,
  SkillsComputed,
  SessionEntry,
  SessionType,
  SessionFilter,
  SessionContext,
  SessionData,
  Pattern,
  PatternName,
  PatternLogEntry,
  PatternSummary,
  QuizEntry,
  QuizTopic,
  TopicStats,
  CurriculumStep,
  Adaptation,
  Milestone,
  Horizon,
  SkillLevel,
  ValidationResult,
  SchemaName,
  ISO8601Timestamp,
  ISO8601Date,
} from './types.js';

import { SKILL_NAMES, PATTERN_NAMES } from './types.js';

// =============================================================================
// CONSTANTS
// =============================================================================

const DATA_DIR = path.join(__dirname, '../../../learning-data');
const SCHEMAS_DIR = path.join(__dirname, '../../../learning-data/schemas');
const STATE_DIR = path.join(__dirname, '../../../learning-state');

// Schema version
const SCHEMA_VERSION = '1.0';

// =============================================================================
// VALIDATION SETUP
// =============================================================================

// Handle both ESM and CJS imports for Ajv
/* eslint-disable @typescript-eslint/no-explicit-any */
const AjvClass: any = (Ajv as any).default || Ajv;
const ajv = new AjvClass({ allErrors: true, strict: false });
const addFormatsFunc: any = (addFormats as any).default || addFormats;
addFormatsFunc(ajv);
/* eslint-enable @typescript-eslint/no-explicit-any */

// Cache compiled validators
const validatorCache = new Map<string, ReturnType<typeof ajv.compile>>();

/**
 * Load and compile a JSON schema validator.
 */
function getValidator(schemaName: SchemaName): ReturnType<typeof ajv.compile> {
  if (validatorCache.has(schemaName)) {
    return validatorCache.get(schemaName)!;
  }

  const schemaPath = path.join(SCHEMAS_DIR, `${schemaName}.schema.json`);
  if (!fs.existsSync(schemaPath)) {
    throw new Error(`Schema file not found: ${schemaPath}`);
  }

  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf-8'));
  const validator = ajv.compile(schema);
  validatorCache.set(schemaName, validator);
  return validator;
}

// =============================================================================
// UTILITIES
// =============================================================================

/**
 * Get current ISO-8601 timestamp.
 */
export function now(): ISO8601Timestamp {
  return new Date().toISOString();
}

/**
 * Get current ISO-8601 date.
 */
export function today(): ISO8601Date {
  return new Date().toISOString().split('T')[0]!;
}

/**
 * Safely read a JSON file with error handling.
 */
export function safeReadJson<T>(filepath: string): T | null {
  try {
    if (!fs.existsSync(filepath)) {
      return null;
    }
    const content = fs.readFileSync(filepath, 'utf-8');
    return JSON.parse(content) as T;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Error reading JSON file ${filepath}: ${message}`);
    return null;
  }
}

/**
 * Safely write a JSON file with atomic write (write to .tmp then rename).
 */
export function safeWriteJson<T>(filepath: string, data: T): boolean {
  try {
    const dir = path.dirname(filepath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const tmpPath = `${filepath}.tmp`;
    const content = JSON.stringify(data, null, 2) + '\n';

    // Write to temp file first
    fs.writeFileSync(tmpPath, content, 'utf-8');

    // Atomic rename
    fs.renameSync(tmpPath, filepath);

    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Error writing JSON file ${filepath}: ${message}`);

    // Clean up temp file if it exists
    const tmpPath = `${filepath}.tmp`;
    if (fs.existsSync(tmpPath)) {
      try {
        fs.unlinkSync(tmpPath);
      } catch {
        // Ignore cleanup errors
      }
    }

    return false;
  }
}

/**
 * Read a state JSON file.
 */
function readState<T>(filename: string): T {
  const filepath = path.join(DATA_DIR, filename);
  const data = safeReadJson<T>(filepath);
  if (data === null) {
    throw new Error(`State file not found or invalid: ${filepath}`);
  }
  return data;
}

/**
 * Write a state JSON file with timestamp update.
 */
function writeState<T>(filename: string, data: T): void {
  const filepath = path.join(DATA_DIR, filename);
  // Update timestamp if the data has a last_updated field
  if (data && typeof data === 'object' && 'last_updated' in data) {
    (data as Record<string, unknown>).last_updated = now();
  }
  if (!safeWriteJson(filepath, data)) {
    throw new Error(`Failed to write state file: ${filepath}`);
  }
}

// =============================================================================
// VALIDATION
// =============================================================================

/**
 * Validate data against a JSON schema.
 */
export function validateAgainstSchema<T>(data: T, schemaName: SchemaName): ValidationResult {
  try {
    const validator = getValidator(schemaName);
    const valid = validator(data);

    if (valid) {
      return { valid: true };
    }

    const errors = validator.errors?.map((e: ErrorObject) => {
      const errorPath = e.instancePath || '/';
      return `${errorPath}: ${e.message}`;
    });

    return { valid: false, errors: errors || ['Unknown validation error'] };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { valid: false, errors: [`Validation failed: ${message}`] };
  }
}

// =============================================================================
// READ OPERATIONS
// =============================================================================

/**
 * Get the learner profile.
 */
export function getLearnerProfile(): LearnerProfile {
  return readState<LearnerProfile>('learner-profile.json');
}

/**
 * Get all skills data.
 */
export function getSkills(): Skills {
  return readState<Skills>('skills.json');
}

/**
 * Get sessions with optional filtering.
 */
export function getSessions(filter?: SessionFilter): SessionEntry[] {
  const data = readState<Sessions>('sessions.json');
  let sessions = data.sessions;

  if (filter?.type) {
    sessions = sessions.filter((s) => s.type === filter.type);
  }

  if (filter?.limit) {
    sessions = sessions.slice(-filter.limit);
  }

  return sessions;
}

/**
 * Get full sessions data including statistics.
 */
export function getSessionsData(): Sessions {
  return readState<Sessions>('sessions.json');
}

/**
 * Get all patterns data.
 */
export function getPatterns(): Patterns {
  return readState<Patterns>('patterns.json');
}

/**
 * Get all quizzes data.
 */
export function getQuizzes(): Quizzes {
  return readState<Quizzes>('quizzes.json');
}

/**
 * Get curriculum data.
 */
export function getCurriculum(): Curriculum {
  return readState<Curriculum>('curriculum.json');
}

/**
 * Get metrics data.
 */
export function getMetrics(): Metrics {
  return readState<Metrics>('metrics.json');
}

// =============================================================================
// WRITE OPERATIONS - Learner Profile
// =============================================================================

/**
 * Update the learner profile with partial updates.
 */
export function updateLearnerProfile(updates: Partial<LearnerProfile>): LearnerProfile {
  const profile = getLearnerProfile();

  const updated: LearnerProfile = {
    ...profile,
    ...updates,
    identity: updates.identity ? { ...profile.identity, ...updates.identity } : profile.identity,
    background: updates.background ? { ...profile.background, ...updates.background } : profile.background,
    tags: updates.tags ? { ...profile.tags, ...updates.tags } : profile.tags,
    preferences: updates.preferences ? { ...profile.preferences, ...updates.preferences } : profile.preferences,
    last_updated: now(),
  };

  writeState('learner-profile.json', updated);
  return updated;
}

// =============================================================================
// WRITE OPERATIONS - Skills
// =============================================================================

/**
 * Update a specific skill.
 */
export function updateSkill(skillName: SkillName, updates: Partial<Skill>): Skills {
  const skills = getSkills();

  if (!(skillName in skills.current)) {
    throw new Error(`Invalid skill name: ${skillName}`);
  }

  skills.current[skillName] = {
    ...skills.current[skillName],
    ...updates,
    last_assessed: updates.last_assessed || now(),
  };

  skills.last_updated = now();
  writeState('skills.json', skills);
  return skills;
}

/**
 * Add a skill history entry.
 */
export function addSkillHistoryEntry(entry: SkillChangeRecord): Skills {
  const skills = getSkills();

  skills.history.push({
    ...entry,
    timestamp: entry.timestamp || now(),
  });

  // Update the current skill level
  if (entry.skill in skills.current) {
    skills.current[entry.skill].level = entry.new_level;
    skills.current[entry.skill].last_assessed = entry.timestamp || now();
  }

  skills.last_updated = now();
  writeState('skills.json', skills);
  return skills;
}

// =============================================================================
// WRITE OPERATIONS - Sessions
// =============================================================================

/**
 * Add a new session entry.
 */
export function addSession(session: SessionEntry): Sessions {
  const data = getSessionsData();

  // Validate session ID format
  if (!/^session-\d{4}-\d{2}-\d{2}-\d{3}$/.test(session.id)) {
    throw new Error(`Invalid session ID format: ${session.id}. Expected: session-YYYY-MM-DD-NNN`);
  }

  // Check for duplicate ID
  if (data.sessions.some((s) => s.id === session.id)) {
    throw new Error(`Session with ID ${session.id} already exists`);
  }

  data.sessions.push(session);

  // Update statistics
  data.statistics.total_sessions++;
  data.statistics.total_duration_minutes += session.duration_minutes;
  data.statistics.last_session_date = session.timestamp.split('T')[0]!;

  // Update streak
  const sessionDate = new Date(session.timestamp.split('T')[0]!);
  const lastDate = data.statistics.last_session_date ? new Date(data.statistics.last_session_date) : null;

  if (lastDate) {
    const daysDiff = Math.floor((sessionDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
    if (daysDiff <= 1) {
      data.statistics.current_streak_days++;
    } else {
      data.statistics.current_streak_days = 1;
    }
  } else {
    data.statistics.current_streak_days = 1;
  }

  data.statistics.longest_streak_days = Math.max(data.statistics.longest_streak_days, data.statistics.current_streak_days);

  // Update weekly/monthly counts
  const currentWeekStart = getWeekStart(new Date());
  const currentMonthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

  data.statistics.sessions_this_week = data.sessions.filter((s) => new Date(s.timestamp) >= currentWeekStart).length;

  data.statistics.sessions_this_month = data.sessions.filter((s) => new Date(s.timestamp) >= currentMonthStart).length;

  writeState('sessions.json', data);
  return data;
}

// =============================================================================
// WRITE OPERATIONS - Patterns
// =============================================================================

/**
 * Update a specific pattern.
 */
export function updatePattern(patternName: PatternName, updates: Partial<Pattern>): Patterns {
  const patterns = getPatterns();

  if (!(patternName in patterns.patterns)) {
    throw new Error(`Invalid pattern name: ${patternName}`);
  }

  patterns.patterns[patternName] = {
    ...patterns.patterns[patternName],
    ...updates,
  };

  patterns.last_updated = now();
  writeState('patterns.json', patterns);
  return patterns;
}

/**
 * Add a pattern learning log entry.
 */
export function addPatternLogEntry(entry: PatternLogEntry): Patterns {
  const patterns = getPatterns();

  patterns.learning_log.push({
    ...entry,
    timestamp: entry.timestamp || now(),
  });

  // Update pattern status based on event
  const pattern = patterns.patterns[entry.pattern];
  if (pattern) {
    switch (entry.event) {
      case 'first_seen':
        if (pattern.status === 'not_seen') {
          pattern.status = 'encountered';
          pattern.date_first_seen = entry.timestamp || now();
        }
        break;
      case 'practiced':
        pattern.times_practiced++;
        pattern.last_practiced = entry.timestamp || now();
        if (pattern.status === 'encountered') {
          pattern.status = 'familiar';
        }
        break;
      case 'mastered':
        pattern.status = 'confident';
        pattern.date_confident = entry.timestamp || now();
        break;
    }

    // Add session to related sessions
    if (!pattern.related_sessions.includes(entry.session_id)) {
      pattern.related_sessions.push(entry.session_id);
    }
  }

  patterns.last_updated = now();
  writeState('patterns.json', patterns);
  return patterns;
}

// =============================================================================
// WRITE OPERATIONS - Quizzes
// =============================================================================

/**
 * Add a new quiz entry.
 */
export function addQuiz(quiz: QuizEntry): Quizzes {
  const data = getQuizzes();

  // Validate quiz ID format
  if (!/^quiz-\d{4}-\d{2}-\d{2}-\d{3}$/.test(quiz.id)) {
    throw new Error(`Invalid quiz ID format: ${quiz.id}. Expected: quiz-YYYY-MM-DD-NNN`);
  }

  // Check for duplicate ID
  if (data.quizzes.some((q) => q.id === quiz.id)) {
    throw new Error(`Quiz with ID ${quiz.id} already exists`);
  }

  data.quizzes.push(quiz);

  // Update statistics
  data.statistics.total_quizzes++;
  const totalScore = data.quizzes.reduce((sum, q) => sum + q.score_percent, 0);
  data.statistics.average_score = totalScore / data.quizzes.length;

  // Update topic stats
  const topicStats = data.by_topic[quiz.topic];
  if (topicStats) {
    topicStats.attempts++;
    const topicQuizzes = data.quizzes.filter((q) => q.topic === quiz.topic);
    topicStats.average_score = topicQuizzes.reduce((sum, q) => sum + q.score_percent, 0) / topicQuizzes.length;
    topicStats.last_attempt = quiz.timestamp;
  }

  // Compute best/worst topics
  const topics = Object.entries(data.by_topic) as [QuizTopic, TopicStats][];
  const sortedByScore = topics.filter(([_, s]) => s.attempts > 0).sort(([_, a], [__, b]) => b.average_score - a.average_score);

  if (sortedByScore.length > 0) {
    data.statistics.best_topic = sortedByScore[0]![0];
    data.statistics.worst_topic = sortedByScore[sortedByScore.length - 1]![0];
  }

  data.last_updated = now();
  writeState('quizzes.json', data);
  return data;
}

/**
 * Update quiz topic performance.
 */
export function updateQuizTopic(topic: QuizTopic, updates: Partial<TopicStats>): Quizzes {
  const data = getQuizzes();

  if (!(topic in data.by_topic)) {
    throw new Error(`Invalid quiz topic: ${topic}`);
  }

  data.by_topic[topic] = {
    ...data.by_topic[topic],
    ...updates,
  };

  data.last_updated = now();
  writeState('quizzes.json', data);
  return data;
}

// =============================================================================
// WRITE OPERATIONS - Curriculum
// =============================================================================

/**
 * Update a curriculum step.
 */
export function updateCurriculumStep(stepId: string, updates: Partial<CurriculumStep>): Curriculum {
  const curriculum = getCurriculum();

  const stepIndex = curriculum.steps.findIndex((s) => s.id === stepId);
  if (stepIndex === -1) {
    throw new Error(`Curriculum step not found: ${stepId}`);
  }

  curriculum.steps[stepIndex] = {
    ...curriculum.steps[stepIndex]!,
    ...updates,
  };

  // Auto-set timestamps
  if (updates.status === 'in_progress' && !curriculum.steps[stepIndex]!.started_at) {
    curriculum.steps[stepIndex]!.started_at = now();
  }
  if (updates.status === 'completed' && !curriculum.steps[stepIndex]!.completed_at) {
    curriculum.steps[stepIndex]!.completed_at = now();
  }

  // Update overall curriculum status
  const allCompleted = curriculum.steps.every((s) => s.status === 'completed' || s.status === 'skipped');
  const anyInProgress = curriculum.steps.some((s) => s.status === 'in_progress');
  const anyStarted = curriculum.steps.some((s) => s.status !== 'pending');

  if (allCompleted) {
    curriculum.status = 'completed';
  } else if (anyInProgress || anyStarted) {
    curriculum.status = 'in_progress';
  }

  curriculum.last_updated = now();
  writeState('curriculum.json', curriculum);
  return curriculum;
}

/**
 * Add a curriculum adaptation record.
 */
export function addCurriculumAdaptation(adaptation: Adaptation): Curriculum {
  const curriculum = getCurriculum();

  curriculum.adaptations.push({
    ...adaptation,
    timestamp: adaptation.timestamp || now(),
  });

  curriculum.last_updated = now();
  writeState('curriculum.json', curriculum);
  return curriculum;
}

// =============================================================================
// COMPUTED OPERATIONS
// =============================================================================

/**
 * Recompute all metrics from source data.
 */
export function recomputeMetrics(): Metrics {
  const sessions = getSessionsData();
  const skills = getSkills();
  const patterns = getPatterns();
  const quizzes = getQuizzes();
  const curriculum = getCurriculum();
  const profile = getLearnerProfile();

  const metrics = getMetrics();

  // Engagement metrics
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const recentSessions = sessions.sessions.filter((s) => new Date(s.timestamp) >= weekAgo);

  metrics.engagement.sessions_per_week_avg =
    sessions.sessions.length > 0 ? sessions.sessions.length / Math.max(1, Math.ceil(sessions.statistics.total_duration_minutes / (7 * 24 * 60))) : 0;

  metrics.engagement.session_duration_avg_minutes =
    sessions.sessions.length > 0 ? sessions.statistics.total_duration_minutes / sessions.sessions.length : 0;

  const lastSessionDate = sessions.statistics.last_session_date ? new Date(sessions.statistics.last_session_date) : null;
  metrics.engagement.days_since_last_session = lastSessionDate ? Math.floor((Date.now() - lastSessionDate.getTime()) / (1000 * 60 * 60 * 24)) : 999;

  // Completion rate (curriculum steps)
  const completedSteps = curriculum.steps.filter((s) => s.status === 'completed').length;
  metrics.engagement.completion_rate = curriculum.steps.length > 0 ? (completedSteps / curriculum.steps.length) * 100 : 0;

  // Consistency score (based on streak and regularity)
  metrics.engagement.consistency_score = Math.min(100, (sessions.statistics.current_streak_days / 7) * 100);

  // Progress metrics
  const firstSession = sessions.sessions[0];
  if (firstSession) {
    const startDate = new Date(firstSession.timestamp);
    metrics.progress.days_since_start = Math.floor((Date.now() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  }

  metrics.progress.horizon_progress.current = skills.computed.current_horizon;

  // Velocity calculations
  const fourWeeksAgo = new Date();
  fourWeeksAgo.setDate(fourWeeksAgo.getDate() - 28);
  const recentChanges = skills.history.filter((h) => new Date(h.timestamp) >= fourWeeksAgo);
  const skillPointsGained = recentChanges.reduce((sum, h) => sum + (h.new_level - h.previous_level), 0);
  metrics.progress.skill_velocity.weekly_average = skillPointsGained / 4;

  const recentPatternLogs = patterns.learning_log.filter((l) => new Date(l.timestamp) >= fourWeeksAgo);
  metrics.progress.patterns_velocity.weekly_average = recentPatternLogs.length / 4;

  metrics.last_computed = now();
  writeState('metrics.json', metrics);
  return metrics;
}

/**
 * Recompute skills computed values.
 */
export function recomputeSkillsComputed(): Skills {
  const skills = getSkills();

  const levels = Object.values(skills.current).map((s) => s.level);
  const avgLevel = levels.reduce((sum, l) => sum + l, 0) / levels.length;

  // Find strongest and weakest skills
  let strongest: SkillName = 'code_reading_speed';
  let weakest: SkillName = 'code_reading_speed';
  let maxLevel = 0;
  let minLevel = 6;

  for (const name of SKILL_NAMES) {
    const skill = skills.current[name];
    if (skill.level > maxLevel) {
      maxLevel = skill.level;
      strongest = name;
    }
    if (skill.level < minLevel) {
      minLevel = skill.level;
      weakest = name;
    }
  }

  // Determine horizon based on average level
  let horizon: Horizon = 1;
  if (avgLevel >= 4) horizon = 4;
  else if (avgLevel >= 3) horizon = 3;
  else if (avgLevel >= 2) horizon = 2;

  // Calculate velocity (skill points per week)
  const fourWeeksAgo = new Date();
  fourWeeksAgo.setDate(fourWeeksAgo.getDate() - 28);
  const recentChanges = skills.history.filter((h) => new Date(h.timestamp) >= fourWeeksAgo);
  const pointsGained = recentChanges.reduce((sum, h) => sum + Math.max(0, h.new_level - h.previous_level), 0);
  const velocity = pointsGained / 4;

  skills.computed = {
    average_level: Math.round(avgLevel * 100) / 100,
    current_horizon: horizon,
    strongest_skill: strongest,
    weakest_skill: weakest,
    velocity: Math.round(velocity * 100) / 100,
  };

  skills.last_updated = now();
  writeState('skills.json', skills);
  return skills;
}

/**
 * Recompute patterns summary.
 */
export function recomputePatternsSummary(): Patterns {
  const patterns = getPatterns();

  let confident = 0;
  let familiar = 0;
  let encountered = 0;
  let notSeen = 0;

  for (const name of PATTERN_NAMES) {
    const pattern = patterns.patterns[name];
    switch (pattern.status) {
      case 'confident':
        confident++;
        break;
      case 'familiar':
        familiar++;
        break;
      case 'encountered':
        encountered++;
        break;
      case 'not_seen':
        notSeen++;
        break;
    }
  }

  patterns.summary = {
    total_tracked: PATTERN_NAMES.length,
    confident,
    familiar,
    encountered,
    not_seen: notSeen,
  };

  patterns.last_updated = now();
  writeState('patterns.json', patterns);
  return patterns;
}

/**
 * Check milestone achievements.
 */
export function checkMilestones(): { achieved: Milestone[]; pending: Milestone[] } {
  const curriculum = getCurriculum();
  const skills = getSkills();
  const patterns = getPatterns();
  const sessions = getSessionsData();

  const achieved: Milestone[] = [];
  const pending: Milestone[] = [];

  for (const milestone of curriculum.milestones) {
    if (milestone.achieved) {
      achieved.push(milestone);
      continue;
    }

    // Check if milestone criteria is met based on horizon
    let isAchieved = false;

    // Simple horizon-based check
    if (skills.computed.current_horizon >= milestone.horizon) {
      // Additional checks could be added here based on criteria parsing
      isAchieved = true;
    }

    if (isAchieved) {
      milestone.achieved = true;
      milestone.achieved_at = now();
      achieved.push(milestone);
    } else {
      pending.push(milestone);
    }
  }

  // Save if any milestones were achieved
  if (achieved.some((m) => m.achieved_at === now())) {
    curriculum.last_updated = now();
    writeState('curriculum.json', curriculum);
  }

  return { achieved, pending };
}

/**
 * Get current learning horizon.
 */
export function getCurrentHorizon(): Horizon {
  const skills = getSkills();
  return skills.computed.current_horizon;
}

/**
 * Get current and longest streak.
 */
export function getCurrentStreak(): { current: number; longest: number } {
  const sessions = getSessionsData();
  return {
    current: sessions.statistics.current_streak_days,
    longest: sessions.statistics.longest_streak_days,
  };
}

// =============================================================================
// SESSION HELPERS
// =============================================================================

/**
 * Generate a new session ID.
 * Format: session-YYYY-MM-DD-NNN
 */
export function generateSessionId(): string {
  const date = today();
  const sessions = getSessionsData();

  // Find the highest number for today
  const todaySessions = sessions.sessions.filter((s) => s.id.startsWith(`session-${date}`));
  const maxNum = todaySessions.reduce((max, s) => {
    const match = s.id.match(/-(\d{3})$/);
    const num = match ? parseInt(match[1]!, 10) : 0;
    return Math.max(max, num);
  }, 0);

  const nextNum = (maxNum + 1).toString().padStart(3, '0');
  return `session-${date}-${nextNum}`;
}

/**
 * Generate a new quiz ID.
 * Format: quiz-YYYY-MM-DD-NNN
 */
export function generateQuizId(): string {
  const date = today();
  const quizzes = getQuizzes();

  // Find the highest number for today
  const todayQuizzes = quizzes.quizzes.filter((q) => q.id.startsWith(`quiz-${date}`));
  const maxNum = todayQuizzes.reduce((max, q) => {
    const match = q.id.match(/-(\d{3})$/);
    const num = match ? parseInt(match[1]!, 10) : 0;
    return Math.max(max, num);
  }, 0);

  const nextNum = (maxNum + 1).toString().padStart(3, '0');
  return `quiz-${date}-${nextNum}`;
}

/**
 * Start a new session and return context.
 */
export function startSession(type: SessionType): SessionContext {
  const skills = getSkills();

  return {
    id: generateSessionId(),
    type,
    started_at: now(),
    horizon: skills.computed.current_horizon,
  };
}

/**
 * End a session and save it.
 */
export function endSession(context: SessionContext, data: SessionData): Sessions {
  const session: SessionEntry = {
    id: context.id,
    timestamp: context.started_at,
    duration_minutes: data.duration_minutes,
    type: context.type,
    command_used: context.command_used || '/session',
    topic: context.topic || 'General',
    horizon: context.horizon,
    content: data.content,
    skill_changes: data.skill_changes,
    curriculum_step: data.curriculum_step,
    next_recommendation: data.next_recommendation,
  };

  return addSession(session);
}

// =============================================================================
// VIEW GENERATION
// =============================================================================

/**
 * Regenerate markdown views from JSON data.
 */
export function regenerateViews(): void {
  const skills = getSkills();
  const sessions = getSessionsData();
  const patterns = getPatterns();
  const quizzes = getQuizzes();

  // Ensure state directory exists
  if (!fs.existsSync(STATE_DIR)) {
    fs.mkdirSync(STATE_DIR, { recursive: true });
  }

  // Generate SKILLS.md
  const skillsContent = generateSkillsMarkdown(skills);
  fs.writeFileSync(path.join(STATE_DIR, 'SKILLS.md'), skillsContent);

  // Generate SESSION_LOG.md
  const sessionsContent = generateSessionsMarkdown(sessions);
  fs.writeFileSync(path.join(STATE_DIR, 'SESSION_LOG.md'), sessionsContent);

  // Generate PATTERNS_LEARNED.md
  const patternsContent = generatePatternsMarkdown(patterns);
  fs.writeFileSync(path.join(STATE_DIR, 'PATTERNS_LEARNED.md'), patternsContent);

  // Generate QUIZ_HISTORY.md
  const quizzesContent = generateQuizzesMarkdown(quizzes);
  fs.writeFileSync(path.join(STATE_DIR, 'QUIZ_HISTORY.md'), quizzesContent);
}

function generateSkillsMarkdown(skills: Skills): string {
  const lines = [
    '# Skills Assessment',
    '',
    `> Last updated: ${skills.last_updated}`,
    '',
    '## Current Levels',
    '',
    '| Skill | Level | Confidence | Last Assessed |',
    '|-------|-------|------------|---------------|',
  ];

  for (const name of SKILL_NAMES) {
    const skill = skills.current[name];
    const displayName = name.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    lines.push(`| ${displayName} | ${skill.level}/5 | ${skill.confidence}% | ${skill.last_assessed.split('T')[0]} |`);
  }

  lines.push('', '## Computed Metrics', '');
  lines.push(`- **Average Level:** ${skills.computed.average_level}`);
  lines.push(`- **Current Horizon:** ${skills.computed.current_horizon}`);
  lines.push(`- **Strongest:** ${skills.computed.strongest_skill.replace(/_/g, ' ')}`);
  lines.push(`- **Weakest:** ${skills.computed.weakest_skill.replace(/_/g, ' ')}`);
  lines.push(`- **Velocity:** ${skills.computed.velocity} points/week`);

  if (skills.history.length > 0) {
    lines.push('', '## Recent Changes', '');
    const recent = skills.history.slice(-5).reverse();
    for (const change of recent) {
      lines.push(`- **${change.skill}**: ${change.previous_level} → ${change.new_level} (${change.trigger})`);
    }
  }

  return lines.join('\n');
}

function generateSessionsMarkdown(sessions: Sessions): string {
  const lines = [
    '# Session Log',
    '',
    '## Statistics',
    '',
    `- **Total Sessions:** ${sessions.statistics.total_sessions}`,
    `- **Total Time:** ${sessions.statistics.total_duration_minutes} minutes`,
    `- **Current Streak:** ${sessions.statistics.current_streak_days} days`,
    `- **Longest Streak:** ${sessions.statistics.longest_streak_days} days`,
    '',
    '## Recent Sessions',
    '',
  ];

  const recent = sessions.sessions.slice(-10).reverse();
  for (const session of recent) {
    lines.push(`### ${session.id}`);
    lines.push('');
    lines.push(`- **Type:** ${session.type}`);
    lines.push(`- **Topic:** ${session.topic}`);
    lines.push(`- **Duration:** ${session.duration_minutes} min`);
    lines.push(`- **Horizon:** ${session.horizon}`);

    if (session.content.insights.length > 0) {
      lines.push('- **Insights:**');
      for (const insight of session.content.insights) {
        lines.push(`  - ${insight}`);
      }
    }
    lines.push('');
  }

  return lines.join('\n');
}

function generatePatternsMarkdown(patterns: Patterns): string {
  const lines = [
    '# Patterns Learned',
    '',
    `> Last updated: ${patterns.last_updated}`,
    '',
    '## Summary',
    '',
    `- **Total Tracked:** ${patterns.summary.total_tracked}`,
    `- **Confident:** ${patterns.summary.confident}`,
    `- **Familiar:** ${patterns.summary.familiar}`,
    `- **Encountered:** ${patterns.summary.encountered}`,
    `- **Not Seen:** ${patterns.summary.not_seen}`,
    '',
    '## Pattern Status',
    '',
    '| Pattern | Category | Status | Times Practiced |',
    '|---------|----------|--------|-----------------|',
  ];

  for (const name of PATTERN_NAMES) {
    const pattern = patterns.patterns[name];
    const displayName = name.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const statusEmoji =
      pattern.status === 'confident' ? '✅' : pattern.status === 'familiar' ? '📚' : pattern.status === 'encountered' ? '👀' : '❓';
    lines.push(`| ${displayName} | ${pattern.category} | ${statusEmoji} ${pattern.status} | ${pattern.times_practiced} |`);
  }

  return lines.join('\n');
}

function generateQuizzesMarkdown(quizzes: Quizzes): string {
  const lines = [
    '# Quiz History',
    '',
    `> Last updated: ${quizzes.last_updated}`,
    '',
    '## Statistics',
    '',
    `- **Total Quizzes:** ${quizzes.statistics.total_quizzes}`,
    `- **Average Score:** ${quizzes.statistics.average_score.toFixed(1)}%`,
    `- **Best Topic:** ${quizzes.statistics.best_topic || 'N/A'}`,
    `- **Worst Topic:** ${quizzes.statistics.worst_topic || 'N/A'}`,
    '',
    '## Recent Quizzes',
    '',
  ];

  const recent = quizzes.quizzes.slice(-5).reverse();
  for (const quiz of recent) {
    lines.push(`### ${quiz.id}`);
    lines.push('');
    lines.push(`- **Topic:** ${quiz.topic}`);
    lines.push(`- **Score:** ${quiz.score_percent}% (${quiz.correct_count}/${quiz.questions_count})`);
    lines.push(`- **Duration:** ${quiz.duration_seconds}s`);

    if (quiz.weak_areas_identified.length > 0) {
      lines.push(`- **Weak Areas:** ${quiz.weak_areas_identified.join(', ')}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

function getWeekStart(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

// =============================================================================
// CLI COMPATIBILITY FUNCTIONS
// =============================================================================

/**
 * Get a single skill by name.
 */
export function getSkill(name: string): Skill | null {
  const skills = getSkills();
  if (name in skills.current) {
    return skills.current[name as SkillName];
  }
  return null;
}

/**
 * Get list of all skill names.
 */
export function getSkillNames(): SkillName[] {
  return [...SKILL_NAMES];
}

/**
 * Get a single session by index.
 */
export function getSession(index: number): SessionEntry | null {
  const sessions = getSessionsData();
  if (index >= 0 && index < sessions.sessions.length) {
    return sessions.sessions[index] ?? null;
  }
  return null;
}

/**
 * Get a single pattern by name.
 */
export function getPattern(name: string): Pattern | null {
  const patterns = getPatterns();
  if (name in patterns.patterns) {
    return patterns.patterns[name as PatternName];
  }
  return null;
}

/**
 * Get list of all pattern names.
 */
export function getPatternNames(): PatternName[] {
  return [...PATTERN_NAMES];
}

/**
 * Get a curriculum step by ID.
 */
export function getCurriculumStep(id: string): CurriculumStep | null {
  const curriculum = getCurriculum();
  return curriculum.steps.find((s) => s.id === id) ?? null;
}

/**
 * Get streak information (alias for getCurrentStreak with additional data).
 */
export function getStreak(): { current: number; longest: number; lastSession: string | null } {
  const sessions = getSessionsData();
  return {
    current: sessions.statistics.current_streak_days,
    longest: sessions.statistics.longest_streak_days,
    lastSession: sessions.statistics.last_session_date || null,
  };
}

/**
 * Complete a curriculum step (convenience wrapper).
 */
export function completeStep(stepId: string): CurriculumStep {
  const curriculum = updateCurriculumStep(stepId, { status: 'completed' });
  const step = curriculum.steps.find((s) => s.id === stepId);
  if (!step) {
    throw new Error(`Step ${stepId} not found after update`);
  }
  return step;
}

/**
 * Validate a state file against its schema.
 */
export function validateFile(filename: string): ValidationResult {
  const schemaMap: Record<string, SchemaName> = {
    'learner-profile.json': 'learner-profile',
    'skills.json': 'skills',
    'sessions.json': 'sessions',
    'patterns.json': 'patterns',
    'quizzes.json': 'quizzes',
    'curriculum.json': 'curriculum',
    'metrics.json': 'metrics',
  };

  const schemaName = schemaMap[filename];
  if (!schemaName) {
    return { valid: false, errors: [`Unknown file: ${filename}`] };
  }

  const filepath = path.join(DATA_DIR, filename);
  const data = safeReadJson(filepath);
  if (data === null) {
    return { valid: false, errors: [`File not found or invalid: ${filepath}`] };
  }

  return validateAgainstSchema(data, schemaName);
}

/**
 * Create a backup of all state files.
 */
export function createBackup(): string {
  const backupDir = path.join(DATA_DIR, '..', 'backups');
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const backupPath = path.join(backupDir, `backup-${timestamp}`);
  fs.mkdirSync(backupPath, { recursive: true });

  const files = [
    'learner-profile.json',
    'skills.json',
    'sessions.json',
    'patterns.json',
    'quizzes.json',
    'curriculum.json',
    'metrics.json',
  ];

  for (const file of files) {
    const srcPath = path.join(DATA_DIR, file);
    const destPath = path.join(backupPath, file);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
    }
  }

  return backupPath;
}

// =============================================================================
// TYPE RE-EXPORTS FOR CLI
// =============================================================================

export type SkillUpdate = Partial<Skill>;
export type PatternUpdate = Partial<Pattern>;
export type PatternStatus = import('./types.js').PatternStatus;

// =============================================================================
// EXPORTS
// =============================================================================

export {
  // Re-export types for convenience
  type LearnerProfile,
  type Skills,
  type Sessions,
  type Patterns,
  type Quizzes,
  type Curriculum,
  type Metrics,
  type SkillName,
  type PatternName,
  type SessionType,
  type QuizTopic,
  type Horizon,
  type SkillLevel,
  type SessionContext,
  type SessionData,
  type ValidationResult,
} from './types.js';
