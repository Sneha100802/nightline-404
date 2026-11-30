# Nightline Exchange: a 404 that picks up

**World:** Haunted. **Stack:** plain HTML, CSS and JavaScript. No dependencies, no build step.

## Story
A missing URL is a call nobody can answer. At a closed night telephone exchange, the visitor patches a cord into switchboard jacks, follows the voices, and recovers Mrs. Vale's three-part message (she was the last woman on the switchboard). A toll ticket stamped PATCHED HOME records the address they were looking for. The lost destination stands for every wrong turn: it isn't your fault, and there is always an open line home.

## Features
- Each URL gets its own stable wiring and ticket number
- Home link works without JavaScript or history; Back appears only when history exists
- Suggests a real page for a close typo (try `/abuot`)
- Essential explanation and home link in English, Hindi and Spanish
- Native buttons, keys 1-9, live announcements, reduced-motion support
- Layered CSS 3D night room with a rainy window, old switchboard, HOME door, lamp and red rotary phone; a six-second opening that can be skipped or replayed; a tactile 3D switchboard with a traveling cord plug and built-in message display; a four-second ticket-printing ending with a second HOME door; motion can be paused
- Synthesised sound, off by default, with a visible mute
- Offline fallback after one successful online visit that installs the service worker
- Secret: type `operator`
- Visit count stays in your browser (localStorage); nothing is sent anywhere

## Run locally
    node server.js
Then open http://localhost:3000/deep/lost/page

## 404 routing
`public/404.html` is the static host's not-found page. There are no redirects or SPA rewrites. Netlify and Vercel are configured to publish `public/`. `server.js` mirrors this locally.

    curl -I https://YOUR-SITE/ghost
    curl -I https://YOUR-SITE/deep/lost/page

Host at the domain root: links and the service worker use root paths.

## AI disclosure and credits
- **Claude (Anthropic):** generated the original concept, visual design, on-page copy, code and README, and ran local checks before the 3D room update.
- **OpenAI Codex:** built the CSS 3D room, opening, switchboard presentation and ticket ending, updated camera motion and documentation. Test results are reported with each change.
- **Team contribution:** TODO: describe your own changes, testing and deployment.
- **Assets:** no third-party libraries, fonts, images or audio. Uses system fonts, CSS/SVG and the Web Audio API.
