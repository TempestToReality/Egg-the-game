# egg

A 2D side-view browser game inspired by CRACK. You work a night shift next to a very large egg: dig, peel and sell what it gives up, keep its aggression down, and don't fall asleep on the job.

Single file, no engine. Autosaves on the device.

## Play

| Where | How |
|---|---|
| **In Claude** | Open the artifact. Multiplayer works here. |
| **Browser** | Open `index.html`, or host the folder anywhere static and "Add to Home Screen" (installable PWA, works offline). |
| **Android** | APK from the Android workflow. |
| **Windows** | Portable `.exe` from the Windows workflow. |

Downloaded builds are single-player. Multiplayer (shared egg, sales, payroll, chat) runs only inside Claude.

## Controls

| | Keyboard | Touch |
|---|---|---|
| Move | WASD / arrows | on-screen arrows |
| Use / interact | E, Space, Enter | tap the highlighted object |
| Change tool | Q | tool bar |
| Chat (multiplayer) | T | Chat button |
| Menu | Esc | Menu button |

## Builds

Push this repo to GitHub, then **Actions → Android / Windows → Run workflow**. Download the file from the run's **Artifacts**. Pushing a tag such as `v0.5.0` also attaches it to a Release.

- The APK is a debug build (landscape, default Capacitor icon). Allow "install unknown apps" to install it.
- Neither workflow has been run yet; expect to fix small things on the first build.

## Files

    index.html            the game
    sw.js, manifest.json  offline + install support
    icons/                icon-256, icon-512, icon-1080
    electron-main.js      Windows wrapper
    capacitor.config.json Android wrapper
    package.json          build dependencies
    .github/workflows/    android.yml, windows.yml
