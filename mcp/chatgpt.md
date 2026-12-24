# ChatGPT

**The plugin has no Clubs yet.** It still opens
[the old address](../README.md#the-old-address). For Clubs, use
[Codex](#codex) with an access key: its command line, its IDE extension or the
ChatGPT desktop app.

Install the published Anywhere plugin in ChatGPT and choose **Connect**.
Enter your existing Anywhere phone number and SMS code on Anywhere's
browser sign-in page. Never put that number, code or an access token in the
chat. The plugin uses OAuth and keeps the connection for later chats.

The Anywhere app's ChatGPT setup copies a prompt that opens the exact
published plugin. Its connection link is
[Connect Anywhere](https://chatgpt.com/#settings/Connectors?connector=asdk_app_6ae13ce037f08191832b9b348aa49c42).
After sign-in, call `list_places` to verify access before reporting success.

With a route file or a list of coordinates in the chat, try “Draw this
walk on my map until tomorrow evening and give me its link.” The link
opens the line on your iPhone. [Temporary map lines](../README.md#draw-a-temporary-map-line).

## Location alerts in a Work chat

With the connected Anywhere plugin in a Work chat that supports events, ask
ChatGPT to watch for a confirmed arrival or departure. For example, “Until
this evening, show me our pickup notes when Maya next leaves work.” You can
watch your own visits or those of a friend who currently shares location
with you. A watch can cover one named place or the next change anywhere.

Each watch has a deadline and can fire once or repeat. Manage or stop it in
ChatGPT. Disconnecting the plugin or revoking the connection in Anywhere
stops delivery. The alert includes the transition, its time and limited
place context. Any follow-up instructions stay in the original Work chat.

## A GPT with an action

This page used to say how to make one. OpenAI retired custom GPTs, and their
actions with them, on December 11, 2026.

## A token for Codex and your own app

Choose **Other** in Anywhere's agent picker and **Copy access key**
(`anyw_pat_…`). The published ChatGPT plugin does not need this key. More in
[Getting a token](../README.md#getting-a-token).

## Codex

The Codex CLI, its IDE extension and the ChatGPT desktop app share Codex's
configuration, `~/.codex/config.toml`. Add Anywhere's MCP server with the
token read from your environment (`ANYWHERE_TOKEN`):

```toml
[mcp_servers.anywhere]
url = "https://api.anywhere.place/mcp"
bearer_token_env_var = "ANYWHERE_TOKEN"
```

An app that starts outside your shell (the desktop app) may not see that
variable: give it the header itself instead, with
`http_headers = { "Authorization" = "Bearer anyw_pat_…" }` in place of
`bearer_token_env_var`.

## Your own app on OpenAI's API

An app of your own that calls OpenAI's models gives them Anywhere through the
Responses API's MCP tool: `server_url` `https://api.anywhere.place/mcp`, with
the header `Authorization: Bearer anyw_pat_…` in `headers`. OpenAI's
[MCP guide](https://platform.openai.com/docs/guides/tools-remote-mcp) has
the details.

## Disconnecting

Remove the connection in Anywhere to revoke its access. Disconnecting the
published plugin in ChatGPT revokes that OAuth session. For Codex or your own
app, revoke its separate access key and remove the key from its configuration
too.
