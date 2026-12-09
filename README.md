# VOIDBOUND — Phase 1
## Chapter 0: The Last Ordinary Night

A browser visual novel and turn-based RPG set on a rainy night in Kuala Lumpur.
This release ends after the Warden encounter and the platform-ticket cliffhanger.
The story, character art, UI and sound synthesis are original. No game engine,
external assets, backend, npm install or build step is required to play.

## Start locally

Open a terminal in this folder and run:

```sh
python -m http.server 8080
```

Visit http://localhost:8080/ in a desktop browser. Use a local HTTP server rather
than double-clicking index.html; browsers may block module imports on file URLs.

## GitHub Pages

1. Extract the ZIP, create a public GitHub repository, and upload or commit the
   **contents** of the VOIDBOUND folder to its main branch. The repository root
   should contain index.html, style.css and js/. Include .nojekyll if your upload
   method supports hidden files. Do not upload only the ZIP.
2. Open repository Settings → Pages. Under Build and deployment select Deploy
   from a branch, then main and /(root), and save.
3. Use the published HTTPS URL shown under Pages once deployment completes.
   All in-game paths are relative, so a repository-name URL prefix is supported.

## Play and test on Android

Open the Pages URL in Chrome on Android. Test portrait and landscape:
- Tap New Game, then Next to finish the current typing animation or advance to
  the next line. Tap a choice to commit it. Auto and Skip stop at choices and
  before the encounter. The Settings slider at zero disables typewriting.
- Follow the reflection-study branch if you want to start with Echo Lance.
  Alternatively, earn Mary's trust at the window and look for the hidden choice
  at the platform. Its Echo Ring is equipped immediately.
- In the fight, watch for Charging on every third turn. Guard reduces incoming
  damage and refills SP. Rift Pulse helps soften the next enemy attack. First Aid
  works only when injured. Retry on defeat restores your pre-battle state.
- Open Menu → Save game and save to Slot 1. After an enemy turn, reload and
  Continue → Autosave to resume the latest stable turn. Slot 1 should still load
  the earlier manual checkpoint. Do not use a private session for save testing.
- Check text remains separate from the portraits, tap targets are comfortable,
  mute/volume work, and idle animation remains smooth.
- If testing with a local server instead of Pages, use the computer's LAN
  address on the same Wi-Fi, not localhost on the phone.

Audio starts after a user interaction. Saves are local to the browser and site
origin, not cloud-synced. Clearing site data removes them. This is a browser game,
not a native Android app or an offline-installable PWA.

## Source map

```text
VOIDBOUND/
├── .nojekyll
├── index.html
├── style.css
├── package.json
├── README.md
├── js/
│   ├── main.js          # screen controller, dialogue timing, HUD, menus
│   ├── story.js         # dialogue graph, scenes and consequences
│   ├── renderer.js      # scene composition, camera and battle effects
│   ├── characters.js    # layered, animated vector character art
│   ├── combat.js        # turn rules, boss AI and skills
│   ├── progression.js   # stats, training, equipment and awards
│   ├── save.js          # autosave and three manual slots
│   └── audio.js         # synthesized score, ambient and SFX
└── tests/
    ├── core.test.js     # dependency-free game logic checks
    └── browser.py       # optional Chromium integration checks
```

## Run the tests

Run `npm test` inside VOIDBOUND with Node installed. For the optional browser
test, start an HTTP server in the parent directory at port 8080 and run
`python VOIDBOUND/tests/browser.py` with Python Playwright and Chromium
installed. Set CHROMIUM to override the browser executable, or GAME_URL to
test a different server. These test dependencies are not used by the game.
