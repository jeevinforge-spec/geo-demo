# 3D Geospatial Demo

An interactive 3D globe built with React, TypeScript, and CesiumJS — rendering geospatial markers across Sri Lanka with click-to-inspect detail panels.

Built as hands-on preparation for a role focused on 3D geospatial platforms, to explore how a frontend maps to real-world coordinates and 3D rendering.

## Features

- Interactive 3D globe (drag to rotate, scroll to zoom, switch between 3D/2.5D/2D views)
- Clickable markers with name, description, and coordinates
- Data modeled after GeoJSON conventions (longitude, latitude, elevation)
- Fully typed with TypeScript — a `Project`-style interface defines each marker's shape

## Tech stack

- **React + TypeScript** — UI and type safety
- **Vite** — build tool and dev server
- **CesiumJS** — 3D geospatial rendering engine
- **Resium** — React bindings for CesiumJS

## Running locally

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

## What this demonstrates

- Converting human-readable coordinates (longitude/latitude/elevation) into Cesium's Cartesian3 system
- React state management (`useState`) tying UI selection to the 3D scene
- Typed props and data modeling in TypeScript
- Structuring data the way a real backend API response would look, so a real API can be swapped in later