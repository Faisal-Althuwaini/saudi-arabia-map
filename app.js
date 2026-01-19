// Complete Saudi Arabia boundary coordinates (more detailed and accurate)
const saudiCoords = [
    // Northern border with Jordan, Iraq, Kuwait
    [39.1954, 32.1610],
    [39.0049, 32.0102],
    [38.7923, 31.9486],
    [37.4787, 31.0078],
    [37.0022, 31.5084],
    [37.9988, 30.5085],
    [37.6681, 30.3387],
    [37.5036, 30.0038],
    [36.7405, 29.8653],
    [36.5012, 29.5053],
    [36.0689, 29.1975],
    [34.9561, 29.3565],
    [34.8923, 29.4973],
    [34.6323, 29.5013],
    // Red Sea coast (western border)
    [35.1302, 28.0634],
    [35.4827, 27.9754],
    [35.6402, 27.3765],
    [35.9207, 26.8553],
    [36.2491, 26.5701],
    [36.4249, 26.2021],
    [36.6396, 25.8262],
    [36.9316, 25.6030],
    [37.2095, 25.0845],
    [37.1548, 24.8585],
    [37.4836, 24.2855],
    [37.7551, 24.2685],
    [38.0239, 24.0787],
    [38.4928, 23.6885],
    [38.7641, 23.1817],
    [39.0663, 22.5797],
    [39.0237, 21.9869],
    [39.0663, 21.5402],
    [39.1394, 21.2919],
    [39.3216, 20.7284],
    [39.8017, 20.3389],
    [40.0787, 19.9987],
    [40.2477, 20.1746],
    [40.6215, 19.6198],
    [40.9393, 19.4865],
    [41.2214, 18.6716],
    [41.5187, 18.1398],
    [41.7544, 17.8330],
    [42.2709, 17.4747],
    [42.3480, 17.0758],
    [42.5429, 16.9179],
    [42.6496, 16.7746],
    [42.7793, 16.3479],
    // Southern border with Yemen
    [43.2184, 16.6669],
    [43.1158, 17.0884],
    [43.2149, 17.3955],
    [43.3808, 17.5800],
    [43.5699, 17.5200],
    [43.7915, 17.3200],
    [44.0626, 17.4104],
    [45.2167, 17.4333],
    [45.4000, 17.3333],
    [46.3667, 17.2333],
    [46.7500, 17.2833],
    [47.0000, 16.9500],
    [47.4667, 17.1167],
    [48.1833, 18.1667],
    [49.1167, 18.6167],
    // Eastern border - Oman/UAE/Qatar/Gulf
    [52.0000, 19.0000],
    [55.0000, 20.0000],
    [55.6667, 22.0000],
    [55.2083, 22.7083],
    [55.1864, 22.7041],
    [55.0068, 22.4969],
    [52.5550, 22.9330],
    [51.5929, 24.1210],
    [51.5795, 24.2455],
    [51.3896, 24.6274],
    [51.1124, 24.5563],
    [50.8101, 24.7547],
    [50.7439, 25.0000],
    [50.6606, 24.9999],
    [50.5274, 25.3278],
    [50.4534, 25.4100],
    [50.2399, 25.6080],
    [50.1133, 25.9440],
    [50.1561, 26.1087],
    [50.2129, 26.2770],
    [50.1524, 26.6897],
    [49.4709, 27.1100],
    [49.2996, 27.4612],
    [48.9423, 27.5543],
    [48.8076, 27.6896],
    [48.5785, 27.9895],
    [48.4161, 28.5520],
    [47.7089, 28.5261],
    [47.4598, 29.0025],
    [46.5687, 29.0990],
    // Northern border with Iraq/Kuwait
    [44.7095, 29.1789],
    [43.9685, 29.5765],
    [42.8592, 30.4952],
    [41.8900, 31.1900],
    [40.4000, 31.8900],
    [39.1954, 32.1610]
];

// Convert to [lat, lng] for Leaflet
const saudiLatLngs = saudiCoords.map(coord => [coord[1], coord[0]]);

// World bounds for masking (extended to ensure full coverage)
const worldBounds = [
    [-180, -360],
    [-180, 360],
    [180, 360],
    [180, -360],
    [-180, -360]
];

// Saudi Arabia bounds (expanded to cover entire country)
const saudiBounds = [
    [16.0, 34.0],   // Southwest
    [32.5, 56.0]    // Northeast
];

// Initialize the map
const map = L.map('map', {
    center: [24.0, 45.0],
    zoom: 6,
    minZoom: 6,
    maxZoom: 18,
    maxBounds: saudiBounds,
    maxBoundsViscosity: 1.0
});

// Add Google Maps hybrid tile layer (satellite + labels)
L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
    attribution: '&copy; Google Maps',
    maxZoom: 20
}).addTo(map);

// Create a custom pane for the mask with high z-index
map.createPane('maskPane');
map.getPane('maskPane').style.zIndex = 650;
map.getPane('maskPane').style.pointerEvents = 'none';

// Create mask polygon (world with Saudi Arabia cut out)
const maskPolygon = L.polygon([worldBounds, saudiLatLngs], {
    color: 'transparent',
    fillColor: '#0a0a0f',
    fillOpacity: 1,
    interactive: false,
    pane: 'maskPane',
    renderer: L.svg({ padding: 5 })
}).addTo(map);

// Add Saudi Arabia border
L.polygon(saudiLatLngs, {
    color: '#00d4aa',
    weight: 2,
    opacity: 0.8,
    fill: false
}).addTo(map);

// Add subtle glow
L.polygon(saudiLatLngs, {
    color: '#00d4aa',
    weight: 8,
    opacity: 0.15,
    fill: false
}).addTo(map);

// Fit map to Saudi bounds
map.fitBounds(saudiBounds);
