"use client";

import type { LatLngExpression } from "leaflet";
import { useEffect, useState } from "react";
import {
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "@/lib/leaflet-icons"; // Fix for marker icons in Next.js

// Sample walking route coordinates (example: a walk through San Francisco)
const sampleRoute: LatLngExpression[] = [
  [37.7749, -122.4194], // Start: San Francisco downtown
  [37.7751, -122.4186],
  [37.7755, -122.4178],
  [37.7762, -122.4172],
  [37.7768, -122.4165],
  [37.7775, -122.4158],
  [37.7782, -122.4152],
  [37.7789, -122.4145],
  [37.7795, -122.4138],
  [37.7802, -122.4132], // End point
];

interface WalkingMapProps {
  route?: LatLngExpression[];
  className?: string;
  animateProgress?: boolean;
}

/**
 * Component to animate marker along the route
 */
function AnimatedMarker({
  route,
  animateProgress,
}: {
  route: LatLngExpression[];
  animateProgress: boolean;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const map = useMap();

  useEffect(() => {
    if (!animateProgress || route.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % route.length;
        // Center map on current position
        if (route[next]) {
          map.panTo(route[next] as [number, number]);
        }
        return next;
      });
    }, 2000); // Move to next point every 2 seconds

    return () => clearInterval(interval);
  }, [animateProgress, route, map]);

  if (route.length === 0) return null;

  return (
    <Marker position={route[currentIndex] as [number, number]}>
      <Popup>Current position on the walk</Popup>
    </Marker>
  );
}

/**
 * Interactive map component showing a walking route with animated progress
 * @param route - Array of coordinates representing the walking path
 * @param className - Additional CSS classes to apply
 * @param animateProgress - Whether to animate a marker along the route
 */
export function WalkingMap({
  route = sampleRoute,
  className = "",
  animateProgress = true,
}: WalkingMapProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Don't render map on server-side
  if (!isMounted) {
    return (
      <div
        className={`bg-gray-200 dark:bg-gray-800 flex items-center justify-center ${className}`}
      >
        <p className="text-gray-600 dark:text-gray-400">Loading map...</p>
      </div>
    );
  }

  const center: [number, number] =
    route.length > 0
      ? ([route[0]].flat() as [number, number])
      : [37.7749, -122.4194];

  return (
    <div className={className}>
      <MapContainer
        center={center}
        zoom={15}
        style={{ height: "100%", width: "100%" }}
        className="z-10"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {/* Draw the walking route */}
        <Polyline positions={route} color="#3b82f6" weight={4} opacity={0.8} />
        {/* Start marker */}
        {route.length > 0 && (
          <Marker position={route[0] as [number, number]}>
            <Popup>Start of walk</Popup>
          </Marker>
        )}
        {/* End marker */}
        {route.length > 1 && (
          <Marker position={route[route.length - 1] as [number, number]}>
            <Popup>End of walk</Popup>
          </Marker>
        )}
        {/* Animated progress marker */}
        {animateProgress && (
          <AnimatedMarker route={route} animateProgress={animateProgress} />
        )}
      </MapContainer>
    </div>
  );
}
