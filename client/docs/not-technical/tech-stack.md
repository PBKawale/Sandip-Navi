# Frontend 
## What Tools Were Used to Build This App

This page explains the building blocks of SandipNav in plain English. Think of it like asking "what ingredients went into this dish?" — we'll explain each one simply.

---

## React

React is the main tool used to build the app's screens and buttons. Imagine building a house with Lego blocks — React lets developers create small, reusable pieces (like a "Search Bar" block or a "Map" block) and snap them together to make full pages.

Every screen you see in SandipNav — the map, the navigation view, the room selector — is built using React.

---

## Vite

Vite is the tool that runs the app on your computer during development and packages everything together when the app is ready to be published online. Think of it like a bakery oven: developers put raw ingredients (code) in, and it bakes them into a fast, ready-to-serve app.

---

## Tailwind CSS

Tailwind handles how the app looks — colors, sizes, spacing, fonts. Instead of writing separate style sheets, developers describe styles directly in the code like "make this button blue and large." It's like having a huge wardrobe of pre-made clothes that you just pick from.

---

## React Router

When you click a link and go from one page to another inside the app (like from the Home page to the Map page), React Router is doing that work. It's the app's internal GPS — it knows which "screen" to show based on the address in the browser (like `/map` or `/indoor`).

---

## Leaflet (and OpenStreetMap)

Leaflet is the tool that shows the outdoor map — the one you see when you're walking between buildings on campus. It uses free map data from OpenStreetMap (the Wikipedia of maps). No paid Google Maps subscription needed.

Think of Leaflet as the frame and canvas, and OpenStreetMap as the actual painted picture of the world inside it.

---

## Framer Motion

This is what makes things move smoothly on screen — sliding panels, fading transitions, animated arrows. Without it, things would just "snap" into place. With it, they glide. It makes the app feel polished and alive.

---

## Turf.js

Turf is a behind-the-scenes math helper for geography. When the app needs to calculate "is this point inside this building boundary?" or "how far are these two places?", Turf does that calculation. Users never see it directly.

---

## point-in-polygon

A small focused tool that answers one question: "Is this GPS coordinate inside this room/area on the map?" It's used to figure out if a user is inside a building or room.

---

## Summary Table

| Tool | What it Does in Simple Terms |
|---|---|
| React | Builds the screens and UI components |
| Vite | Runs and packages the app |
| Tailwind CSS | Makes the app look good |
| React Router | Navigates between pages inside the app |
| Leaflet + OpenStreetMap | Shows the outdoor campus map |
| Framer Motion | Adds smooth animations |
| Turf.js | Does geography math (distances, boundaries) |
| point-in-polygon | Checks if a point is inside a shape |
