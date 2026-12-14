# Dessn for Cursor

<!-- copy:intro -->
Dessn is the visual layer for designing and building with your agent. It renders your real app from its own code, with mocked data, so every page and its states (empty, error, a step of a flow) can sit side by side on a canvas your team clicks through and comments on. Your agent shows you the product instead of describing it.

• See what's live: put every page of your app on one board, and click through any of them. On Pro, sync it with prod anytime.
• Map entire journeys: lay out a user flow as a board of real screens, labeled arrows and notes your team can comment on.
• See every state: show a page in its empty, error and edge states, from your app's own routes and mock data.
• See what's drifting: audit screens against your app's own components and tokens, with a note pinned where each one drifts.
• Explore without risk: each variation is a copy of a frame, its own running app, side by side with the original.
• Share it: send a fully interactive prototype for user testing or a custom sales demo.
• Bring it home: take a design back to your repository as a git patch.

[Dessn](https://dessn.ai) is a design canvas where every frame is your real app, running live from its own code. This plugin gives your coding agent Dessn's tools (the Dessn MCP, signed in with your Dessn account) and Dessn's design skills.
<!-- /copy:intro -->

## Install

- **Cursor Marketplace:** open the Marketplace in Cursor, find Dessn and add it.
- **From this repository:** clone it into Cursor's local plugins folder, then restart Cursor (or run **Developer: Reload Window**):
  `git clone https://github.com/dessn-ai/dessn-cursor-plugin ~/.cursor/plugins/local/dessn`
- **Only the tools, no skills:** add `{"mcpServers":{"dessn":{"url":"https://mcp.dessn.ai/mcp"}}}` to `~/.cursor/mcp.json`.

Every other agent, with copy buttons: https://www.dessn.com/mcp

## Sign in

Open **Customize › MCPs** (in older Cursor, **Cursor Settings › Tools & MCP**) and press **Sign In** beside **dessn**.
Your browser opens Dessn: sign in and press **Allow**. You need a Dessn account: signing in makes one, and a new account can start from a starter app.

## Try it

Ask Cursor's agent:

- "Map my app's onboarding flow on Dessn, from first to last page. Show me every page, every state, and clear ways to improve."
- "Show me where the design system is drifting across the app. Recommend how to fix each one."
- "Show me all the pages where our secondary button is used."

Each answer comes with a link to a Dessn page you can open, click through and share.

## What's inside

- **The Dessn MCP** (`.mcp.json`): `https://mcp.dessn.ai/mcp`, signed in with your Dessn account.
- **Skills** (`skills/`): `dessn` (start here), `dessn-design`, `dessn-audit`, `dessn-design-system`, `dessn-flows-plan`,
  `dessn-mocks`, `dessn-history`, `dessn-os-surfaces`, `dessn-sync`, `dessn-git-sync`, `dessn-implement-frame`, `dessn-push`
  and `dessn-claude-design`.

## What it runs and what it reaches

- **Network:** one endpoint, the Dessn MCP at `https://mcp.dessn.ai/mcp`, signed in with OAuth in your browser (PKCE).
  The plugin stores no password or key. Nothing else is downloaded or called.
- **On your computer:** nothing runs. There are no hooks, rules, commands or scripts, only the MCP address and the
  skills' text.

<!-- copy:quotes -->
## What teams say

> “The team and I are really loving Dessn. I feel creative again.”
> Abigail, Product Design Lead, Wispr Flow
<!-- /copy:quotes -->

## Support

- Help: service@dessn.ai (https://www.dessn.com/support)
- Privacy policy: https://www.dessn.com/privacy
- Terms: https://www.dessn.com/terms

## License

MIT. See [LICENSE](LICENSE).
