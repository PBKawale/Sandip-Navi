# How Outdoor Navigation Works

This explains how the app shows you the campus map and helps you walk from one building to another — in simple, everyday language.

---

## The Basic Idea

When you need to walk between two buildings on campus, the app switches to an outdoor map view. It shows you a birds-eye view of the entire Sandip campus, marks your current location, and shows you where you need to go.

---

## The Campus Map

The outdoor map is not a screenshot or a photo. It is made of geographic data — a file called a **GeoJSON** file. This file contains the shapes and positions of everything on campus:

- Building outlines (the shapes of each building)
- Roads and walking paths
- Parking areas
- Open spaces and lawns

Think of it like a blueprint of the campus stored as a list of coordinates (GPS points).

---

## The Map Engine — Leaflet

The app uses a free tool called **Leaflet** to display this map. Leaflet takes the campus data and draws it on the screen as a zoomable, scrollable map. The background tiles (the grey streets and labels you see behind the campus) come from **OpenStreetMap** — a free, community-maintained map of the whole world, like Wikipedia but for maps.

---

## Color-Coded Features

Different parts of the campus are shown in different colors so you can tell them apart at a glance:

- **Buildings** — orange
- **Parking areas** — yellow/amber
- **University grounds** — indigo/purple
- **Roads** — grey

There is a legend in the corner of the map that tells you what each color means.

---

## Your Live Location

The app uses your phone or computer's **GPS** to show where you are on the map right now. Your location appears as a **pulsing blue dot** — the same style you see in Google Maps. A faint circle around the dot shows the accuracy of the GPS signal (smaller circle = more accurate).

If you tap the "Locate Me" button, the map will fly to your current position and zoom in.

---

## Getting from Building to Building

When the app plans a route between two buildings (as part of a full hybrid journey), it shows you the outdoor section with:

1. The full campus map visible
2. Your starting building and destination building marked
3. An "I've arrived" button at the bottom

Right now, the app does not draw a step-by-step turn-by-turn line on the outdoor map the way Google Maps would. Instead, it shows you the map and trusts you to walk the known campus paths. The turn-by-turn outdoor routing is planned for a future version.

---

## The Full Hybrid Journey

Outdoor navigation is just one piece of a larger journey. A complete trip might look like:

```
Walk inside Building A to the exit
  → Exit the building
  → Walk across campus (outdoor map view)
  → Enter Building B
  → Walk inside Building B to your destination room
```

The app handles all of this as a sequence of steps. Each time you complete a step, you press a button and the app moves you to the next one.

---

## Summary

| Feature | How it Works |
|---|---|
| Campus map | Pre-loaded GeoJSON file with all building shapes and paths |
| Map display | Leaflet library + OpenStreetMap background tiles |
| Your location | GPS (shown as a pulsing blue dot) |
| Color coding | Each feature type gets its own color |
| Map legend | Collapsible panel showing what each color means |
| Outdoor to indoor | App seamlessly switches between outdoor map and indoor floor plan |
