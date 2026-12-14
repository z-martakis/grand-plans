# Grand Theft Agenda

*Stealing my time back.* **My calendar, reimagined as an open-world game map.** Every event becomes a *mission* pinned where it really happens, on a live map of the real world. Dinner plans become a story mission with a brief, flights become routes across the globe, and the week reads like a game's pause map.

**Live site:** https://z-martakis.github.io/grand-plans/

![Grand Theft Agenda](og.png)

## Try it
- The public site runs on **demo missions** (made-up names and plans, real places and routes).
- Press **?** for the controls, **P** to replay the intro, **Y** for the year in review.
- Click any pin, then **Set destination** to get live routes by car, subway, bike or on foot.

## What it does
- **Live world map.** Opens with a cinematic globe spin and a dive into the city. Real streets, parks, water and 3D buildings anywhere on Earth, in an original pastel game-map style.
- **Google Calendar, read only.** Sign in and your events become missions. Places are geocoded, flights are detected and drawn airport to airport, and everything stays in your browser. A recording mode hides real event names.
- **AI mission writer.** Claude turns "Dinner w/ a friend 8pm" into a mission title and a one-line brief, with strict rules never to use anyone's name. A built-in writer works offline.
- **Flights.** Detected from the event text, chained trip to trip, and optionally verified by flight number (airline, aircraft, terminal, real times).
- **Getting there.** Live traffic and transit from HERE, turn-by-turn steps, and a full tri-state transit map (subway, PATH, LIRR, Metro-North, NJ Transit) built from public GTFS data.
- **Dense, real city.** Restaurants, cafés, bars, gyms, theaters, banks and more from OpenStreetMap, each with its own icon (over 100 original icons).
- **Game touches.** Story and optional missions, a "Mission complete" banner, a progress tab, a yellow diamond for unseen missions, an hourglass for missions starting soon, and keyboard shortcuts for everything.
- **Year in review.** Missions, miles flown, cities, hours of plans, busiest month, mission mix, favorite spot and farthest mission.
- **Works on phones.** Bottom-sheet mission cards and shortcut chips.

![Year in review](docs/year-in-review.png)

## How it was built with AI
I built this in one day by pairing with **Claude** (Anthropic), going step by step: a look-and-feel mockup, a real map, Google Calendar, then polish. I directed the product and design; Claude researched data sources and APIs, wrote and tested the code, fixed what I flagged from screenshots, and deployed each step.

A few things it had to figure out along the way:
- Google's terms don't allow Google route data on a non-Google map, so live routing uses HERE and the "Live" button deep-links to Google Maps.
- Transit lines and stations were built from public GTFS feeds (`tools/build_transit.py`), and airports from OurAirports (`tools/build_airports.py`).
- A flight once parsed as "USA → TPA" ("USA" is a real airport code in North Carolina), which led to stricter airport detection and trip chaining.

## How it's built
- Plain HTML, CSS and JavaScript, no build step, hosted on GitHub Pages.
- [MapLibre GL JS](https://maplibre.org/) 5 with globe projection on [OpenFreeMap](https://openfreemap.org/) vector tiles (© OpenStreetMap contributors).
- `app.js` is the app, `cal.js` reads Google Calendar and writes missions, `live.js` calls HERE, `mapstyle.js` is the map style, `icons.js` the icon set and `data.js` the demo missions.
- Keys in `config.js` are public by design: the HERE key is locked to this domain, and the Google client ID only signs in invited test users. Personal keys (Claude, flight lookup) are pasted into the site and stay in your browser.

## Privacy
Calendar events are read only, never changed, and never leave your browser except to look up places (HERE or OpenStreetMap), flight numbers (if you add a key) and mission text (Claude, only if you turn it on). The public demo uses made-up names.

Inspired by open-world game maps. All art, icons and styling are original, and this project isn't affiliated with any game or studio.
