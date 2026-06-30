# AI Developer Intelligence

A Chrome Extension + Express backend for AI-powered GitHub repository analysis.

## Architecture

```
Chrome Extension (React + TypeScript + Vite + Manifest V3)
        ↓
  Express Backend (Node.js)
        ↓
     MongoDB
```

## Project Structure

```
ai-dev-intelligence/
├── extension/          # Chrome Extension
│   ├── src/
│   │   ├── background/ # Service Worker
│   │   ├── content/    # Content Script (GitHub injection)
│   │   ├── popup/      # Extension Popup
│   │   ├── sidepanel/  # Side Panel UI
│   │   ├── options/    # Options Page
│   │   ├── components/ # Shared React components
│   │   ├── hooks/      # Custom React hooks
│   │   ├── services/   # API service layer
│   │   └── utils/      # Shared utilities & types
│   ├── public/
│   │   ├── manifest.json
│   │   └── icons/
│   └── package.json
└── server/             # Express Backend
    ├── src/
    │   ├── controllers/
    │   ├── routes/
    │   ├── models/
    │   ├── middleware/
    │   ├── config/
    │   ├── services/
    │   └── utils/
    └── package.json
```

## Quick Start

### 1. Backend Server

```bash
cd server
npm install
cp .env.example .env   # edit as needed
npm run dev
```

Server runs at `http://localhost:3000`

**Endpoints:**
- `GET /` → `{ "message": "Server Running" }`
- `GET /health` → `{ "status": "ok", ... }`

> MongoDB must be running locally. Install via [MongoDB Community](https://www.mongodb.com/try/download/community) or use `mongod`.

### 2. Chrome Extension

```bash
cd extension
npm install
npm run build
```

Then in Chrome:
1. Go to `chrome://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked**
4. Select the `extension/dist/` folder

### 3. Development Mode (Extension)

```bash
cd extension
npm run dev   # watches and rebuilds on changes
```

After each rebuild, click the **↺ refresh** icon on the extension card in `chrome://extensions`.

## Features

- **Popup** — Shows current tab URL, server status, Analyze + Open Side Panel buttons
- **Side Panel** — Tabs: Overview · Files · Architecture · Settings
- **Content Script** — Injects a floating "Analyze Repo" button on any GitHub repository page
- **Background Worker** — Handles side panel opening, event logging, tab tracking
- **Settings** — Configurable server URL, connection test

## Tech Stack

| Layer | Stack |
|---|---|
| Extension UI | React 18, TypeScript, Vite 5, TailwindCSS |
| Extension State | Zustand |
| Extension HTTP | Axios |
| Extension Runtime | Manifest V3, Service Worker |
| Backend | Node.js, Express 4, TypeScript |
| Database | MongoDB, Mongoose |
| Security | Helmet, CORS |
| Logging | Morgan |
