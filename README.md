# Akamai 1.6x Sensor-Data & Cookie Generator

In 2020, as a teenager, I reverse-engineered Akamai Bot Manager (v1.64–1.65 in this example) and built a full cookie generator with site-specific flows, challenge solving, a Go uTLS server to replicate browser TLS, and an on-demand cookie API. Being able to generate valid Akamai cookies via HTTP requests let my automation tools access protected sites without spinning up a browser.

This repo is just a bare-bones slice of that work without the TLS layer, API, proxies, or collected device fingerprints. It puts two of my messy original scripts (with their October 2020 commit history) next to a recent Claude Code refactor to show how I'd structure the same generator logic today.


*Akamai 1.6x versions are long obsolete, so these scripts won't run against live sites today.*

## Layout

| 2020 original | Refactored | Purpose |
| --- | --- | --- |
| `original-2020/homedepot_sensor.js` | `refactored/sensor_generator.js` | Builds Akamai `sensor_data` payloads |
| `original-2020/homedepot_gens_local.js` | `refactored/cookie_gen.js` | Fetches initial `_abck`, POSTs the sensor payload, checks if returned cookie is valid |

`original-2020/` is the untouched 2020 code with only a few commented-out lines removed (plenty of rough edges from when I was 15, cleaned up in `refactored/`).

## What it does

- **Sensor generator:** Reconstructs the `sensor_data` string Akamai's browser script normally sends. It combines a session's `_abck` cookie, a captured browser fingerprint (screen/window size, user agent, canvas data, and timing benchmarks), and site config, computes Akamai's internal checks, and formats and encodes the final payload.

- **Basic cookie generator:** Requests the site's Akamai script endpoint to grab an initial `_abck` cookie, builds a matching sensor payload for it, POSTs it back, and checks whether the returned `_abck` cookie cleared (no `==` left in the cookie).

## In hindsight

Looking back at the 2020 code, there are plenty of rough shortcuts: `start_ts` stamped once at startup, static `fp` values, and only ever sending the `9,1` fingerprint round, to name just a few.

While the generator passed reliably at scale, I'd handle those dynamically if I were building this today. I've left the logic untouched in the refactor to keep exact parity with the original scripts.

## What changed in the refactor

The 2020 code worked and ran at scale, but it reads like a teenager teaching himself JavaScript in real time. The refactor keeps the logic and the exact output, and fixes the structure:

- **One shared `buildSensor` instead of a copy per site:** The old builder was copy-pasted into a separate script for each site and took 22 positional arguments; now it's a single function that takes a device `profile` and a `target` config, so adding a site is a config entry, not another file.

  ```js
  // before — a near-identical copy in each site's script
  make_sensor(cookie, indexxx, mr, np, rCFP_array, fmh, fmz, ssh, wv, wr, weh, wl, canvas1, canvas2, availWidth, availHeight, width, height, innerHeight, innerWidth, outerWidth, userAgent)

  // after — one shared builder
  buildSensor(cookie, cookieIndex, mr, profile, target)
  ```

- **Explicit state instead of globals:** Replaced the ~40 global variables (`start_ts`, `ke_vel`, etc.) with a single state object under `'use strict'`.
- **Readable payload assembly:** Turned the long concatenated `sensor_data` string into an ordered `[id, value]` list so the field layout is easy to read and diff.
- **Named constants and cleaner helpers:** Pulled hardcoded values (public key, client seed, chrome feature bitmask) into named constants, split the `bmak` math helpers (`jrs`, `cc`, `o9`) into clean functions, and removed dead browser-only code.
- **Cleaner request handling:** In `cookie_gen.js`, deduplicated the request headers, wrapped the `_abck` cookie lookup in a helper, and switched to standard `async/await`.

All original Akamai/`bmak` field names are kept as-is, and the generated output stays identical to the 2020 scripts.

It also cleans out silly "15-year-old teaching himself JS from StackOverflow" quirks from the originals, like returning `new Promise(resolve => resolve('success'))` inside an `async` function, unused `electron`/`mysql` imports, `var thingy`, and `let student = JSON.parse(rawdata)` that was left over from a JSON-parsing tutorial 😆