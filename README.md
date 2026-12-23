# L09 Class Exercise: Full-Stack on Cloudflare

A small restaurant that runs in the cloud. The public site shows a menu, and each dish has a button that asks "Does it contain nuts?" The question goes to the chef, a Cloudflare Worker, and the answer appears next to the dish.

**Submitted by:** Noy (working alone)

## Live addresses

| Part | Address |
|---|---|
| Pages (site) | https://shrill-water-f46f.2003noy.workers.dev |
| Worker (chef) | https://chef-kitchen.2003noy.workers.dev/?dish=1 |

The chef knows dishes 1, 2 and 3. Any other request returns a short error in Hebrew.

## How it works

1. The browser loads `site/index.html` from Cloudflare.
2. A click on a button calls the Worker with `?dish=N`.
3. The Worker returns JSON with the dish name, `nuts` (true or false) and a one-line answer.
4. The page shows the answer next to the dish.

The site and the Worker have different addresses, so the Worker sends the header `Access-Control-Allow-Origin: *`. Without it, the browser would block the answer.

The full round trip is drawn in [diagram.md](diagram.md).

## Screenshots

### 1. The site deployed on Cloudflare
![The deployed site in Workers & Pages](screens/6-cloudflare-dashboard.png)

### 2. The chef's JSON answer
![The Worker returns JSON for dish 1](screens/2-chef-json.png)

### 3. The button works on the public site
![The chef's answers shown next to all three dishes](screens/3-button.png)

### 4. The tunnel page, served from my laptop
![The page opened through the tunnel address](screens/4-tunnel-open.png)

### 5. After closing the tunnel
![The error page after the tunnel was closed](screens/5-tunnel-closed.png)

## Tunnel

- **Address I got:** https://websites-load-freelance-since.trycloudflare.com/hello.html
- **When:** 23 December 2026, 16:58 (Israel time)

The page `local/hello.html` was served from my laptop on port 8080. The address was temporary and stopped working when I closed the tunnel.

## One error and how I fixed it

**Error:** on 23 December 2026, while opening a Cloudflare tunnel for the lesson's MCP demo, `cloudflared` could not connect:

```
ERR Failed to dial a quic connection error="failed to dial to edge with quic: timeout: no recent network activity"
ERR Serve tunnel error error="DialContext error: dial tcp 198.41.200.113:7844: i/o timeout"
```

**Cause:** the network blocked outgoing port 7844, first over QUIC (UDP) and then over TCP.

**Fix:** switching the protocol to HTTP/2 was not enough. The tunnel connected after I moved the laptop to a phone hotspot.

## What I would never expose, and why

I would never put my personal files or passwords behind a public tunnel, because anyone who has the link can open what is behind it.

## Repository contents

| Path | What it is |
|---|---|
| `site/index.html` | The public site |
| `worker/worker.js` | The chef |
| `local/hello.html` | The page served from my laptop |
| `diagram.md` | The round trip, as a diagram |
| `screens/` | Screenshots |
| `ai-usage.md` | Which AI agent did what |
