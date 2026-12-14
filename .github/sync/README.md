# Dessn for Cursor

<!-- copy:intro -->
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
<!-- /copy:quotes -->

## Support

- Help: service@dessn.ai (https://www.dessn.com/support)
- Privacy policy: https://www.dessn.com/privacy
- Terms: https://www.dessn.com/terms

## License

MIT. See [LICENSE](LICENSE).
