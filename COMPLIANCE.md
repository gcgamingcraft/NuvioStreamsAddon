# Railway Deployment Compliance

## Overview

NuvioStreamsAddon is a Stremio addon that provides direct HTTP streaming links for movies and TV shows. This document explicitly confirms the nature of the project for deployment compliance purposes.

## Torrent-Free Confirmation

This project does **NOT** use any torrent-related technology. Specifically:

- ❌ No torrent libraries (webtorrent, parse-torrent, torrent-stream, node-torrent, or similar)
- ❌ No magnet link handling or generation
- ❌ No torrent file (.torrent) processing or serving
- ❌ No BitTorrent protocol communication
- ❌ No DHT (Distributed Hash Table) usage
- ❌ No peer-to-peer (P2P) networking of any kind

This is also confirmed in the Stremio manifest (`manifest.json`), which explicitly declares:

```json
"behaviorHints": {
  "p2pNotSupported": true
}
```

## How Streaming Works

All streams are delivered exclusively via:

- **Direct HTTP/HTTPS links** — standard video file URLs served over HTTP
- **HLS streams** — `.m3u8` playlist-based adaptive streaming over HTTP
- **Legitimate third-party streaming APIs** — content is fetched from provider websites using standard HTTP requests

Providers integrated in this addon include VidSrc, VixSrc, MovieBox, Showbox, HDRezka, SoaperTV, and others — all accessed via their public HTTP APIs or web interfaces.

## Actual Dependencies

The following is the complete list of runtime dependencies used by this project (from `package.json`). None are torrent-related:

| Package | Purpose |
|---|---|
| `express` | HTTP web server framework |
| `axios` | HTTP client for API requests |
| `axios-cookiejar-support` | Cookie jar support for axios |
| `cheerio` | HTML parsing and scraping |
| `puppeteer` | Headless browser for JavaScript-rendered pages |
| `jsdom` | DOM parsing for server-side HTML processing |
| `node-fetch` | Fetch API implementation for Node.js |
| `stremio-addon-sdk` | Official Stremio addon framework |
| `ioredis` / `redis` | Redis client for response caching |
| `hls-parser` | HLS (.m3u8) playlist parsing |
| `crypto-js` | Cryptographic utilities for API authentication |
| `tough-cookie` | HTTP cookie management |
| `form-data` | Multipart form data for HTTP requests |
| `cors` | Cross-Origin Resource Sharing middleware |
| `body-parser` | HTTP request body parsing |
| `dotenv` | Environment variable configuration |
| `p-limit` | Concurrency limiting for parallel requests |
| `ttl-cache` | In-memory TTL-based caching |
| `vm2` | Sandboxed JavaScript execution |
| `yargs` | CLI argument parsing |
| `aromanize` | Korean romanization utility |
| `bytes` | Byte string parsing and formatting |
| `fast-levenshtein` | String similarity for title matching |
| `string-similarity` | String similarity scoring |
| `rot13-cipher` | ROT13 encoding utility |

## Railway Acceptable Use Policy

This project complies with Railway's acceptable use policy:

- Serves a legitimate web application (Stremio addon) over HTTP
- Uses only standard outbound HTTP/HTTPS requests to third-party APIs
- Does not facilitate file sharing via P2P or BitTorrent protocols
- Does not store or redistribute copyrighted content — it only resolves and proxies stream URLs
- Operates as a stateless API server with optional Redis caching
