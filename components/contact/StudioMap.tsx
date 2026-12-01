'use client';

import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import gsap from 'gsap';
import 'leaflet/dist/leaflet.css';
import styles from './StudioMap.module.css';
import { MAP_CONFIG } from '@/lib/map-config';

// Primary custom HTML marker with white logo embedded inside a black CSS pin
const primaryIcon = L.divIcon({
  html: `<div class="${styles.customMarker}"><img src="/draw-logo-white.svg" alt="DRAW Studio" /></div>`,
  className: '', // Removes Leaflet's default background
  iconSize: [46, 46],
  iconAnchor: [23, 46], // Bottom tip of the pin
  popupAnchor: [0, -50],
});

// Fallback marker using HTML/CSS
const fallbackIcon = L.divIcon({
  html: `<div class="${styles.fallbackMarker}">D</div>`,
  className: '', // Removes Leaflet's default background
  iconSize: [44, 44],
  iconAnchor: [22, 44],
  popupAnchor: [0, -50],
});

// A small component to handle map resize and initial animations
const MapEffects = () => {
  const map = useMap();

  useEffect(() => {
    // 1. Setup ResizeObserver for responsive resizing and zoom control
    const observer = new ResizeObserver((entries) => {
      map.invalidateSize();
      
      // Responsive zoom logic
      if (entries.length > 0) {
        // Use window.innerWidth for breakpoint calculation to match CSS media queries
        const width = window.innerWidth;
        let targetZoom = 16; // Desktop (>1024)
        
        if (width <= 640) {
          targetZoom = 14; // Mobile
        } else if (width <= 1024) {
          targetZoom = 15; // Tablet
        }
        
        // Only update if it's different to avoid unnecessary re-renders
        if (map.getZoom() !== targetZoom) {
          map.setZoom(targetZoom);
          map.setView([MAP_CONFIG.lat, MAP_CONFIG.lng]); // Re-center on zoom change
        }
      }
    });
    
    observer.observe(map.getContainer());

    // 2. Animate the marker entrance
    // We wait a brief moment for the map tiles to start loading
    const timer = setTimeout(() => {
      // Find the marker element inside the map pane
      const markerEl = map.getContainer().querySelector('.leaflet-marker-icon') as HTMLElement;
      if (markerEl) {
        // Only animate if user hasn't requested reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReducedMotion) {
          gsap.fromTo(
            markerEl,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.7)' }
          );
        }
      }
    }, 500);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [map]);

  return null;
};

export default function StudioMap() {
  const [useFallbackMarker, setUseFallbackMarker] = useState(false);

  // Determine which marker to use. We can switch to fallback if desired later based on logic,
  // but for now we default to primary and provide the fallback icon logic.
  const iconToUse = useFallbackMarker ? fallbackIcon : primaryIcon;

  return (
    <MapContainer
      center={[MAP_CONFIG.lat, MAP_CONFIG.lng]}
      zoom={16} // Initial default, will be overridden by MapEffects ResizeObserver
      minZoom={12}
      maxZoom={18}
      scrollWheelZoom={false} // Disable scroll zoom so it doesn't trap page scrolling
      dragging={!L.Browser.mobile} // Disable one-finger drag on mobile to allow page scrolling
      className={styles.mapContainer}
      zoomControl={true}
      attributionControl={true}
    >
      <TileLayer
        url={`https://{s}.basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}{r}.png?key=${process.env.NEXT_PUBLIC_CARTO_API_KEY || 'cb1_421n_1_4556b69f230f75156d2ceb89'}`}
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      
      <Marker 
        position={[MAP_CONFIG.lat, MAP_CONFIG.lng]} 
        icon={iconToUse}
        // If image fails to load, switch to fallback
        eventHandlers={{
          add: (e) => {
            const iconImg = e.target.getElement() as HTMLImageElement;
            if (iconImg && iconImg.tagName.toLowerCase() === 'img') {
              iconImg.onerror = () => setUseFallbackMarker(true);
            }
          }
        }}
      >
        <Popup className="custom-popup" closeButton={false}>
          <div className={styles.popupCard}>
            <div className={styles.popupHeader}>
              <h3 className={styles.popupTitle}>{MAP_CONFIG.studio.name}</h3>
              <p className={styles.popupAddress}>{MAP_CONFIG.studio.address}</p>
            </div>
            <a 
              href={MAP_CONFIG.studio.googleMapsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.popupCta}
            >
              Get Directions &rarr;
            </a>
          </div>
        </Popup>
      </Marker>

      <MapEffects />
    </MapContainer>
  );
}
