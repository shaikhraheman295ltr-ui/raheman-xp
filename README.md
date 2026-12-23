# Raheman XP — Shaikh Abdul Raheman Gaffar

[![Live Demo](https://img.shields.io/badge/Live%20Demo-raheman--xp.vercel.app%2Froom-2f80ed?style=for-the-badge)](https://raheman-xp.vercel.app/room)
[![Desktop](https://img.shields.io/badge/Desktop-%2F-8B5CF6?style=for-the-badge)](https://raheman-xp.vercel.app/?desktop)
[![GitHub](https://img.shields.io/badge/GitHub-shaikhraheman295ltr--ui-181717?style=for-the-badge&logo=github)](https://github.com/shaikhraheman295ltr-ui)

**🔗 Live Site: https://raheman-xp.vercel.app/room** (portfolio always starts in the room) · Desktop only: https://raheman-xp.vercel.app/?desktop

A portfolio you walk into. The page opens on a 3D bedroom at dusk; click the old computer and the camera pushes in until the CRT fills the view, where a Windows‑XP‑style desktop holds the résumé, projects, music, games and a guestbook.

![The room](media/snapshots/26-web-moody-lights-low.jpg)

Portfolio of **Shaikh Abdul Raheman Gaffar** — Full‑Stack & Frontend Developer (B.Sc. CS, COCSIT Latur, 2nd year), based in Latur, Maharashtra, India. Open to freelance projects, collaborations, and full‑time opportunities.

## Live links

| Page | URL |
|---|---|
| **Live site (always starts here)** | https://raheman-xp.vercel.app/room |
| Desktop only | https://raheman-xp.vercel.app/?desktop |
| GitHub | https://github.com/shaikhraheman295ltr-ui |
| LinkedIn | https://www.linkedin.com/in/shaikh-a-raheman-6015193a2 |
| Email | shaikhraheman295ltr@gmail.com |

## What's inside

**The room** — a film‑quality Blender (Cycles) render you can move through. Click the computer and a pre‑rendered 48‑frame push‑in carries you to the monitor; the live site runs on the CRT glass. Boombox plays the playlist, posters open full size, the lamp switches off, and about two dozen other objects answer back. An “In a hurry?” panel gives recruiters the summary, CV and top projects instantly.

**The desktop** — XP‑style shell: boot, login, Start menu, taskbar, draggable windows over a grassy voxel hill.

- Résumé viewer, project explorer (23 projects with live demos/code), mail form, notepad, paint, recycle bin
- Music player driven by a Spotify playlist
- Seven original games: Mines, Solitaire, Pinball, Grass Snake, Inbox Zero, Reversi, Headline Rush
- Guestbook, Run box secrets, time‑of‑day (day / sunset / night), admin page

All art, icons, sounds and games are original — a fan homage to the XP design language, not affiliated with Microsoft.

## How the room works

The room is not lit in the browser. Blender renders it from two viewpoints (chair + monitor close‑up); in the browser those pictures are re‑projected onto the real room geometry (a 320 KB Draco mesh) for real parallax, and the move between viewpoints is a pre‑rendered 48‑frame film played behind the live layers so everything stays in register.

## Run it locally

```bash
cd site
node dev/server.mjs        # http://127.0.0.1:7500  (room at /room, admin at /admin)
```

No install step for the front end. Flags: `/?desktop` skips boot/login, `/?open=resume` (or `projects`, `music`, `snake`, …) opens a window directly.

## Tech stack

Three.js r187 (plain ES modules, no bundler) · Blender 5.x/Cycles for the room renders · Node.js serverless API on Vercel · Vercel Blob JSON storage (with local‑disk fallback for dev).

Skills: **Frontend** — React, Next.js, TypeScript, JavaScript, Tailwind, HTML/CSS · **Backend** — Node.js, Express, Python, REST APIs, JWT Auth · **Database** — MongoDB, MySQL, PostgreSQL, Mongoose · **Desktop & AI** — Electron, Claude API, OpenAI · **Tools** — Git, GitHub, VS Code, Postman, Linux, npm.

## Project layout

```
site/            the website (static files + serverless functions in site/api)
  index.html, main.js, world.js, shell.js, wm.js   XP desktop
  apps/          one module per window (resume, projects, music, games, guestbook…)
  room/          the room page (renders, mesh, push-in films)
  api/           serverless functions (site data, contact, Spotify, guestbook, admin)
  admin/         admin page (/admin)
  dev/server.mjs local dev server
room/            Blender build scripts (headless Python) + textures
media/           build snapshots and demo clips
docs/            design notes
```

## Deployment (Vercel)

Deploy the `site/` folder as the project root. Production environment variables: `ADMIN_PASSWORD`, `SESSION_SECRET`, `BLOB_READ_WRITE_TOKEN` (admin + storage); optional `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`. Without Blob the site serves `site/data/site.json`; without mail keys the contact form falls back to mailto.

## Rebuilding the room

Needs Blender 5.x — the scene is fully procedural, no `.blend` file required:

```bash
cd room
python3 gen3.py   # assembles build_room3.py
# then render preview / final / the 48-frame push-in path with Blender headless
```

---

**Shaikh Abdul Raheman Gaffar** · Latur, Maharashtra, India · shaikhraheman295ltr@gmail.com · [GitHub](https://github.com/shaikhraheman295ltr-ui) · [LinkedIn](https://www.linkedin.com/in/shaikh-a-raheman-6015193a2) · **Live: https://raheman-xp.vercel.app/room**
