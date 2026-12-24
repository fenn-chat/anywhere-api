# Poke

Connect Poke to your Anywhere map with browser sign-in. You need an existing
Anywhere account. Your phone number and verification code go only into
Anywhere's sign-in page; you do not copy an access key into Poke.

## Connect

1. In Poke, open [poke.com/integrations/new](https://poke.com/integrations/new?name=Anywhere&url=https%3A%2F%2Fapi.anywhere.place%2Fmcp)
   (the link fills the form in). Name: `Anywhere`. MCP Server URL:
   `https://api.anywhere.place/mcp`. Leave **API Key** empty.
2. Choose **Create Integration**. Poke sends you to Anywhere's sign-in.
3. Check that the page says **Connect Anywhere to Poke**. Enter the phone
   number you use in Anywhere, then the verification code. The page returns
   to Poke when verification succeeds.
4. Ask Poke to check the connection with `get_me`.

Only an existing, enabled Anywhere account can connect. If you cancel or
sign-in fails, no new connection is created. Remove the connection in
Anywhere (your agents) or in Poke's integrations.

## Connection settings

| Setting | Value |
|---|---|
| Name | Anywhere |
| MCP URL | `https://api.anywhere.place/mcp` |
| Transport | Streamable HTTP, JSON responses, stateless |
| Protected resource metadata | `https://api.anywhere.place/.well-known/oauth-protected-resource/mcp` |
| OAuth discovery | Automatic from the MCP URL |
| Client identity | `poke`, which Poke is handed when it registers (`https://api.anywhere.place/oauth/register`) |
| Client authentication | `none`; no client secret |
| Authorization | Authorization code with PKCE S256; rotating refresh tokens |
| Scope | `anywhere` |
| Allowed callback | `https://poke.com/api/v1/mcp/callback` |

Poke signs in only as a client the server registered for it (Dynamic Client
Registration, RFC 7591). Anywhere's registration hands Poke, and each other
host it connects, its own client id for its own callbacks; it registers
nobody else and fetches no caller-supplied URL. Poke reads the OAuth
discovery metadata of the URL you enter, then sends you to sign in.

Access tokens last one hour. Refresh tokens rotate and expire after 30 days
of inactivity. These tokens work only at `/mcp`; REST scripts use a
separate personal access key. The single `anywhere` scope includes the existing API's reads and writes; there is no separate
read-only scope.

## With an access key instead

Poke also takes a key: the same MCP Server URL, and a
[personal access key](../README.md#getting-a-token) in **API Key**, which
Poke sends as `Authorization: Bearer`.
