# 🗺️ GeoViewer — Outdoor Map Explorer

A modular React + Leaflet app that renders GeoJSON outdoor maps with color-coded features and real-time GPS tracking.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Map/
│   │   ├── MapContainer.jsx      ← Root map wrapper + orchestrator
│   │   ├── GeoJsonLayer.jsx      ← Renders GeoJSON with colors + hover + click
│   │   └── FeatureLegend.jsx     ← Collapsible color legend (bottom-left)
│   ├── Location/
│   │   ├── UserLocationMarker.jsx ← Pulsing GPS dot + accuracy circle
│   │   └── LocateMeButton.jsx    ← Single button → flyTo user location
│   ├── Popup/
│   │   └── FeaturePopup.jsx      ← Slide-in panel showing feature properties
│   └── UI/
│       └── LoadingOverlay.jsx    ← Shown during data/map load
├── hooks/
│   ├── useGeoJson.js             ← Fetches + parses GeoJSON file
│   └── useGeolocation.js         ← Continuous GPS tracking via watchPosition
├── utils/
│   ├── colorMapper.js            ← Feature type → color mapping (extend here!)
│   └── geojsonLoader.js          ← fetch + bounding box calculation
├── assets/
│   └── data.geojson              ← Your GeoJSON file (replace with yours)
├── App.jsx
└── main.jsx
```

---

## 🎨 Adding New Feature Colors

Edit `src/utils/colorMapper.js`:

```js
export const COLOR_MAP = {
  building:  { fill: "#E8531A", stroke: "#C0390A", label: "Building" },
  park:      { fill: "#22C55E", stroke: "#16A34A", label: "Park / Garden" },
  road:      { fill: "#94A3B8", stroke: "#64748B", label: "Road" },
  // 👇 Add your own types here:
  school:    { fill: "#F97316", stroke: "#EA580C", label: "School" },
  hospital:  { fill: "#EC4899", stroke: "#DB2777", label: "Hospital" },
};
```

GeoJSON features need a `type` property that matches:
```json
{ "properties": { "type": "school", "name": "Lincoln High" } }
```

---

## 🔌 Swapping in Your GeoJSON

1. Drop your `.geojson` file into `src/assets/`
2. Update the URL in `App.jsx`:
```jsx
<MapContainer geojsonUrl="/src/assets/YOUR_FILE.geojson" />
```

---

## ✨ Features

| Feature | Details |
|---|---|
| 🗺️ Dark map tiles | CartoDB Dark Matter (free, no API key) |
| 🎨 Color-coded layers | Buildings, Parks, Roads, Water, Parking |
| 🖱️ Hover highlight | Feature brightens + tooltip on hover |
| 🖱️ Click popup | Slide-in panel with all feature properties |
| 📍 Live GPS | `watchPosition` — updates in real time |
| 💡 Pulsing dot | Animated blue GPS marker + accuracy circle |
| 🎯 Locate button | Fly to your GPS position at zoom 17 |
| 📋 Legend | Collapsible floating legend |
| ⚡ Error handling | GPS denied, GeoJSON 404, invalid format |

---

## 🏗️ Tech Stack

- **React 18** — functional components + hooks only
- **Leaflet 1.9** — via CDN (no npm install needed for Leaflet)
- **Vite 5** — lightning-fast dev server
- No Redux, no extra dependencies

---

## 📦 Build for Production

```bash
npm run build
# Output in /dist — deploy to Netlify, Vercel, or any static host
```
