# Quiet Check-In

> *No noisy comment threads. No "just checking in" meetings. Just one calm line inside every Jira issue.*

**Quiet Check-In** is a lightweight, asynchronous status panel built natively on **Atlassian Forge** for **Codegeist 2026**. It lives right inside your Jira issues so teammates can answer two questions at a single glance:

1. **What changed since last time?**
2. **What single decision or reply is blocking this?**

---

## What It Does

- **One-Click Status Pills:** Set an issue to `On it`, `Need a hand`, `Blocked`, or `Done` with live color-coded badges.
- **Last-Seen Catch-Up Note:** One plain-English line so the next person doesn't have to scroll through comments or ask for an update.
- **Open Question Field:** Highlight the exact blocker or human reply needed to move forward.
- **Per-Issue Persistence:** Powered by Atlassian **Forge KVS** (`@forge/kvs`), storing state safely per issue key (`checkin:${issueKey}`) with automatic `Updated:` timestamps.
- **Instant Save & Clear:** Update in seconds or wipe cleanly when handing off or closing an issue.

---

## How It Works

```text
Jira Issue Panel (src/frontend/index.jsx)
   │  invoke('getCheckin' / 'saveCheckin' / 'clearCheckin', { issueKey })
   ▼
Forge Resolver (src/resolvers/index.js)
   │  kvs.get / kvs.set / kvs.delete  (`checkin:${issueKey}`)
   ▼
Atlassian Forge KVS (storage:app scope)
```text
Jira Issue Panel (src/frontend/index.jsx)
   │  invoke('getCheckin' / 'saveCheckin' / 'clearCheckin', { issueKey })
   ▼
Forge Resolver (src/resolvers/index.js)
   │  kvs.get / kvs.set / kvs.delete  (`checkin:${issueKey}`)
   ▼
Atlassian Forge KVS (storage:app scope)
```
Tech Stack
Platform: Atlassian Forge (jira:issuePanel)

Frontend: React, @forge/react (UI Kit)

Bridge: @forge/bridge (invoke, view.getContext)

Backend & Storage: @forge/resolver, @forge/kvs

Requirements
See Set up Forge for instructions to get set up with the Forge CLI and an Atlassian developer site.

Quick Start
Install dependencies:

Bash
npm install
Customize the app:

Frontend UI: edit src/frontend/index.jsx.

Backend resolvers: edit src/resolvers/index.js. See Forge resolvers for documentation on resolver functions.

Build and deploy your app:

Bash
forge deploy
Install your app in an Atlassian site:

Bash
forge install --upgrade
(Select Jira and confirm the storage:app scope when prompted.)

Develop locally with tunneling:
Run forge tunnel to proxy invocations locally while developing:

Bash
forge tunnel
Notes
Use the forge deploy command when you want to persist code changes.

Use the forge install command when you want to install the app on a new site (and --upgrade whenever new scopes like storage:app are added).

Once the app is installed on a site, the site picks up the new app changes you deploy without needing to rerun the install command.

Support & Documentation
See developer.atlassian.com/platform/forge/ for documentation and tutorials explaining Forge.

See Get help for how to get help and provide feedback.

Built For
Codegeist 2026 by Reeti Keshari
