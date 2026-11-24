# egg

A 2D side-view browser game inspired by CRACK: a huge egg, the company's tools, and a shift you'd rather not lose control of. One HTML file, no build step needed to play.

## Play

- **Browser:** open `index.html`, or run the server below and visit its address.
- **Android:** install the APK from the Android workflow (see Builds).
- **Windows:** run the portable `.exe` from the Windows workflow.

Progress autosaves on the device.

## Multiplayer

Players share one room: the egg, sales, sleep events, payroll and carts.

1. Run the relay on any machine that stays on (or deploy the `Dockerfile`):

       node server/server.js

   Needs Node 18+, no installs. Env: `PORT` (default 8080), `GAME` (path to the game file). It also serves the game at `http://<host>:8080`.
2. Everyone opens that address, or in the app goes to **Settings → Connect**, enters a name and `ws://<host>:8080`, then taps **Connect**.
3. Players with the same `?room=name` share a room (max 16). Health check: `/healthz`.

Use `wss://` behind HTTPS when hosting on the internet. Inside Claude, multiplayer works natively and the Connect row is hidden.

## Builds (GitHub Actions)

| Workflow | Output | Run |
|---|---|---|
| `android.yml` | `app-debug.apk` (landscape, debug-signed) | Actions → Android → Run workflow |
| `windows.yml` | portable `.exe` | Actions → Windows → Run workflow |

Download from the run's **Artifacts**. Pushing a tag (`git tag v0.5.0 && git push --tags`) also attaches the files to a Release.

To install the APK, allow "install unknown apps" for your browser or file manager.

## Layout

    index.html            the game
    server/server.js      multiplayer relay (zero dependencies)
    electron-main.js      Windows wrapper
    capacitor.config.json Android wrapper
    .github/workflows/    Android and Windows builds
    Dockerfile            hosts the server
    
