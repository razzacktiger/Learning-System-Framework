#!/usr/bin/env node
/**
 * State CLI - Command-line interface for Learning System Framework state operations
 *
 * This CLI wraps the state-manager functions for use in scripts and automation.
 * After any state mutation, it automatically regenerates human-readable views.
 *
 * Usage:
 *   node state-cli.js <command> [options]
 *
 * Examples:
 *   node state-cli.js get-profile
 *   node state-cli.js get-skills
 *   node state-cli.js update-skill js_ts_fluency --level 3 --confidence 0.8
 *   node state-cli.js status
 */
import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";
import * as sm from "./state-manager.js";
// ESM __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// =============================================================================
// Configuration
// =============================================================================
const LIB_DIR = __dirname;
const CORE_DIR = path.join(LIB_DIR, "..");
const CLAUDE_DIR = path.join(CORE_DIR, "..");
const LEARNING_DATA_DIR = path.join(CLAUDE_DIR, "learning-data");
const LEARNING_STATE_DIR = path.join(CLAUDE_DIR, "learning-state");
const BACKUP_DIR = path.join(CLAUDE_DIR, "backups");
// =============================================================================
// ANSI Color Codes (for pretty output)
// =============================================================================
const colors = {
    reset: "\x1b[0m",
    bright: "\x1b[1m",
    dim: "\x1b[2m",
    red: "\x1b[31m",
    green: "\x1b[32m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m",
    magenta: "\x1b[35m",
    cyan: "\x1b[36m",
    white: "\x1b[37m",
    bgRed: "\x1b[41m",
    bgGreen: "\x1b[42m",
    bgYellow: "\x1b[43m",
};
const c = {
    success: (s) => `${colors.green}${s}${colors.reset}`,
    error: (s) => `${colors.red}${s}${colors.reset}`,
    warn: (s) => `${colors.yellow}${s}${colors.reset}`,
    info: (s) => `${colors.cyan}${s}${colors.reset}`,
    bold: (s) => `${colors.bright}${s}${colors.reset}`,
    dim: (s) => `${colors.dim}${s}${colors.reset}`,
    header: (s) => `${colors.bright}${colors.cyan}${s}${colors.reset}`,
    value: (s) => `${colors.magenta}${s}${colors.reset}`,
};
function parseArgs(args) {
    const positional = [];
    const options = {};
    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        if (!arg)
            continue;
        if (arg.startsWith("--")) {
            const key = arg.slice(2);
            const nextArg = args[i + 1];
            if (nextArg && !nextArg.startsWith("--") && !nextArg.startsWith("-")) {
                options[key] = nextArg;
                i++;
            }
            else {
                options[key] = true;
            }
        }
        else if (arg.startsWith("-")) {
            const key = arg.slice(1);
            options[key] = true;
        }
        else {
            positional.push(arg);
        }
    }
    return { positional, options };
}
// =============================================================================
// Output Formatting
// =============================================================================
function formatJson(obj) {
    return JSON.stringify(obj, null, 2);
}
function printTable(headers, rows) {
    // Calculate column widths
    const widths = headers.map((h, i) => {
        const maxDataWidth = Math.max(...rows.map((r) => (r[i] || "").length), 0);
        return Math.max(h.length, maxDataWidth);
    });
    // Print header
    const headerLine = headers.map((h, i) => h.padEnd(widths[i] ?? 0)).join(" │ ");
    const separator = widths.map((w) => "─".repeat(w ?? 0)).join("─┼─");
    console.log(c.bold(headerLine));
    console.log(c.dim(separator));
    // Print rows
    for (const row of rows) {
        const line = row.map((cell, i) => (cell || "").padEnd(widths[i] ?? 0)).join(" │ ");
        console.log(line);
    }
}
function printKeyValue(pairs) {
    const maxKeyLength = Math.max(...pairs.map(([k]) => k.length));
    for (const [key, value] of pairs) {
        const formattedValue = value === null || value === undefined
            ? c.dim("(not set)")
            : typeof value === "object"
                ? JSON.stringify(value)
                : String(value);
        console.log(`${c.bold(key.padEnd(maxKeyLength))} : ${c.value(formattedValue)}`);
    }
}
function getLevelEmoji(level) {
    if (level === null)
        return "⚪";
    if (level >= 4)
        return "🟢";
    if (level >= 3)
        return "🟡";
    if (level >= 2)
        return "🟠";
    return "🔴";
}
function getStatusEmoji(status) {
    switch (status) {
        case "confident": return "✅";
        case "familiar": return "🟡";
        case "encountered": return "🟠";
        case "not_seen": return "⚪";
        case "completed": return "✅";
        case "in_progress": return "🔄";
        case "skipped": return "⏭️";
        case "pending": return "⏳";
        default: return "⚪";
    }
}
// =============================================================================
// View Generation
// =============================================================================
/**
 * Regenerate learning-state/SKILLS.md from skills.json
 */
function generateSkillsMarkdown() {
    const skills = sm.getSkills();
    const lines = [
        "# Skills Assessment",
        "",
        "> **Auto-generated from `learning-data/skills.json`**",
        "",
        "## Current Skill Levels",
        "",
        "| Skill | Level | Confidence | Last Assessed |",
        "|-------|-------|------------|---------------|",
    ];
    for (const [name, skillData] of Object.entries(skills.current)) {
        const skill = skillData;
        const levelStr = skill.level !== null ? `${getLevelEmoji(skill.level)} ${skill.level}/5` : "Not assessed";
        const confStr = skill.confidence !== null ? `${Math.round(skill.confidence * 100)}%` : "-";
        const dateStr = skill.last_assessed || "-";
        lines.push(`| ${name} | ${levelStr} | ${confStr} | ${dateStr} |`);
    }
    lines.push("");
    lines.push("## Computed Metrics");
    lines.push("");
    lines.push("| Metric | Value |");
    lines.push("|--------|-------|");
    lines.push(`| Average Level | ${skills.computed.average_level ?? "-"} |`);
    lines.push(`| Current Horizon | ${skills.computed.current_horizon ?? "-"} |`);
    lines.push(`| Strongest Skill | ${skills.computed.strongest_skill ?? "-"} |`);
    lines.push(`| Weakest Skill | ${skills.computed.weakest_skill ?? "-"} |`);
    lines.push(`| Velocity | ${skills.computed.velocity ?? "-"} |`);
    lines.push("");
    lines.push("---");
    lines.push("");
    lines.push("_Last updated: " + (skills.last_updated || "Never") + "_");
    return lines.join("\n") + "\n";
}
/**
 * Regenerate learning-state/PATTERNS_LEARNED.md from patterns.json
 */
function generatePatternsMarkdown() {
    const patterns = sm.getPatterns();
    const lines = [
        "# Pattern Mastery",
        "",
        "> **Auto-generated from `learning-data/patterns.json`**",
        "",
        "## Summary",
        "",
        `- **Total Tracked:** ${patterns.summary.total_tracked}`,
        `- **Confident:** ${patterns.summary.confident}`,
        `- **Familiar:** ${patterns.summary.familiar}`,
        `- **Encountered:** ${patterns.summary.encountered}`,
        `- **Not Seen:** ${patterns.summary.not_seen}`,
        "",
        "## Pattern Status",
        "",
        "| Pattern | Category | Status | Times Practiced |",
        "|---------|----------|--------|-----------------|",
    ];
    for (const [name, patternData] of Object.entries(patterns.patterns)) {
        const pattern = patternData;
        lines.push(`| ${name} | ${pattern.category} | ${getStatusEmoji(pattern.status)} ${pattern.status} | ${pattern.times_practiced} |`);
    }
    lines.push("");
    lines.push("---");
    lines.push("");
    lines.push("_Last updated: " + (patterns.last_updated || "Never") + "_");
    return lines.join("\n") + "\n";
}
/**
 * Regenerate learning-state/SESSION_LOG.md from sessions.json
 */
function generateSessionLogMarkdown() {
    const sessionsData = sm.getSessionsData();
    const lines = [
        "# Session Log",
        "",
        "> **Auto-generated from `learning-data/sessions.json`**",
        "",
        "## Statistics",
        "",
        "| Metric | Value |",
        "|--------|-------|",
        `| Total Sessions | ${sessionsData.statistics.total_sessions} |`,
        `| Total Duration | ${sessionsData.statistics.total_duration_minutes} minutes |`,
        `| Current Streak | ${sessionsData.statistics.current_streak_days} days |`,
        `| Longest Streak | ${sessionsData.statistics.longest_streak_days} days |`,
        `| Last Session | ${sessionsData.statistics.last_session_date || "Never"} |`,
        `| Sessions This Week | ${sessionsData.statistics.sessions_this_week} |`,
        `| Sessions This Month | ${sessionsData.statistics.sessions_this_month} |`,
        "",
    ];
    if (sessionsData.sessions.length > 0) {
        lines.push("## Recent Sessions");
        lines.push("");
        lines.push("| Date | Type | Duration | Command |");
        lines.push("|------|------|----------|---------|");
        const recentSessions = sessionsData.sessions.slice(-10).reverse();
        for (const session of recentSessions) {
            const s = session;
            lines.push(`| ${s.timestamp?.split('T')[0] || s.date || "-"} | ${s.type} | ${s.duration_minutes}m | ${s.command_used || s.command || "-"} |`);
        }
    }
    else {
        lines.push("_No sessions recorded yet._");
    }
    lines.push("");
    lines.push("---");
    lines.push("");
    lines.push("_Updated after each learning session._");
    return lines.join("\n") + "\n";
}
/**
 * Regenerate learning-state/QUIZ_HISTORY.md from quizzes.json
 */
function generateQuizHistoryMarkdown() {
    const quizzes = sm.getQuizzes();
    const lines = [
        "# Quiz History",
        "",
        "> **Auto-generated from `learning-data/quizzes.json`**",
        "",
        "## Statistics",
        "",
        "| Metric | Value |",
        "|--------|-------|",
        `| Total Quizzes | ${quizzes.statistics.total_quizzes} |`,
        `| Average Score | ${quizzes.statistics.average_score ?? "-"} |`,
        `| Best Topic | ${quizzes.statistics.best_topic ?? "-"} |`,
        `| Worst Topic | ${quizzes.statistics.worst_topic ?? "-"} |`,
        `| Improvement Trend | ${quizzes.statistics.improvement_trend ?? "-"} |`,
        "",
        "## By Topic",
        "",
        "| Topic | Attempts | Avg Score | Trend |",
        "|-------|----------|-----------|-------|",
    ];
    for (const [topic, topicData] of Object.entries(quizzes.by_topic)) {
        const data = topicData;
        lines.push(`| ${topic} | ${data.attempts} | ${data.average_score ?? "-"} | ${data.trend ?? "-"} |`);
    }
    if (quizzes.quizzes.length > 0) {
        lines.push("");
        lines.push("## Recent Quizzes");
        lines.push("");
        lines.push("| Date | Topic | Score | Questions |");
        lines.push("|------|-------|-------|-----------|");
        const recentQuizzes = quizzes.quizzes.slice(-10).reverse();
        for (const quiz of recentQuizzes) {
            lines.push(`| ${quiz.timestamp?.split('T')[0] || "-"} | ${quiz.topic} | ${quiz.score_percent}% | ${quiz.questions_count} |`);
        }
    }
    lines.push("");
    lines.push("---");
    lines.push("");
    lines.push("_Last updated: " + (quizzes.last_updated || "Never") + "_");
    return lines.join("\n") + "\n";
}
/**
 * Regenerate all human-readable view files from JSON state
 */
function regenerateViews() {
    // Ensure directory exists
    if (!fs.existsSync(LEARNING_STATE_DIR)) {
        fs.mkdirSync(LEARNING_STATE_DIR, { recursive: true });
    }
    // Generate SKILLS.md
    const skillsMd = generateSkillsMarkdown();
    fs.writeFileSync(path.join(LEARNING_STATE_DIR, "SKILLS.md"), skillsMd);
    console.log(c.success("✓") + " Regenerated learning-state/SKILLS.md");
    // Generate PATTERNS_LEARNED.md
    const patternsMd = generatePatternsMarkdown();
    fs.writeFileSync(path.join(LEARNING_STATE_DIR, "PATTERNS_LEARNED.md"), patternsMd);
    console.log(c.success("✓") + " Regenerated learning-state/PATTERNS_LEARNED.md");
    // Generate SESSION_LOG.md
    const sessionsMd = generateSessionLogMarkdown();
    fs.writeFileSync(path.join(LEARNING_STATE_DIR, "SESSION_LOG.md"), sessionsMd);
    console.log(c.success("✓") + " Regenerated learning-state/SESSION_LOG.md");
    // Generate QUIZ_HISTORY.md
    const quizzesMd = generateQuizHistoryMarkdown();
    fs.writeFileSync(path.join(LEARNING_STATE_DIR, "QUIZ_HISTORY.md"), quizzesMd);
    console.log(c.success("✓") + " Regenerated learning-state/QUIZ_HISTORY.md");
}
// =============================================================================
// Help Text
// =============================================================================
function printHelp() {
    console.log(`
${c.header("Learning System Framework - State CLI")}

${c.bold("Usage:")} node state-cli.js <command> [options]

${c.header("=== QUERY COMMANDS ===")}

  ${c.bold("get-profile")}              Show learner profile
  ${c.bold("get-skills")}               Show all skills with levels
  ${c.bold("get-skill")} <name>         Show specific skill details
  ${c.bold("get-sessions")} [--limit N] List recent sessions
  ${c.bold("get-session")} <id>         Show specific session by index
  ${c.bold("get-patterns")}             Show pattern mastery summary
  ${c.bold("get-pattern")} <name>       Show specific pattern details
  ${c.bold("get-quizzes")} [--limit N]  List recent quizzes
  ${c.bold("get-curriculum")}           Show curriculum status
  ${c.bold("get-step")} <id>            Show specific curriculum step
  ${c.bold("get-metrics")}              Show computed metrics
  ${c.bold("get-horizon")}              Show current horizon (1-4)
  ${c.bold("get-streak")}               Show current/longest streak

${c.header("=== UPDATE COMMANDS ===")}

  ${c.bold("update-skill")} <name> --level N [--confidence N]
                           Update a skill's level (1-5) and confidence (0-1)
  ${c.bold("complete-step")} <step-id>  Mark a curriculum step as completed
  ${c.bold("update-pattern")} <name> --status <status>
                           Update pattern status (not_seen|encountered|familiar|confident)
  ${c.bold("add-session")} --type <type> --duration N --command <cmd>
                           Record a new learning session

${c.header("=== UTILITY COMMANDS ===")}

  ${c.bold("recompute-metrics")}        Recalculate all metrics from data
  ${c.bold("regenerate-views")}         Regenerate markdown views from JSON
  ${c.bold("validate-all")}             Validate all JSON against schemas
  ${c.bold("validate")} <file>          Validate specific file against schema
  ${c.bold("backup")}                   Create timestamped backup of all state
  ${c.bold("status")}                   Quick status overview

${c.header("=== EXAMPLES ===")}

  node state-cli.js get-profile
  node state-cli.js get-skills
  node state-cli.js get-skill js_ts_fluency
  node state-cli.js update-skill js_ts_fluency --level 3 --confidence 0.8
  node state-cli.js get-sessions --limit 5
  node state-cli.js update-pattern factory_pattern --status familiar
  node state-cli.js add-session --type examine --duration 30 --command "/examine"
  node state-cli.js status

${c.dim("Add --help to any command for detailed usage information.")}
`);
}
function printCommandHelp(command) {
    const helpTexts = {
        "get-profile": `
${c.bold("get-profile")} - Show learner profile

${c.bold("Usage:")} node state-cli.js get-profile

Displays the complete learner profile including:
  - Identity (name, learning goal, timeline)
  - Background (languages, experience, frameworks)
  - Tags (background, learning style, challenges)
  - Preferences (session length, pace, focus areas)
`,
        "get-skills": `
${c.bold("get-skills")} - Show all skills with levels

${c.bold("Usage:")} node state-cli.js get-skills [--json]

Options:
  --json    Output raw JSON instead of formatted table

Displays all tracked skills with their current levels and confidence scores.
`,
        "get-skill": `
${c.bold("get-skill")} - Show specific skill details

${c.bold("Usage:")} node state-cli.js get-skill <skill-name>

Arguments:
  skill-name    One of: code_reading_speed, js_ts_fluency, pattern_recognition,
                debugging_intuition, refactoring_ability, architectural_thinking,
                spec_writing_precision

Shows detailed information about a specific skill including history and evidence.
`,
        "update-skill": `
${c.bold("update-skill")} - Update a skill's level and confidence

${c.bold("Usage:")} node state-cli.js update-skill <skill-name> --level N [--confidence N]

Arguments:
  skill-name    The skill to update

Options:
  --level N       New level (1-5)
  --confidence N  Confidence score (0.0-1.0)
  --evidence STR  Evidence for the assessment

Example:
  node state-cli.js update-skill js_ts_fluency --level 3 --confidence 0.85
`,
        "get-sessions": `
${c.bold("get-sessions")} - List recent sessions

${c.bold("Usage:")} node state-cli.js get-sessions [--limit N]

Options:
  --limit N    Number of sessions to show (default: 10)
  --json       Output raw JSON

Shows recent learning sessions with date, type, duration, and command.
`,
        "add-session": `
${c.bold("add-session")} - Record a new learning session

${c.bold("Usage:")} node state-cli.js add-session --type <type> --duration N [--command <cmd>]

Options:
  --type TYPE      Session type (examine, trace, translate, compare, critique,
                   pattern, refactor, spec, write, quiz, debug, progress)
  --duration N     Duration in minutes
  --command CMD    Command used (e.g., "/examine")
  --notes STR      Session notes

Example:
  node state-cli.js add-session --type examine --duration 30 --command "/examine"
`,
        "update-pattern": `
${c.bold("update-pattern")} - Update pattern status

${c.bold("Usage:")} node state-cli.js update-pattern <pattern-name> --status <status>

Arguments:
  pattern-name    The pattern to update

Options:
  --status STATUS    New status: not_seen, encountered, familiar, confident
  --insight STR      Key insight about the pattern
  --cue STR          Recognition cue

Example:
  node state-cli.js update-pattern factory_pattern --status familiar
`,
        "status": `
${c.bold("status")} - Quick status overview

${c.bold("Usage:")} node state-cli.js status

Shows a quick overview including:
  - Current horizon
  - Active streak
  - Recent sessions
  - Skill summary
  - Pattern progress
`,
    };
    if (helpTexts[command]) {
        console.log(helpTexts[command]);
    }
    else {
        console.log(`No detailed help available for '${command}'. Use --help for general usage.`);
    }
}
// =============================================================================
// Command Handlers
// =============================================================================
const commands = {
    // === QUERY COMMANDS ===
    "get-profile": ({ options }) => {
        if (options.help) {
            printCommandHelp("get-profile");
            return;
        }
        const profile = sm.getLearnerProfile();
        if (options.json) {
            console.log(formatJson(profile));
        }
        else {
            console.log(c.header("\n📋 Learner Profile\n"));
            console.log(c.bold("Identity:"));
            printKeyValue([
                ["Name", profile.identity.name],
                ["Learning Goal", profile.identity.learning_goal],
                ["Timeline", profile.identity.target_timeline],
            ]);
            console.log(c.bold("\nBackground:"));
            printKeyValue([
                ["Primary Language", profile.background.primary_language],
                ["Experience", profile.background.experience_years ? `${profile.background.experience_years} years` : null],
                ["Frameworks", profile.background.familiar_frameworks.join(", ") || null],
                ["Education", profile.background.education],
            ]);
            console.log(c.bold("\nPreferences:"));
            printKeyValue([
                ["Session Length", profile.preferences.session_length],
                ["Pace", profile.preferences.pace],
                ["Focus Areas", profile.preferences.focus_areas.join(", ") || null],
            ]);
            console.log(c.bold("\nStatus:"), c.dim(profile._meta?.status || "unknown"));
        }
    },
    "get-skills": ({ options }) => {
        if (options.help) {
            printCommandHelp("get-skills");
            return;
        }
        const skills = sm.getSkills();
        if (options.json) {
            console.log(formatJson(skills));
        }
        else {
            console.log(c.header("\n📊 Skills Overview\n"));
            const headers = ["Skill", "Level", "Confidence", "Last Assessed"];
            const rows = Object.entries(skills.current).map(([name, skillData]) => {
                const skill = skillData;
                return [
                    name,
                    skill.level !== null ? `${getLevelEmoji(skill.level)} ${skill.level}/5` : c.dim("—"),
                    skill.confidence !== null ? `${Math.round(skill.confidence * 100)}%` : c.dim("—"),
                    skill.last_assessed || c.dim("—"),
                ];
            });
            printTable(headers, rows);
            console.log(c.bold("\nComputed Metrics:"));
            printKeyValue([
                ["Average Level", skills.computed.average_level],
                ["Current Horizon", skills.computed.current_horizon],
                ["Strongest", skills.computed.strongest_skill],
                ["Weakest", skills.computed.weakest_skill],
            ]);
        }
    },
    "get-skill": ({ positional, options }) => {
        if (options.help || positional.length === 0) {
            printCommandHelp("get-skill");
            return;
        }
        const name = positional[0];
        const skill = sm.getSkill(name);
        if (!skill) {
            console.error(c.error(`Error: Skill '${name}' not found`));
            console.log(c.dim("Available skills: " + sm.getSkillNames().join(", ")));
            process.exit(1);
        }
        if (options.json) {
            console.log(formatJson(skill));
        }
        else {
            console.log(c.header(`\n📊 Skill: ${name}\n`));
            printKeyValue([
                ["Level", skill.level !== null ? `${getLevelEmoji(skill.level)} ${skill.level}/5` : null],
                ["Confidence", skill.confidence !== null ? `${Math.round(skill.confidence * 100)}%` : null],
                ["Last Assessed", skill.last_assessed],
                ["Evidence", skill.evidence],
            ]);
        }
    },
    "get-sessions": ({ options }) => {
        if (options.help) {
            printCommandHelp("get-sessions");
            return;
        }
        const sessionsData = sm.getSessionsData();
        const limit = options.limit ? parseInt(String(options.limit), 10) : 10;
        if (options.json) {
            console.log(formatJson(sessionsData.sessions.slice(-limit)));
        }
        else {
            console.log(c.header("\n📅 Recent Sessions\n"));
            console.log(c.bold("Statistics:"));
            printKeyValue([
                ["Total Sessions", sessionsData.statistics.total_sessions],
                ["Total Duration", `${sessionsData.statistics.total_duration_minutes} minutes`],
                ["Current Streak", `${sessionsData.statistics.current_streak_days} days`],
                ["Longest Streak", `${sessionsData.statistics.longest_streak_days} days`],
            ]);
            if (sessionsData.sessions.length > 0) {
                console.log(c.bold("\nRecent:"));
                const headers = ["#", "Date", "Type", "Duration", "Command"];
                const recentSessions = sessionsData.sessions.slice(-limit).reverse();
                const rows = recentSessions.map((s, i) => [
                    String(sessionsData.sessions.length - i),
                    s.timestamp?.split('T')[0] || s.date || "—",
                    s.type,
                    `${s.duration_minutes}m`,
                    s.command_used || s.command || c.dim("—"),
                ]);
                printTable(headers, rows);
            }
            else {
                console.log(c.dim("\nNo sessions recorded yet."));
            }
        }
    },
    "get-session": ({ positional, options }) => {
        if (options.help || positional.length === 0) {
            console.log("Usage: get-session <index>");
            return;
        }
        const indexStr = positional[0];
        if (!indexStr) {
            console.error(c.error("Error: Session index required"));
            process.exit(1);
        }
        const index = parseInt(indexStr, 10) - 1;
        const session = sm.getSession(index);
        if (!session) {
            console.error(c.error(`Error: Session #${index + 1} not found`));
            process.exit(1);
        }
        console.log(formatJson(session));
    },
    "get-patterns": ({ options }) => {
        if (options.help) {
            printCommandHelp("get-patterns");
            return;
        }
        const patterns = sm.getPatterns();
        if (options.json) {
            console.log(formatJson(patterns));
        }
        else {
            console.log(c.header("\n🧩 Pattern Mastery\n"));
            console.log(c.bold("Summary:"));
            printKeyValue([
                ["Total Tracked", patterns.summary.total_tracked],
                ["Confident", patterns.summary.confident],
                ["Familiar", patterns.summary.familiar],
                ["Encountered", patterns.summary.encountered],
                ["Not Seen", patterns.summary.not_seen],
            ]);
            console.log(c.bold("\nPatterns:"));
            const headers = ["Pattern", "Category", "Status", "Practiced"];
            const rows = Object.entries(patterns.patterns).map(([name, pData]) => {
                const p = pData;
                return [
                    name,
                    p.category,
                    `${getStatusEmoji(p.status)} ${p.status}`,
                    String(p.times_practiced),
                ];
            });
            printTable(headers, rows);
        }
    },
    "get-pattern": ({ positional, options }) => {
        if (options.help || positional.length === 0) {
            console.log("Usage: get-pattern <pattern-name>");
            return;
        }
        const name = positional[0];
        const pattern = sm.getPattern(name);
        if (!pattern) {
            console.error(c.error(`Error: Pattern '${name}' not found`));
            console.log(c.dim("Available patterns: " + sm.getPatternNames().join(", ")));
            process.exit(1);
        }
        if (options.json) {
            console.log(formatJson(pattern));
        }
        else {
            console.log(c.header(`\n🧩 Pattern: ${name}\n`));
            printKeyValue([
                ["Category", pattern.category],
                ["Status", `${getStatusEmoji(pattern.status)} ${pattern.status}`],
                ["First Seen", pattern.date_first_seen],
                ["Date Confident", pattern.date_confident],
                ["Key Insight", pattern.key_insight],
                ["Recognition Cue", pattern.recognition_cue],
                ["Times Practiced", pattern.times_practiced],
                ["Last Practiced", pattern.last_practiced],
            ]);
        }
    },
    "get-quizzes": ({ options }) => {
        if (options.help) {
            console.log("Usage: get-quizzes [--limit N]");
            return;
        }
        const quizzes = sm.getQuizzes();
        const limit = options.limit ? parseInt(String(options.limit), 10) : 10;
        if (options.json) {
            console.log(formatJson(quizzes.quizzes.slice(-limit)));
        }
        else {
            console.log(c.header("\n📝 Quiz History\n"));
            console.log(c.bold("Statistics:"));
            printKeyValue([
                ["Total Quizzes", quizzes.statistics.total_quizzes],
                ["Average Score", quizzes.statistics.average_score],
                ["Best Topic", quizzes.statistics.best_topic],
                ["Worst Topic", quizzes.statistics.worst_topic],
            ]);
            if (quizzes.quizzes.length > 0) {
                console.log(c.bold("\nRecent Quizzes:"));
                const headers = ["Date", "Topic", "Score", "Questions"];
                const rows = quizzes.quizzes.slice(-limit).reverse().map((q) => [
                    q.timestamp?.split('T')[0] || q.date || "—",
                    q.topic,
                    `${q.score_percent ?? q.score ?? 0}/${q.questions_count ?? q.total ?? 0}`,
                    String(q.questions_count ?? q.total ?? 0),
                ]);
                printTable(headers, rows);
            }
            else {
                console.log(c.dim("\nNo quizzes recorded yet."));
            }
        }
    },
    "get-curriculum": ({ options }) => {
        if (options.help) {
            console.log("Usage: get-curriculum");
            return;
        }
        const curriculum = sm.getCurriculum();
        if (options.json) {
            console.log(formatJson(curriculum));
        }
        else {
            console.log(c.header("\n📚 Curriculum Status\n"));
            printKeyValue([
                ["Status", curriculum.status],
                ["Current Horizon", curriculum.current_horizon],
                ["Pathway", curriculum.pathway],
            ]);
            console.log(c.bold("\nImmediate Focus:"));
            printKeyValue([
                ["Skill", curriculum.focus.immediate.skill],
                ["Command", curriculum.focus.immediate.command],
                ["Exercise", curriculum.focus.immediate.exercise],
                ["Goal", curriculum.focus.immediate.goal],
            ]);
            console.log(c.bold("\nMilestones:"));
            const headers = ["Milestone", "Horizon", "Achieved"];
            const rows = curriculum.milestones.map((m) => [
                m.name,
                String(m.horizon),
                m.achieved ? c.success("✅ " + (m.achieved_at || "")) : c.dim("Pending"),
            ]);
            printTable(headers, rows);
        }
    },
    "get-step": ({ positional, options }) => {
        if (options.help || positional.length === 0) {
            console.log("Usage: get-step <step-id>");
            return;
        }
        const id = positional[0];
        const step = sm.getCurriculumStep(id);
        if (!step) {
            console.error(c.error(`Error: Step '${id}' not found`));
            process.exit(1);
        }
        console.log(formatJson(step));
    },
    "get-metrics": ({ options }) => {
        if (options.help) {
            console.log("Usage: get-metrics");
            return;
        }
        const metrics = sm.getMetrics();
        if (options.json) {
            console.log(formatJson(metrics));
        }
        else {
            console.log(c.header("\n📈 Learning Metrics\n"));
            console.log(c.bold("Engagement:"));
            printKeyValue([
                ["Sessions/Week Avg", metrics.engagement.sessions_per_week_avg],
                ["Session Duration Avg", metrics.engagement.session_duration_avg_minutes ? `${metrics.engagement.session_duration_avg_minutes}m` : null],
                ["Days Since Last", metrics.engagement.days_since_last_session],
                ["Completion Rate", metrics.engagement.completion_rate ? `${Math.round(metrics.engagement.completion_rate * 100)}%` : null],
                ["Consistency Score", metrics.engagement.consistency_score],
            ]);
            console.log(c.bold("\nProgress:"));
            printKeyValue([
                ["Days Since Start", metrics.progress.days_since_start],
                ["Current Horizon", metrics.progress.horizon_progress.current],
                ["Horizons Completed", metrics.progress.horizon_progress.horizons_completed],
                ["Skill Velocity", metrics.progress.skill_velocity.weekly_average],
            ]);
            if (metrics.insights.length > 0) {
                console.log(c.bold("\nInsights:"));
                for (const insight of metrics.insights) {
                    console.log(`  • ${insight}`);
                }
            }
        }
    },
    "get-horizon": ({ options }) => {
        if (options.help) {
            console.log("Usage: get-horizon");
            return;
        }
        const horizon = sm.getCurrentHorizon();
        console.log(c.header("\n🎯 Current Horizon\n"));
        if (horizon === null) {
            console.log(c.warn("Not yet assessed. Run /session assess to determine your horizon."));
        }
        else {
            const descriptions = [
                "",
                "Foundation - Code Reading & Basic Understanding",
                "Application - Pattern Recognition & Analysis",
                "Fluency - Refactoring & Code Production",
                "Mastery - Architecture & Spec Writing",
            ];
            console.log(`Horizon ${c.bold(String(horizon))}: ${descriptions[horizon]}`);
        }
    },
    "get-streak": ({ options }) => {
        if (options.help) {
            console.log("Usage: get-streak");
            return;
        }
        const streak = sm.getStreak();
        console.log(c.header("\n🔥 Learning Streak\n"));
        printKeyValue([
            ["Current Streak", `${streak.current} days`],
            ["Longest Streak", `${streak.longest} days`],
            ["Last Session", streak.lastSession || "Never"],
        ]);
    },
    // === UPDATE COMMANDS ===
    "update-skill": ({ positional, options }) => {
        if (options.help || positional.length === 0) {
            printCommandHelp("update-skill");
            return;
        }
        const name = positional[0];
        if (!options.level) {
            console.error(c.error("Error: --level is required"));
            process.exit(1);
        }
        const level = parseInt(String(options.level), 10);
        const updates = {
            level,
        };
        if (options.confidence) {
            updates.confidence = parseFloat(String(options.confidence));
        }
        if (options.evidence) {
            updates.evidence = String(options.evidence);
        }
        try {
            const result = sm.updateSkill(name, updates);
            console.log(c.success("✓") + ` Updated skill '${name}'`);
            console.log(formatJson(result));
            regenerateViews();
        }
        catch (error) {
            console.error(c.error(`Error: ${error instanceof Error ? error.message : error}`));
            process.exit(1);
        }
    },
    "complete-step": ({ positional, options }) => {
        if (options.help || positional.length === 0) {
            console.log("Usage: complete-step <step-id>");
            return;
        }
        const stepId = positional[0];
        try {
            const result = sm.completeStep(stepId);
            console.log(c.success("✓") + ` Completed curriculum step '${stepId}'`);
            console.log(formatJson(result));
            regenerateViews();
        }
        catch (error) {
            console.error(c.error(`Error: ${error instanceof Error ? error.message : error}`));
            process.exit(1);
        }
    },
    "update-pattern": ({ positional, options }) => {
        if (options.help || positional.length === 0) {
            printCommandHelp("update-pattern");
            return;
        }
        const name = positional[0];
        if (!options.status) {
            console.error(c.error("Error: --status is required"));
            process.exit(1);
        }
        const updates = {
            status: String(options.status),
        };
        if (options.insight) {
            updates.key_insight = String(options.insight);
        }
        if (options.cue) {
            updates.recognition_cue = String(options.cue);
        }
        try {
            const result = sm.updatePattern(name, updates);
            console.log(c.success("✓") + ` Updated pattern '${name}'`);
            console.log(formatJson(result));
            regenerateViews();
        }
        catch (error) {
            console.error(c.error(`Error: ${error instanceof Error ? error.message : error}`));
            process.exit(1);
        }
    },
    "add-session": ({ options }) => {
        if (options.help) {
            printCommandHelp("add-session");
            return;
        }
        if (!options.type || !options.duration) {
            console.error(c.error("Error: --type and --duration are required"));
            process.exit(1);
        }
        try {
            // Use startSession and endSession for proper session creation
            const sessionType = String(options.type);
            const context = sm.startSession(sessionType);
            context.command_used = options.command ? String(options.command) : undefined;
            const sessionData = {
                duration_minutes: parseInt(String(options.duration), 10),
                content: {
                    covered: [],
                    insights: options.notes ? [String(options.notes)] : [],
                    patterns_encountered: [],
                    mistakes: [],
                },
                skill_changes: [],
                next_recommendation: "",
            };
            const result = sm.endSession(context, sessionData);
            console.log(c.success("✓") + " Added new session");
            console.log(formatJson(result));
            regenerateViews();
        }
        catch (error) {
            console.error(c.error(`Error: ${error instanceof Error ? error.message : error}`));
            process.exit(1);
        }
    },
    // === UTILITY COMMANDS ===
    "recompute-metrics": ({ options }) => {
        if (options.help) {
            console.log("Usage: recompute-metrics");
            return;
        }
        try {
            const metrics = sm.recomputeMetrics();
            console.log(c.success("✓") + " Recomputed all metrics");
            console.log(formatJson(metrics));
            regenerateViews();
        }
        catch (error) {
            console.error(c.error(`Error: ${error instanceof Error ? error.message : error}`));
            process.exit(1);
        }
    },
    "regenerate-views": ({ options }) => {
        if (options.help) {
            console.log("Usage: regenerate-views");
            return;
        }
        try {
            regenerateViews();
            console.log(c.success("\n✓ All views regenerated successfully"));
        }
        catch (error) {
            console.error(c.error(`Error: ${error instanceof Error ? error.message : error}`));
            process.exit(1);
        }
    },
    "validate-all": ({ options }) => {
        if (options.help) {
            console.log("Usage: validate-all");
            return;
        }
        const files = [
            "learner-profile.json",
            "skills.json",
            "sessions.json",
            "patterns.json",
            "curriculum.json",
            "metrics.json",
            "quizzes.json",
        ];
        let allValid = true;
        for (const file of files) {
            try {
                const result = sm.validateFile(file);
                if (result.valid) {
                    console.log(c.success("✓") + ` ${file}`);
                }
                else {
                    console.log(c.error("✗") + ` ${file}: ${result.errors?.join(", ")}`);
                    allValid = false;
                }
            }
            catch (error) {
                console.log(c.error("✗") + ` ${file}: ${error instanceof Error ? error.message : error}`);
                allValid = false;
            }
        }
        if (allValid) {
            console.log(c.success("\n✓ All files valid"));
        }
        else {
            console.log(c.error("\n✗ Validation failed"));
            process.exit(1);
        }
    },
    "validate": ({ positional, options }) => {
        if (options.help || positional.length === 0) {
            console.log("Usage: validate <filename>");
            return;
        }
        const file = positional[0];
        try {
            const result = sm.validateFile(file);
            if (result.valid) {
                console.log(c.success("✓") + ` ${file} is valid`);
            }
            else {
                console.log(c.error("✗") + ` ${file} is invalid:`);
                for (const error of result.errors || []) {
                    console.log(`  • ${error}`);
                }
                process.exit(1);
            }
        }
        catch (error) {
            console.error(c.error(`Error: ${error instanceof Error ? error.message : error}`));
            process.exit(1);
        }
    },
    "backup": ({ options }) => {
        if (options.help) {
            console.log("Usage: backup");
            return;
        }
        try {
            const backupPath = sm.createBackup();
            console.log(c.success("✓") + ` Backup created: ${backupPath}`);
        }
        catch (error) {
            console.error(c.error(`Error: ${error instanceof Error ? error.message : error}`));
            process.exit(1);
        }
    },
    "status": ({ options }) => {
        if (options.help) {
            printCommandHelp("status");
            return;
        }
        console.log(c.header("\n═══════════════════════════════════════"));
        console.log(c.header("  Learning System Framework - Status"));
        console.log(c.header("═══════════════════════════════════════\n"));
        // Horizon
        const horizon = sm.getCurrentHorizon();
        console.log(c.bold("🎯 Horizon: ") + (horizon !== null ? `${horizon}/4` : c.dim("Not assessed")));
        // Streak
        const streak = sm.getStreak();
        console.log(c.bold("🔥 Streak:  ") + `${streak.current} days (best: ${streak.longest})`);
        // Sessions
        const sessionsData = sm.getSessionsData();
        console.log(c.bold("📅 Sessions:") + ` ${sessionsData.statistics.total_sessions} total, ${sessionsData.statistics.sessions_this_week} this week`);
        // Skills summary
        const skills = sm.getSkills();
        const assessedSkills = Object.values(skills.current).filter((s) => s.level !== null).length;
        const totalSkills = Object.keys(skills.current).length;
        console.log(c.bold("📊 Skills:  ") + `${assessedSkills}/${totalSkills} assessed`);
        if (skills.computed.average_level) {
            console.log(c.bold("            ") + `Avg level: ${skills.computed.average_level.toFixed(1)}`);
        }
        // Patterns summary
        const patterns = sm.getPatterns();
        console.log(c.bold("🧩 Patterns:") + ` ${patterns.summary.confident} confident, ${patterns.summary.familiar} familiar, ${patterns.summary.encountered} encountered`);
        // Curriculum
        const curriculum = sm.getCurriculum();
        const completedMilestones = curriculum.milestones.filter((m) => m.achieved).length;
        console.log(c.bold("📚 Progress:") + ` ${completedMilestones}/${curriculum.milestones.length} milestones`);
        // Next focus
        if (curriculum.focus.immediate.skill) {
            console.log(c.bold("\n📌 Next Focus:"));
            console.log(`   Skill: ${curriculum.focus.immediate.skill}`);
            if (curriculum.focus.immediate.command) {
                console.log(`   Command: ${curriculum.focus.immediate.command}`);
            }
        }
        console.log(c.dim("\n─────────────────────────────────────────"));
        console.log(c.dim("Run 'node state-cli.js --help' for commands"));
    },
    // Help commands
    "help": () => printHelp(),
    "--help": () => printHelp(),
    "-h": () => printHelp(),
};
// =============================================================================
// Main
// =============================================================================
function main() {
    const args = process.argv.slice(2);
    if (args.length === 0) {
        printHelp();
        process.exit(0);
    }
    const command = args[0];
    if (!command) {
        printHelp();
        process.exit(0);
    }
    const { positional, options } = parseArgs(args.slice(1));
    // Check for help flag on any command
    if (options.help || options.h) {
        if (command && commands[command] && command !== "help" && command !== "--help") {
            printCommandHelp(command);
        }
        else {
            printHelp();
        }
        process.exit(0);
    }
    // Execute command
    const handler = commands[command];
    if (handler) {
        try {
            handler({ positional, options });
        }
        catch (error) {
            console.error(c.error(`Error: ${error instanceof Error ? error.message : error}`));
            process.exit(1);
        }
    }
    else {
        console.error(c.error(`Unknown command: ${command}`));
        console.log(c.dim(`Run 'node state-cli.js --help' for usage information`));
        console.log(c.dim(`Available commands: ${Object.keys(commands).filter(cmd => !cmd.startsWith("-")).join(", ")}`));
        process.exit(1);
    }
}
main();
//# sourceMappingURL=state-cli.js.map