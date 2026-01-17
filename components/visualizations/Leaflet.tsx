'use client';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';

// Fix Leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/assets/leaflet/marker-icon-2x.png',
  iconUrl: '/assets/leaflet/marker-icon.png',
  shadowUrl: '/assets/leaflet/marker-shadow.png',
});

// Since we don't have these assets locally yet (unless copied from node_modules),
// we might need to point to CDN or copy them.
// For now, let's assume standard webpack loading works or ignore icons if map is just geojson polygons.

export default function LeafletViz() {
  const processedRef = useRef(new Set<Element>());

  useEffect(() => {
    const elements = document.querySelectorAll('.language-geojson');
    elements.forEach((el) => {
      if (processedRef.current.has(el)) return;
      processedRef.current.add(el);

      try {
        const json = el.textContent || '{}';
        const geoData = JSON.parse(json);

        // Create container
        const div = document.createElement('div');
        div.style.width = '100%';
        div.style.height = '400px';
        div.style.position = 'relative'; // Important for Leaflet
        div.style.zIndex = '0';

        const pre = el.parentElement;
        if (pre && pre.tagName === 'PRE') {
          pre.replaceWith(div);

          const map = L.map(div).setView([0, 0], 2);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
          }).addTo(map);

          const layer = L.geoJSON(geoData).addTo(map);
          // Fit bounds if data exists
          if (layer.getBounds().isValid()) {
            map.fitBounds(layer.getBounds());
          }
        }
      } catch (err) {
        console.error('Failed to render Leaflet', err);
      }
    });
  }, []);

  return null;
}
