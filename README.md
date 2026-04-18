# Assignment 1 — Weather App

A simple React app that displays the current weather and temperature for
a list of cities and lets the user filter them by name.

## How to run

Open `index.html` directly in a browser. No build step required — React and
Babel are loaded from a CDN.

(Recommended: open via a local server to avoid browser CORS quirks, e.g.
`npx serve .` in this folder.)

## Structure

```
assignment-01-app/
├── index.html               ← entry page, loads React + scripts
├── App.css                  ← layout styles
├── WeatherDisplay.css       ← card styles (provided with assignment)
├── locations.js             ← static list of cities (data source)
├── components/
│   └── WeatherDisplay.jsx   ← reusable card component
└── App.jsx                  ← root component, owns state & list
```

## Learning outcome

1. Build reusable components in React — `WeatherDisplay` is rendered many
   times from a single declaration, driven by the list in `locations.js`.
