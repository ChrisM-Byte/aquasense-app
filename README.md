# AquaSense app (Agua Connect)

Demo API for the Agua Connect product team. Planning lives in **ClickUp**; code lives here.
This repo mirrors the ClickUp *Product & Engineering* Space so work reads the same in both tools.

## How ClickUp maps to GitHub

| ClickUp | GitHub |
| --- | --- |
| Space: Product & Engineering | This repository |
| List: Sprint 1 (21/12 - 3/1) | Milestone: Sprint 1 (21 Dec - 3 Jan) |
| List: Roadmap | Milestone: Roadmap |
| Task ID `AGUA-<n>` | Branch, commit and PR title prefix |
| Custom fields (Report Type, Component, Region, Severity, Source, Customer segment, Release, Product Feature, Environment) | Labels: `type:`, `component:`, `region:`, `severity:`, `source:`, `segment:`, `release:`, `feature:`, `env:` |
| Bug Submission Form | Issue template: Bug report |
| New task created in ClickUp | GitHub issue `AGUA-<n>: <task name>`, created by the ClickUp automation and labelled by the *Label issues from ClickUp* workflow |
| Status | Set in ClickUp; GitHub events move it (see below) |

## Workflow

1. Pick up a task in ClickUp (status **ready for dev**). The Agua Delivery Agent adds acceptance criteria and a branch name.
2. Create the branch from the ClickUp task, or name it `AGUA-<n>-short-slug`.
3. Commit with `AGUA-<n>: what changed`.
4. Open a PR titled `AGUA-<n>: ...` and add `Fixes #<issue>` if there is a GitHub issue.
   ClickUp links the PR to the task and comments here with a link back.
5. CI runs `node --test` on every PR.
6. Merge to `main`: the ClickUp task moves to **qa** and the agent posts QA steps and a release note.

ClickUp statuses: backlog → ready for dev → in progress → in code review → qa → ready to release → done.

## Run it

```bash
node server.js     # http://127.0.0.1:3000/health
node --test        # run all tests
```
