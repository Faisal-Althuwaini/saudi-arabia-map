# Saudi Arabia Map - Implementation Guide

A Leaflet-based interactive map that displays **only Saudi Arabia**, masking all surrounding countries and regions.

## Live Preview

Open `index.html` in your browser to view the map.

---

## Project Structure

```
ksa-map/
├── index.html    # HTML structure
├── styles.css    # CSS styles
├── app.js        # JavaScript logic
└── README.md     # This file
```

---

## How It Works

### 1. Setting Up Leaflet

The map uses [Leaflet.js](https://leafletjs.com/) (v1.9.4), a lightweight open-source library for interactive maps.

```html
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
```

### 2. Map Initialization

The map is initialized with specific bounds to restrict panning to Saudi Arabia only:

```javascript
const saudiBounds = [
    [16.0, 34.0],   // Southwest corner (lat, lng)
    [32.5, 56.0]    // Northeast corner (lat, lng)
];

const map = L.map('map', {
    center: [24.0, 45.0],
    zoom: 6,
    minZoom: 6,
    maxZoom: 18,
    maxBounds: saudiBounds,
    maxBoundsViscosity: 1.0  // Prevents dragging outside bounds
});
```

### 3. Satellite Tile Layer

Google Maps hybrid tiles (satellite + labels) are used:

```javascript
L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
    attribution: '&copy; Google Maps',
    maxZoom: 20
}).addTo(map);
```

**Tile layer options:**
- `lyrs=s` — Satellite only
- `lyrs=y` — Hybrid (satellite + labels) ✓
- `lyrs=m` — Standard roadmap
- `lyrs=p` — Terrain

### 4. Masking Everything Outside Saudi Arabia

This is the key technique. We create a polygon that covers the **entire world** but has Saudi Arabia **cut out** as a hole:

```javascript
// Giant rectangle covering the world
const worldBounds = [
    [-180, -360],
    [-180, 360],
    [180, 360],
    [180, -360],
    [-180, -360]
];

// Saudi Arabia boundary coordinates [lng, lat]
const saudiCoords = [
    [39.1954, 32.1610],  // Northern border
    // ... 100+ coordinate points tracing the border
    [39.1954, 32.1610]   // Back to start (closed polygon)
];

// Convert to Leaflet format [lat, lng]
const saudiLatLngs = saudiCoords.map(coord => [coord[1], coord[0]]);

// Create the mask: world polygon with Saudi Arabia as a hole
const maskPolygon = L.polygon([worldBounds, saudiLatLngs], {
    color: 'transparent',
    fillColor: '#0a0a0f',
    fillOpacity: 1,
    interactive: false
}).addTo(map);
```

The polygon uses two rings:
1. **Outer ring** — Covers the entire world
2. **Inner ring** — Saudi Arabia's border (creates the hole)

### 5. Custom Pane for Z-Index Control

To prevent flickering during zoom, the mask is placed in a custom pane with a higher z-index:

```javascript
map.createPane('maskPane');
map.getPane('maskPane').style.zIndex = 650;
map.getPane('maskPane').style.pointerEvents = 'none';
```

### 6. Border Styling

A teal border with a glow effect highlights the country outline:

```javascript
// Main border
L.polygon(saudiLatLngs, {
    color: '#00d4aa',
    weight: 2,
    opacity: 0.8,
    fill: false
}).addTo(map);

// Glow effect (thicker, semi-transparent)
L.polygon(saudiLatLngs, {
    color: '#00d4aa',
    weight: 8,
    opacity: 0.15,
    fill: false
}).addTo(map);
```

---

## Customization

### Change the mask color

In `app.js`, modify the `fillColor`:

```javascript
fillColor: '#0a0a0f'  // Dark background
```

### Change the border color

Update the `color` property in the border polygons:

```javascript
color: '#00d4aa'  // Teal
```

### Use different map tiles

Replace the tile URL. Examples:

```javascript
// OpenStreetMap
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'

// CARTO Dark
'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'

// Esri Satellite
'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
```

### Adjust zoom levels

```javascript
minZoom: 6,   // How far out users can zoom
maxZoom: 18,  // How far in users can zoom
```

---

## Saudi Arabia Coordinates

The boundary consists of 100+ coordinate points tracing:
- Northern border (Jordan, Iraq, Kuwait)
- Eastern coast (Persian Gulf, Qatar, UAE, Oman)
- Southern border (Yemen)
- Western coast (Red Sea)

Coordinates are in `[longitude, latitude]` format and converted to Leaflet's `[latitude, longitude]` format at runtime.

---

## Browser Support

Works in all modern browsers:
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome for Android)

---

## Credits

- **Leaflet.js** — Map library
- **Google Maps** — Satellite tile imagery
- **OpenStreetMap** — Attribution data
