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
import type { LearnerProfile, Skills, Sessions, Patterns, Quizzes, Curriculum, Metrics, Skill, SkillName, SkillChangeRecord, SessionEntry, SessionType, SessionFilter, SessionContext, SessionData, Pattern, PatternName, PatternLogEntry, QuizEntry, QuizTopic, TopicStats, CurriculumStep, Adaptation, Milestone, Horizon, ValidationResult, SchemaName, ISO8601Timestamp, ISO8601Date } from './types.js';
/**
 * Get current ISO-8601 timestamp.
 */
export declare function now(): ISO8601Timestamp;
/**
 * Get current ISO-8601 date.
 */
export declare function today(): ISO8601Date;
/**
 * Safely read a JSON file with error handling.
 */
export declare function safeReadJson<T>(filepath: string): T | null;
/**
 * Safely write a JSON file with atomic write (write to .tmp then rename).
 */
export declare function safeWriteJson<T>(filepath: string, data: T): boolean;
/**
 * Validate data against a JSON schema.
 */
export declare function validateAgainstSchema<T>(data: T, schemaName: SchemaName): ValidationResult;
/**
 * Get the learner profile.
 */
export declare function getLearnerProfile(): LearnerProfile;
/**
 * Get all skills data.
 */
export declare function getSkills(): Skills;
/**
 * Get sessions with optional filtering.
 */
export declare function getSessions(filter?: SessionFilter): SessionEntry[];
/**
 * Get full sessions data including statistics.
 */
export declare function getSessionsData(): Sessions;
/**
 * Get all patterns data.
 */
export declare function getPatterns(): Patterns;
/**
 * Get all quizzes data.
 */
export declare function getQuizzes(): Quizzes;
/**
 * Get curriculum data.
 */
export declare function getCurriculum(): Curriculum;
/**
 * Get metrics data.
 */
export declare function getMetrics(): Metrics;
/**
 * Update the learner profile with partial updates.
 */
export declare function updateLearnerProfile(updates: Partial<LearnerProfile>): LearnerProfile;
/**
 * Update a specific skill.
 */
export declare function updateSkill(skillName: SkillName, updates: Partial<Skill>): Skills;
/**
 * Add a skill history entry.
 */
export declare function addSkillHistoryEntry(entry: SkillChangeRecord): Skills;
/**
 * Add a new session entry.
 */
export declare function addSession(session: SessionEntry): Sessions;
/**
 * Update a specific pattern.
 */
export declare function updatePattern(patternName: PatternName, updates: Partial<Pattern>): Patterns;
/**
 * Add a pattern learning log entry.
 */
export declare function addPatternLogEntry(entry: PatternLogEntry): Patterns;
/**
 * Add a new quiz entry.
 */
export declare function addQuiz(quiz: QuizEntry): Quizzes;
/**
 * Update quiz topic performance.
 */
export declare function updateQuizTopic(topic: QuizTopic, updates: Partial<TopicStats>): Quizzes;
/**
 * Update a curriculum step.
 */
export declare function updateCurriculumStep(stepId: string, updates: Partial<CurriculumStep>): Curriculum;
/**
 * Add a curriculum adaptation record.
 */
export declare function addCurriculumAdaptation(adaptation: Adaptation): Curriculum;
/**
 * Recompute all metrics from source data.
 */
export declare function recomputeMetrics(): Metrics;
/**
 * Recompute skills computed values.
 */
export declare function recomputeSkillsComputed(): Skills;
/**
 * Recompute patterns summary.
 */
export declare function recomputePatternsSummary(): Patterns;
/**
 * Check milestone achievements.
 */
export declare function checkMilestones(): {
    achieved: Milestone[];
    pending: Milestone[];
};
/**
 * Get current learning horizon.
 */
export declare function getCurrentHorizon(): Horizon;
/**
 * Get current and longest streak.
 */
export declare function getCurrentStreak(): {
    current: number;
    longest: number;
};
/**
 * Generate a new session ID.
 * Format: session-YYYY-MM-DD-NNN
 */
export declare function generateSessionId(): string;
/**
 * Generate a new quiz ID.
 * Format: quiz-YYYY-MM-DD-NNN
 */
export declare function generateQuizId(): string;
/**
 * Start a new session and return context.
 */
export declare function startSession(type: SessionType): SessionContext;
/**
 * End a session and save it.
 */
export declare function endSession(context: SessionContext, data: SessionData): Sessions;
/**
 * Regenerate markdown views from JSON data.
 */
export declare function regenerateViews(): void;
/**
 * Get a single skill by name.
 */
export declare function getSkill(name: string): Skill | null;
/**
 * Get list of all skill names.
 */
export declare function getSkillNames(): SkillName[];
/**
 * Get a single session by index.
 */
export declare function getSession(index: number): SessionEntry | null;
/**
 * Get a single pattern by name.
 */
export declare function getPattern(name: string): Pattern | null;
/**
 * Get list of all pattern names.
 */
export declare function getPatternNames(): PatternName[];
/**
 * Get a curriculum step by ID.
 */
export declare function getCurriculumStep(id: string): CurriculumStep | null;
/**
 * Get streak information (alias for getCurrentStreak with additional data).
 */
export declare function getStreak(): {
    current: number;
    longest: number;
    lastSession: string | null;
};
/**
 * Complete a curriculum step (convenience wrapper).
 */
export declare function completeStep(stepId: string): CurriculumStep;
/**
 * Validate a state file against its schema.
 */
export declare function validateFile(filename: string): ValidationResult;
/**
 * Create a backup of all state files.
 */
export declare function createBackup(): string;
export type SkillUpdate = Partial<Skill>;
export type PatternUpdate = Partial<Pattern>;
export type PatternStatus = import('./types.js').PatternStatus;
export { type LearnerProfile, type Skills, type Sessions, type Patterns, type Quizzes, type Curriculum, type Metrics, type SkillName, type PatternName, type SessionType, type QuizTopic, type Horizon, type SkillLevel, type SessionContext, type SessionData, type ValidationResult, } from './types.js';
//# sourceMappingURL=state-manager.d.ts.map