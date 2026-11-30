# VoiceUp 🗣️

**Empowering Citizens Through Transparent Reporting.**

VoiceUp is a public civic-issue reporting platform: anyone can report a local problem — a pothole, a broken streetlight, an open drain, uncollected garbage — with the exact location, and everyone can see it, track its status, and push it up the public agenda.

**Live app:** https://voice-up.netlify.app

## Voice reporting

VoiceUp includes a built-in voice assistant for citizens who cannot read or write: a floating mic button on every page opens a talking agent that asks each report question out loud, listens to the spoken answers (Hindi, Bhojpuri through the Hindi model, or English), confirms the important details, and files the report automatically. It runs entirely in the browser on the Web Speech API and speech synthesis — no servers, no API keys, no cost.

## Features

- **Report an issue** — title, description, category, urgency, the responsible organization, and location (place name, pincode, GPS coordinates), plus an optional photo link
- **Voice agent** — press-to-talk interviewer that fills the whole report by conversation
- **Public status tracking** — every issue moves through `open → in progress → resolved`, visible to everyone
- **Community signal** — upvotes, comments and view counts; the **Trending** page surfaces what the neighborhood cares about most
- **Map view** — every issue pinned by GPS coordinates
- **Organizations** — issues are tagged to the body responsible (municipal ward, electricity board, etc.)
- **Accounts** — sign in to report, vote and comment

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · Supabase (Postgres + Auth) · TanStack Query · Web Speech API

## Local development

```sh
git clone https://github.com/frhn9204-creator/voice-up.git
cd voice-up
npm i
npm run dev
```

## Roadmap

- 📷 Direct camera photo upload
- 🏛️ Official response timeline per issue
- 📊 Ward-level public dashboards
- 💬 Report via WhatsApp

---

Built by [frhn9204-creator](https://github.com/frhn9204-creator), a Class 11 student from Patna, India.

## Run for evaluation (no keys required)

Install Docker with Compose, clone this repository, and run:

```sh
docker compose up --build -d
```

Open http://localhost:3000. The container serves the VoiceUp application, not the default Nginx page. Client-side routes fall back to index.html. Stop with `docker compose down`. No .env file is required. The Docker build deliberately excludes all .env files.

Without backend settings the main screen, navigation and browser voice UI load. A visible “Backend key not set” notice explains that accounts, live database reports, votes and comments need configuration. Browser speech recognition may need internet, microphone permission and a supported browser. It does not need an application API key.

For optional local backend access, copy .env.example to .env and replace its placeholders with your Supabase project's public URL and publishable/anon key. Run the migrations under supabase in your own project. Never put service-role or other secret keys in VITE_ variables. For a configured container build, explicitly pass public build-time variables through the Docker build configuration; the default evaluation image stays key-free.

## Hackathon provenance

This repository was copied from public-pulse-board, preserving its existing history. Source line count is not evidence that code was written during a particular hackathon. Eligibility for the requirement of about 300 or more original lines written during the event must be supported by the event dates and genuine commits made during those dates. This copy and its deployment setup do not certify that requirement.
