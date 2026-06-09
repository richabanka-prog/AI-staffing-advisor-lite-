---
name: getContextForStaffingAdvisorLite
description: Load the lightweight business + product context for AI Staffing Advisor (Predictive Analytics). Use when the user types `/getContextForStaffingAdvisorLite`, asks "what is AI Staffing Advisor / Staffing Advisor / Predictive Analytics", asks about the product's intent, problem statement, business value, target users/personas, or what raw data points power it. This is the FAST orientation (business-level "what & why"); for deep code/architecture work use /getPredictiveAnalyticsContext instead.
---

# /getContextForStaffingAdvisorLite — Lightweight Product Context

When this skill is invoked, the user wants to understand **what AI Staffing Advisor (Predictive
Analytics) is, what problem it solves, who it's for, and what data it runs on** — the business and
product picture, not the deep code architecture.

## What to load

Read this file in full via the Read tool:

1. **`staffingAdvisorLite.md`** at the **repo root** (i.e.
   `fe-unified-analytics/staffingAdvisorLite.md`). It is self-contained and sized to fit
   comfortably in context. It blends the official **BRD** (business intent, problem statement,
   capabilities, target roles, impact targets, sourcing flow) with the **verified technical
   surface** (personas, tabs, raw data points, API endpoints).

That's the only required read for this skill.

## After loading

Confirm orientation by stating, in 3–5 bullets:
- The one-line definition (Joveo's Staffing Predictive Analytics engine — fillability + recruiter
  workflow + media delivery in one platform).
- The core problem it solves (shift staffing firms from reactive to proactive on order
  fillability, recruiter capacity, and revenue at risk).
- The 3 personas (`ta_lead` / `manager` / `recruiter`) and how they map to BRD buyer roles.
- The raw data unit (a Job Order + its funnel + recruiter signals) and that predictions
  (Fill Probability, Time-to-Fill, Risk Score) are **ML model output rendered by the FE**.

Then ask what the user wants to do with this context.

## When to escalate to the full context skill

If the user moves from "explain the product" to **touching code** (widgets, apiBuilders,
navigation, persona dispatch, v3.0 work), tell them to run **`/getPredictiveAnalyticsContext`** —
that skill loads the deep architecture docs, v2.1 release report, and in-flight ticket notes.

## Notes / known gaps

- The BRD is the authoritative business source; it's summarized (not duplicated verbatim) in
  `staffingAdvisorLite.md`. Original: Google Doc `1X5AzYtSsK7OX_-8FOFa_fnflTS-HjcYGF1oGGfTAA-8`.
- Two sources are **not yet captured**: Confluence space `EP` folder `5946933250` (needs the
  Atlassian MCP tools, which require a session restart to load), and a large companion Google Doc
  `1TaMsYhQN1BKEIVWkNd5IuVN0-EgrBs7KoxF2LrPPq1w` (~210K chars, only partially accessible). If the
  user makes these available, fold the relevant parts into `staffingAdvisorLite.md`.
- Do NOT make code changes from this skill alone — it is orientation only.
