# Unbound

A free, private habit-breaking app. It starts with lust and works for any habit.
You build a citadel while you quit: every clean day, every urge you ride out and every
quest you finish adds to five towers. A slip resets your streak, but never your towers,
XP or days won.

No account, no tracking, no server. Your progress lives on your own device.

> Unbound is a self-help tool, not treatment. If a habit is harming your work,
> relationships or mood, a qualified therapist can help.

## Put it on your home screen

Open the live site (see "Host it" below), then:

- **iPhone or iPad (Safari):** tap Share, then **Add to Home Screen**.
- **Android (Chrome):** open the menu, then **Install app** or **Add to Home screen**.
  The app also offers an **Add to home screen** button on its *You* tab.
- **Desktop (Chrome or Edge):** click the install icon in the address bar.

Once installed it opens full screen and works offline. Long-press the icon on Android
for an **I feel an urge** shortcut that opens the Urge Lab directly.

## Download it

- **Get the code:** click **Code, Download ZIP** on this repository, or run
  `git clone https://github.com/YOUR-USERNAME/unbound.git`.
- **Run it on your computer:** unzip, then either double-click `index.html`, or serve the
  folder so it can install and work offline:

  ```
  python3 -m http.server 8000
  ```

  and open <http://localhost:8000>.

## Host it for free on GitHub Pages

1. Create a new repository named `unbound` on GitHub and push these files to the `main` branch.
2. In the repository, open **Settings, Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose
   `main` and `/ (root)`, then save.
4. After a minute your app is live at `https://YOUR-USERNAME.github.io/unbound/`.
   Open that address on your phone and add it to your home screen.

All paths are relative, so it works at any address.

## What is inside

| Feature | What it does |
| --- | --- |
| Citadel | Five towers (Body, Mind, Space, Bond, Purpose) that grow as you act. Tap a tower to see what builds it. |
| Urge Lab | A guided ten-minute wave with a before and after score, a breathing orb (calm 4-6 or box breathing) and a live urge curve. Or ground yourself with 5-4-3-2-1. |
| Honest resets | Streak, days won and best run are tracked separately. A slip is logged as information, not failure. |
| Daily quests, focus tower, supply crate | Four quests a day. Pick a focus tower for 50% more XP, then open a crate when you clear the day. |
| Weekly siege | A new boss each Monday. Your actions damage it. |
| Night watch | A four-item evening routine for the hours when most slips happen. |
| Insights | Danger hours, triggers, urge score drops, a 35-day calendar and mood trend. Tap any bar or day for detail. |
| Plan | Your why and vow, if-then plans, a friction checklist, an ally with ready-made messages, your own replacement activities and a journal. |
| Learn | Short field guides on the habit loop, urge surfing, HALT, friction and what is not supported by evidence. |
| Welcome screen | An animated citadel greets you each time you open the app. New users get a Get started button and an install option; returning users see their streak and rank. Tap to skip. |
| Milestone road | Marks at 1, 7, 14, 30, 60 and 90 days, with bonus XP and a celebration. |

Extras: light, dark or automatic theme, discreet mode that hides habit names, optional sound
and vibration (off by default), and support for several habits at once.

## Privacy

- Everything is stored in your browser's `localStorage` on this device only.
- The app makes no network requests except loading two fonts from Google Fonts, which are cached for offline use.
- Use **You, Save a backup file** to export your data and **Restore from a backup file** to move to another phone or
  recover after clearing your browser. Back up now and then, because clearing site data erases your progress.
- The app asks the browser for persistent storage to reduce the chance of automatic clean-up.

## Project layout

```
index.html              page shell
styles.css              all styles (light and dark tokens at the top)
app.js                  the whole app (no build step, no dependencies)
sw.js                   service worker for offline use
manifest.webmanifest    install metadata and the urge shortcut
icons/                  app icons (any, maskable and Apple touch)
```

There is no build step. Edit the files and reload. When you change any file, bump `VERSION` in
`sw.js` so installed copies update; the app shows an "Update ready" message.

## License

MIT, see [LICENSE](LICENSE).
