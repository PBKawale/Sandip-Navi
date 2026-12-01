# How the App Flows — From Tap to Arrival

This traces what actually happens inside the app from the moment you open it to the moment you arrive at your destination. Think of it as following a single person through their entire journey, watching what happens behind the scenes at each step.

---

## Step 1 — You Open the App

The app loads and shows you the **Landing Page** — a welcome screen with a brief intro and a button to start navigating.

Behind the scenes:
- The app starts up and checks which "page" it should show based on the address in the browser
- It shows the Landing Page because you're at the home address (`/`)

---

## Step 2 — You Go to the Navigator


Behind the scenes:
- React Router reads the new address (`/indoor`)
- It loads the Hybrid Navigator Page
- The Orchestrator (the brain of the app) wakes up in "IDLE" mode
- The **Location Picker** is shown — three dropdowns for:  Floor, Room

---

## Step 3 — You Pick Your Start and Destination

You choose:
- **From:** Admin Block → Floor 1 → Reception
- **To:** Library → Floor 1 → Book Shelf

---

## Step 4 — You nothing See here 

Behind the scenes:
- The Orchestrator moves from "IDLE" → "SHOWING SUMMARY" → "LEG ACTIVE"
- It sets the current step to Step 1 (the first indoor walk)

---

## Step 5 — Indoor Navigation (Step 1 of 5)

The app shows you the **floor plan of Admin Block, Floor 1.**

- Your starting room (Reception) is highlighted **green**
- The exit door is highlighted **red**
- A **dashed blue line** shows the path to walk


---
