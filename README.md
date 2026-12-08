# Forge

A personal tracker for diet, bodyweight and lifting, built as a static site for GitHub Pages.
It replaces the old *Training* spreadsheet. (An MCAT study section lived here until December 2026; its logged data is still in storage, just no longer shown.)

- **Today:** a weigh-in, calories and protein against the current phase target (with quick-add meals), the next workout in the rotation, and today's planned lift and calendar events. A new quote and a dithered icon appear each day.
- **Lift:** 3 full-body days a week (A: squat + bench, B: deadlift + press, C: volume), in rotation on any days. Sessions from the old 4-day split stay in history. Tap a set to log reps. Next session's weight follows the progression rule: hit every set and you add weight; stall twice and you drop 10%. Deload weeks (8, 16, 24…) are handled automatically.
- **Weight:** a 7-day average against the cut/reverse/bulk plan, a weekly check, and diet history.
- **Plan:** fits lifts on your lift days around your Google Calendar and writes them to a separate "Forge" calendar.

Data saves on the device first (offline-safe) and syncs through Firebase when you're signed in. See [SETUP.md](SETUP.md).

No build step. To run it locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
