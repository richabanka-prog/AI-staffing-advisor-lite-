---
name: getPredictiveAnalyticsContext
description: Bootstrap full Predictive Analytics (AI Staffing Advisor) v3.0 working context. Use when the user types `/getPredictiveAnalyticsContext`, asks to "load PA context", or starts work on AI Staffing Advisor / Predictive Analytics v3.0 features. Loads the v3.0 context document at repo root, the auto-loaded PA module skill, the v2.1 release report, and the UNIEXP-4389 in-flight ticket notes so the agent is fully oriented before making any code changes.
---

# /getPredictiveAnalyticsContext — Bootstrap PA v3.0 Context

When this skill is invoked, the user is starting a Predictive Analytics (AI Staffing Advisor) v3.0 work session and wants the agent fully briefed before any code is touched.

## What to load (in this order)

Read these files via the Read tool. Read each in full unless noted otherwise. They are sized to fit comfortably in context together.

1. **`PREDICTIVE_ANALYTICS_V3_CONTEXT.md`** at the **repo root** (i.e. `fe-unified-analytics/PREDICTIVE_ANALYTICS_V3_CONTEXT.md`). This is the curated v3.0 brief — read first, it sources everything else and tells you what shipped in v2.1 + what's in-flight for v3.0.

2. **`Overview3.0WidgetRevamp.md`** at the repo root (`fe-unified-analytics/Overview3.0WidgetRevamp.md`). **Canonical reference for all Overview-tab v3.0 work** — covers all 3 personas (Manager, TA Lead, Recruiter), all v3 widgets shipped, all locked decisions, all mock data references, and the reusability pattern for other tabs (Analytics, Insights & Recommendations). When starting any new v3 widget work, read this in full.

3. **`fe-unified-analytics/.claude/CLAUDE.md`** — module-scoped CLAUDE doc (already auto-loaded for this project, but re-skim it if not in context).

4. **`fe-unified-analytics/.claude/skills/predictive-analytics/SKILL.md`** — the long-lived PA module skill with conventions and entry points.

5. **`UNIEXP-4389-CONTEXT.md`** (repo root) — original spec for the in-flight sidebar refactor.

6. **`fe-unified-analytics/v2.1-release-report.md`** — large file (~44KB / 1130 lines). Read the **Table of Contents → Executive Summary → Feature Breakdown → Modified Files** sections only on first pass; skip the granular task list (Epics 1-8 sub-tables) unless the user asks about a specific v2.1 area. Always use `offset` + `limit` when reading.

7. *(Optional, only if user mentions demo)* `fe-unified-analytics/v2.1-leadership-demo.md` and `fe-unified-analytics/v2.1-demo-qa.md`.

## After loading

Confirm orientation by stating:

- The current branch (`jira/UNIEXP-4389`) and what's in-flight on it (UNIEXP-4389 sidebar refactor + v3 widget revamp).
- Which v2.1 pillars are now baseline AND which v3 work has shipped per persona (per `Overview3.0WidgetRevamp.md` §1).
- That you're ready for the v3.0 task — and ask the user which feature/ticket they want to start with.

**For Overview-tab work:** all conventions in `Overview3.0WidgetRevamp.md` §2 (working conventions) and §8 (locked decisions) are non-negotiable. Mock data (§5) must be acknowledged before introducing new mocks.

Do NOT pre-emptively make code changes from this skill alone. The skill's job is to load context; the user's next message dictates the actual work.

## Cross-checks before writing any code

When the user gives the next instruction, before editing always:

1. Verify the file paths still exist (memory can drift — see `~/.claude/projects/.../memory/` MEMORY.md notes).
2. Check the v3.0 context doc's §5 "Working Conventions" and §6 "Where to look first" for the affected area.
3. If the change touches navigation, persona dispatch, widget ID resolution, or table columns, **double-check the corresponding §5 invariant** — these are the spots that regressed in v2.1.

## Companion docs (for reference, do not auto-load)

- `~/.claude/projects/-Users-nishantmishra-Desktop-staffing-advisor-fe-unified-analytics/memory/MEMORY.md` — auto-memory index, already in context.
- v2.1 release report's "Granular Task List with Effort Estimates" — only consult on demand.
