# Grand Plans

My calendar, reimagined as an open-world game map. Every event becomes a **mission** pinned at its real location on a live world map. Dinner with a partner becomes "Meet Jordan" with a one-line brief, and flights become routes across the globe.

**Live site:** https://z-martakis.github.io/grand-plans/

## What it does
- **Live world map.** It opens on a globe and flies into the week. It shows real streets, parks, water and 3D buildings anywhere on Earth, in an original pastel game-map style.
- **Missions from the calendar.** Story missions are filled pins and optional ones are outlined. Each card has a brief, the time, the place and the distance from home.
- **Flights.** They're drawn as great-circle routes from airport to airport, with a plane marker, flight time and arrival time.
- **The Index** (I), with filters for each mission type, search, a day strip and a **date filter**: this week, next week, this month, the next 30 days, the next 3 months, all upcoming, or custom dates.
- **Map, Brief and Progress tabs** (Q and E): a day-by-day mission log, and completion by type plus miles flown.
- **Game-style controls:** Set or remove destination (Enter), add a marker (M), recenter on you (R), a 2D/3D view toggle (V), and a cursor ring that names the street or neighborhood under it.
- **Real places as a secondary layer.** Banks, food, car dealers and golf courses come from OpenStreetMap and have their own toggles.
- **Small touches:** a yellow diamond on unseen missions, an hourglass for missions starting soon, a shaded zone for the mission in progress, and share links that open a single mission.

## How it's built
- Plain HTML, CSS and JavaScript, with no build step. It's hosted on GitHub Pages.
- [MapLibre GL JS](https://maplibre.org/) 5 with globe projection, on [OpenFreeMap](https://openfreemap.org/) vector tiles (OpenMapTiles schema, © OpenStreetMap contributors).
- `mapstyle.js` is the custom map style, `data.js` holds the missions (sample data for now) and `app.js` is the app.
- Built step by step with Claude (Anthropic) as a pair: research, design, code and deployment.

## Roadmap
- Read events from Google Calendar (read only) and turn them into missions automatically.
- Geocode event locations and detect flights from confirmation emails or the event text.

Inspired by open-world game maps. All art, icons and styling are original.
