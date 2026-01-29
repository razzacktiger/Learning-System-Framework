/**
 * Type Definitions for Learning System Framework
 *
 * These types match the JSON schemas defined in learning-data/schemas/
 * Used by the state-manager for type-safe data access.
 */

// =============================================================================
// Common Types
// =============================================================================

/** ISO-8601 formatted timestamp string */
export type ISO8601Timestamp = string;

/** ISO-8601 formatted date string */
export type ISO8601Date = string;

/** Learning horizon (1-4) */
export type Horizon = 1 | 2 | 3 | 4;

/** Skill level from 1 (beginner) to 5 (expert) */
export type SkillLevel = 1 | 2 | 3 | 4 | 5;

/** Confidence percentage (0-100) */
export type ConfidenceScore = number;

/** Percentage score (0-100) */
export type PercentageScore = number;

// =============================================================================
// Learner Profile Types
// =============================================================================

export interface LearnerIdentity {
  name?: string;
  learning_goal: string;
  target_timeline?: string;
}

export interface LearnerBackground {
  primary_language: string;
  experience_years: number;
  familiar_frameworks: string[];
  education?: string;
}

export interface LearnerTags {
  background: string[];
  learning_style: string[];
  challenges: string[];
}

export type SessionLength = 'short' | 'medium' | 'long';
export type LearningPace = 'slow' | 'moderate' | 'fast';

export interface LearnerPreferences {
  session_length: SessionLength;
  pace: LearningPace;
  focus_areas: string[];
}

export interface LearnerProfile {
  $schema: 'learner-profile';
  version: string;
  created_at: ISO8601Timestamp;
  last_updated: ISO8601Timestamp;
  identity: LearnerIdentity;
  background: LearnerBackground;
  tags: LearnerTags;
  preferences: LearnerPreferences;
}

// =============================================================================
// Skills Types
// =============================================================================

export const SKILL_NAMES = [
  'code_reading_speed',
  'js_ts_fluency',
  'pattern_recognition',
  'debugging_intuition',
  'refactoring_ability',
  'architectural_thinking',
  'spec_writing_precision',
] as const;

export type SkillName = (typeof SKILL_NAMES)[number];

export interface Skill {
  level: SkillLevel;
  confidence: ConfidenceScore;
  last_assessed: ISO8601Timestamp;
  evidence: string;
}

export interface CurrentSkills {
  code_reading_speed: Skill;
  js_ts_fluency: Skill;
  pattern_recognition: Skill;
  debugging_intuition: Skill;
  refactoring_ability: Skill;
  architectural_thinking: Skill;
  spec_writing_precision: Skill;
}

export interface SkillChangeRecord {
  timestamp: ISO8601Timestamp;
  skill: SkillName;
  previous_level: SkillLevel;
  new_level: SkillLevel;
  trigger: string;
  session_id: string;
}

export interface SkillsComputed {
  average_level: number;
  current_horizon: Horizon;
  strongest_skill: SkillName;
  weakest_skill: SkillName;
  velocity: number;
}

export interface Skills {
  $schema: 'skills';
  version: string;
  last_updated: ISO8601Timestamp;
  current: CurrentSkills;
  history: SkillChangeRecord[];
  computed: SkillsComputed;
}

// =============================================================================
// Sessions Types
// =============================================================================

export type SessionType = 'assessment' | 'learning' | 'practice' | 'review';

export interface SessionStatistics {
  total_sessions: number;
  total_duration_minutes: number;
  current_streak_days: number;
  longest_streak_days: number;
  last_session_date: ISO8601Date;
  sessions_this_week: number;
  sessions_this_month: number;
}

export interface SessionContent {
  covered: string[];
  insights: string[];
  patterns_encountered: string[];
  mistakes: string[];
}

export interface SessionSkillChange {
  skill: SkillName;
  before: SkillLevel;
  after: SkillLevel;
}

export interface SessionCurriculumStep {
  step_id: string;
  status: 'started' | 'completed' | 'skipped';
}

export interface SessionEntry {
  id: string;
  timestamp: ISO8601Timestamp;
  duration_minutes: number;
  type: SessionType;
  command_used: string;
  topic: string;
  horizon: Horizon;
  content: SessionContent;
  skill_changes: SessionSkillChange[];
  curriculum_step?: SessionCurriculumStep;
  next_recommendation?: string;
}

export interface Sessions {
  $schema: 'sessions';
  version: string;
  statistics: SessionStatistics;
  sessions: SessionEntry[];
}

// =============================================================================
// Patterns Types
// =============================================================================

export type PatternStatus = 'confident' | 'familiar' | 'encountered' | 'not_seen';
export type PatternCategory = 'foundational' | 'structural' | 'behavioral' | 'functional' | 'framework-specific';

export const PATTERN_NAMES = [
  'module_pattern',
  'factory_pattern',
  'singleton_pattern',
  'observer_pattern',
  'adapter_pattern',
  'decorator_pattern',
  'facade_pattern',
  'composite_pattern',
  'strategy_pattern',
  'command_pattern',
  'state_pattern',
  'iterator_pattern',
  'middleware_pattern',
  'higher_order_functions',
  'react_hooks_pattern',
  'dependency_injection',
] as const;

export type PatternName = (typeof PATTERN_NAMES)[number];

export interface Pattern {
  category: PatternCategory;
  status: PatternStatus;
  date_first_seen: ISO8601Timestamp | null;
  date_confident: ISO8601Timestamp | null;
  key_insight: string | null;
  recognition_cue: string | null;
  times_practiced: number;
  last_practiced: ISO8601Timestamp | null;
  related_sessions: string[];
}

export interface PatternCollection {
  module_pattern: Pattern;
  factory_pattern: Pattern;
  singleton_pattern: Pattern;
  observer_pattern: Pattern;
  adapter_pattern: Pattern;
  decorator_pattern: Pattern;
  facade_pattern: Pattern;
  composite_pattern: Pattern;
  strategy_pattern: Pattern;
  command_pattern: Pattern;
  state_pattern: Pattern;
  iterator_pattern: Pattern;
  middleware_pattern: Pattern;
  higher_order_functions: Pattern;
  react_hooks_pattern: Pattern;
  dependency_injection: Pattern;
}

export interface PatternSummary {
  total_tracked: number;
  confident: number;
  familiar: number;
  encountered: number;
  not_seen: number;
}

export type PatternLogEvent = 'first_seen' | 'practiced' | 'mastered';

export interface PatternLogEntry {
  timestamp: ISO8601Timestamp;
  pattern: PatternName;
  event: PatternLogEvent;
  session_id: string;
  notes: string;
}

export interface Patterns {
  $schema: 'patterns';
  version: string;
  last_updated: ISO8601Timestamp;
  summary: PatternSummary;
  patterns: PatternCollection;
  learning_log: PatternLogEntry[];
}

// =============================================================================
// Quizzes Types
// =============================================================================

export const QUIZ_TOPICS = ['patterns', 'code_reading', 'debugging', 'architecture', 'js_ts_syntax'] as const;
export type QuizTopic = (typeof QUIZ_TOPICS)[number];

export type TrendDirection = 'improving' | 'stable' | 'declining';

export interface QuizStatistics {
  total_quizzes: number;
  average_score: PercentageScore;
  best_topic: QuizTopic | null;
  worst_topic: QuizTopic | null;
  improvement_trend: number;
}

export interface TopicStats {
  attempts: number;
  average_score: PercentageScore;
  last_attempt: ISO8601Timestamp | null;
  trend: TrendDirection;
}

export interface TopicPerformance {
  patterns: TopicStats;
  code_reading: TopicStats;
  debugging: TopicStats;
  architecture: TopicStats;
  js_ts_syntax: TopicStats;
}

export interface QuizQuestion {
  question: string;
  correct: boolean;
  time_seconds: number;
}

export interface QuizEntry {
  id: string;
  timestamp: ISO8601Timestamp;
  topic: QuizTopic;
  questions_count: number;
  correct_count: number;
  score_percent: PercentageScore;
  duration_seconds: number;
  session_id: string;
  questions: QuizQuestion[];
  weak_areas_identified: string[];
  follow_up_recommendation: string;
}

export interface SpacedRepetition {
  due_for_review: QuizTopic[];
  next_review_dates: Record<string, ISO8601Date>;
}

export interface Quizzes {
  $schema: 'quizzes';
  version: string;
  last_updated: ISO8601Timestamp;
  statistics: QuizStatistics;
  by_topic: TopicPerformance;
  quizzes: QuizEntry[];
  spaced_repetition: SpacedRepetition;
}

// =============================================================================
// Curriculum Types
// =============================================================================

export type CurriculumStatus = 'not_started' | 'in_progress' | 'completed';
export type StepStatus = 'pending' | 'in_progress' | 'completed' | 'skipped';
export type PathwayType = 'balanced' | 'speed_reader' | 'pattern_master' | 'debugger_focus' | 'architect_track';
export type AdaptationType = 'added_step' | 'removed_step' | 'reordered' | 'accelerated' | 'slowed';

export interface ImmediateFocus {
  skill: string;
  command: string;
  exercise: string;
  goal: string;
}

export interface ShortTermFocus {
  skill: string;
  project: string;
  milestone: string;
}

export interface MediumTermFocus {
  skill: string;
  challenge: string;
  horizon_target: Horizon;
}

export interface FocusAreas {
  immediate: ImmediateFocus;
  short_term: ShortTermFocus;
  medium_term: MediumTermFocus;
}

export interface CurriculumStep {
  id: string;
  order: number;
  title: string;
  description: string;
  why: string;
  how: string;
  success_criteria: string;
  status: StepStatus;
  started_at: ISO8601Timestamp | null;
  completed_at: ISO8601Timestamp | null;
  related_sessions: string[];
  notes: string;
}

export interface Adaptation {
  timestamp: ISO8601Timestamp;
  type: AdaptationType;
  reason: string;
  details: Record<string, unknown>;
}

export interface Milestone {
  name: string;
  horizon: Horizon;
  criteria: string;
  achieved: boolean;
  achieved_at: ISO8601Timestamp | null;
}

export interface Curriculum {
  $schema: 'curriculum';
  version: string;
  created_at: ISO8601Timestamp;
  last_updated: ISO8601Timestamp;
  status: CurriculumStatus;
  current_horizon: Horizon;
  pathway: PathwayType;
  focus: FocusAreas;
  steps: CurriculumStep[];
  adaptations: Adaptation[];
  milestones: Milestone[];
}

// =============================================================================
// Metrics Types
// =============================================================================

export type VelocityTrend = 'accelerating' | 'stable' | 'slowing';
export type InsightType = 'strength' | 'weakness' | 'trend' | 'recommendation';

export interface EngagementMetrics {
  sessions_per_week_avg: number;
  session_duration_avg_minutes: number;
  days_since_last_session: number;
  completion_rate: PercentageScore;
  consistency_score: PercentageScore;
}

export interface HorizonProgress {
  started_at: Horizon;
  current: Horizon;
  horizons_completed: number;
}

export interface VelocityMetric {
  weekly_average: number;
  trend: VelocityTrend;
}

export interface ProgressMetrics {
  days_since_start: number;
  horizon_progress: HorizonProgress;
  skill_velocity: VelocityMetric;
  patterns_velocity: VelocityMetric;
}

export interface Predictions {
  estimated_horizon_2_date: ISO8601Date | null;
  estimated_horizon_3_date: ISO8601Date | null;
  estimated_horizon_4_date: ISO8601Date | null;
  confidence: PercentageScore;
}

export interface Insight {
  type: InsightType;
  message: string;
  data_points: string[];
  generated_at: ISO8601Timestamp;
}

export interface SkillsSnapshot {
  [skillName: string]: SkillLevel;
}

export interface WeeklySnapshot {
  week_start: ISO8601Date;
  sessions_count: number;
  total_duration_minutes: number;
  skills_snapshot: SkillsSnapshot;
  patterns_count: number;
  quiz_average: PercentageScore | null;
}

export interface Metrics {
  $schema: 'metrics';
  version: string;
  last_computed: ISO8601Timestamp;
  engagement: EngagementMetrics;
  progress: ProgressMetrics;
  predictions: Predictions;
  insights: Insight[];
  weekly_snapshots: WeeklySnapshot[];
}

// =============================================================================
// Session Context (Runtime State)
// =============================================================================

export interface SessionContext {
  id: string;
  type: SessionType;
  started_at: ISO8601Timestamp;
  horizon: Horizon;
  command_used?: string;
  topic?: string;
}

export interface SessionData {
  duration_minutes: number;
  content: SessionContent;
  skill_changes: SessionSkillChange[];
  curriculum_step?: SessionCurriculumStep;
  next_recommendation?: string;
}

// =============================================================================
// Filter Types
// =============================================================================

export interface SessionFilter {
  limit?: number;
  type?: SessionType;
}

// =============================================================================
// Validation Types
// =============================================================================

export interface ValidationResult {
  valid: boolean;
  errors?: string[];
}

// =============================================================================
// Schema Names
// =============================================================================

export type SchemaName =
  | 'learner-profile'
  | 'skills'
  | 'sessions'
  | 'patterns'
  | 'quizzes'
  | 'curriculum'
  | 'metrics';
