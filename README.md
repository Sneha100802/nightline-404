# Nightline Exchange: a 404 that picks up

**World:** Haunted. **Stack:** plain HTML, CSS and JavaScript. No dependencies, no build step.

## Story
A missing URL is a call that cannot be connected. In a closed night telephone exchange, the visitor patches a cord into switchboard jacks and recovers Mrs. Vale's three-part message. The line was cut years ago; it still rings. A toll ticket stamped PATCHED HOME records the missing address and points to the home circuit she left open.

## Features
- Each URL gets its own stable wiring and ticket number
- Home link works without JavaScript or history; Back appears only when history exists
- Suggests a real page for a close typo (try `/abuot`)
- Essential explanation and home link in English, Hindi and Spanish
- Native buttons, keys 1-9, live announcements, reduced-motion support
- A restrained dark page backdrop with cold light and soft edge shadow; a layered CSS 3D night room with rain, passing cloud shadow, moonlight, an old switchboard, HOME door, swinging lamp and red rotary phone; a six-second opening that can be skipped or replayed; a tactile 3D switchboard with a traveling cord plug and built-in message display; a four-second ticket-printing ending with a second HOME door; motion can be paused
- The homepage and About page share a smaller CSS 3D exchange opening, with direct navigation visible from the first frame. Each page plays its opening on the first visit in a browser tab, then shows the finished scene. Skip, replay, pause and reduced-motion support work on both pages.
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
- **OpenAI Codex:** built the CSS 3D room and camera drift, six-second opening, tactile switchboard presentation and animated ticket ending. Codex added motion controls for these sequences, corrected keyboard focus visibility and translated Home link target sizes, fixed offline route handling in the service worker, then revised the room motion, light, opening ring, page backdrop and story copy. Codex built the homepage and About page openings, shared CSS and motion controls, and ran local HTTP and browser QA.
- **Assets:** no third-party libraries, fonts, images or audio. Uses system fonts, CSS/SVG and the Web Audio API.
