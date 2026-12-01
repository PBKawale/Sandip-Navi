# How Indoor Navigation Works

This explains how the app guides you from one room to another inside a building — in plain, everyday language.

---

## The Basic Idea

Imagine you're inside a building and you want to find the "Principal's Cabin" from the "Reception." The app draws a map of the building on your screen and shows you the shortest path to walk — like a connect-the-dots puzzle that tells you exactly which way to go.

---

## Step 1 — The Building Map is Pre-Drawn

Each building in the app has a hand-crafted digital floor plan. This floor plan is not a photo or scanned image — it is a drawing made of simple shapes:

- Rectangles for rooms
- Polygons for oddly-shaped areas
- Circles for small spaces
- Lines and arcs for corridors and curves

These shapes are stored in the code as a list of numbers and labels. For example: "Room called Reception, draw it as a rectangle at position X, Y with width W and height H."

Every room also has a unique name (called an ID) like `"reception"` or `"principal-cabin"`.

---

## Step 2 — The Rooms are Connected Like a Network

On top of the drawn rooms, there is an invisible network — like a road map — that connects all the rooms through corridors and passages. Each connection has a "cost" (distance) so the app knows which way is shorter.

This is called a **graph** — think of it like a metro map where stations are rooms and lines are corridors.

---

## Step 3 — Finding the Shortest Path

When you pick a start room and a destination room, the app runs a math formula called **Dijkstra's algorithm**. Don't worry about the name — all it does is:

1. Start at your current room
2. Look at all neighboring rooms and their distances
3. Always move to the closest one not yet visited
4. Repeat until it reaches the destination
5. Trace back the route it took

It's the same logic a smart person uses when they look at a map and mentally trace "this way is shorter than that way."

---

## Step 4 — The Path is Shown on Screen

Once the shortest path is found, the app highlights it on the floor plan:

- Your starting room turns **green**
- Your destination room turns **red**
- The path between them is shown as a **dashed blue line**

You can see exactly which corridors to walk through.

---

## Step 5 — Multiple Floors

If your destination is on a different floor, the app handles that too:

1. First it shows you the path to the staircase on your current floor
2. Then it shows a message: "Go up to Floor 2 using the staircase"
3. Then it shows the path from the staircase on the new floor to your room

Each of these is treated as a separate step (called a "leg"), and you confirm each one by pressing a button when you've completed it.

---

## What You See and Do

| What You See | What it Means |
|---|---|
| Green room | You are here (your starting point) |
| Red room | Your destination |
| Dashed blue line | The path to walk |
| "I've reached the destination" button | Press when you arrive at each step |
| Floor tabs at the top | Switch between floors to view the map |

---

## Buildings Currently Supported

The app has indoor maps for these buildings on the Sandip campus:

- Admin Block
- Library
- Building A (with Basement, Ground Floor, and First Floor)
- Building B
- Building C
- Building D
- Building E
