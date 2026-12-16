"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Building2,
  Compass,
  ExternalLink,
  MapPin,
  Navigation,
  Plane,
  Route,
  TrainFront,
} from "lucide-react";
import {
  CONNECTIVITY_DESTINATIONS,
  ConnectivityDestination,
  HOTEL_LOCATION,
  getDestinationDirectionsUrl,
} from "@/config/location";

type MapMode = "google" | "route";

interface InteractiveLocationMapProps {
  selectedId: string | null;
  onSelectDestination: (id: string) => void;
}

interface GoogleMapsNamespace {
  maps: {
    Map: new (
      el: HTMLElement,
      opts: Record<string, unknown>
    ) => GoogleMapInstance;
    Marker: new (opts: Record<string, unknown>) => GoogleMarkerInstance;
    Polyline: new (opts: Record<string, unknown>) => GooglePolylineInstance;
    LatLngBounds: new () => GoogleBoundsInstance;
    SymbolPath: {
      CIRCLE: unknown;
    };
  };
}

interface GoogleMapInstance {
  panTo: (latLng: { lat: number; lng: number }) => void;
  setZoom: (zoom: number) => void;
  fitBounds: (bounds: GoogleBoundsInstance, padding?: number) => void;
}

interface GoogleMarkerInstance {
  setMap: (map: GoogleMapInstance | null) => void;
  addListener: (event: string, handler: () => void) => void;
}

interface GooglePolylineInstance {
  setMap: (map: GoogleMapInstance | null) => void;
}

interface GoogleBoundsInstance {
  extend: (latLng: { lat: number; lng: number }) => void;
}

declare global {
  interface Window {
    google?: GoogleMapsNamespace;
    gm_authFailure?: () => void;
  }
}

function getMarkerIcon(category: ConnectivityDestination["category"]) {
  if (category === "airport") return <Plane size={13} strokeWidth={1.8} aria-hidden="true" />;
  if (category === "railway") return <TrainFront size={13} strokeWidth={1.8} aria-hidden="true" />;
  return <Building2 size={13} strokeWidth={1.8} aria-hidden="true" />;
}

function buildCurvePath(
  from: { x: number; y: number },
  to: { x: number; y: number }
): string {
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  // Subtle perpendicular curve for visual clarity
  const ctrlX = midX - dy * 0.14;
  const ctrlY = midY + dx * 0.14;
  return `M ${from.x} ${from.y} Q ${ctrlX.toFixed(2)} ${ctrlY.toFixed(2)} ${to.x} ${to.y}`;
}

export function InteractiveLocationMap({
  selectedId,
  onSelectDestination,
}: InteractiveLocationMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const googleMapCanvasRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<GoogleMapInstance | null>(null);
  const polylineRef = useRef<GooglePolylineInstance | null>(null);

  const [inView, setInView] = useState(false);
  const [mode, setMode] = useState<MapMode>("google");
  const [mapFailed, setMapFailed] = useState(false);
  const [jsApiReady, setJsApiReady] = useState(
    () => typeof window !== "undefined" && Boolean(window.google?.maps)
  );

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim() ?? "";

  const selectedDestination = useMemo(
    () => CONNECTIVITY_DESTINATIONS.find((d) => d.id === selectedId) ?? null,
    [selectedId]
  );

  // Lazy-load map only when section approaches viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Load Google Maps JS API when an API key is provided
  useEffect(() => {
    if (!inView || !apiKey || mode !== "google" || mapFailed || jsApiReady) {
      return;
    }

    if (window.google?.maps) {
      queueMicrotask(() => setJsApiReady(true));
      return;
    }

    window.gm_authFailure = () => {
      setMapFailed(true);
      setMode("route");
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-zuwera-gmaps="true"]'
    );
    if (existingScript) {
      const onLoad = () => setJsApiReady(true);
      const onError = () => {
        setMapFailed(true);
        setMode("route");
      };
      existingScript.addEventListener("load", onLoad);
      existingScript.addEventListener("error", onError);
      return () => {
        existingScript.removeEventListener("load", onLoad);
        existingScript.removeEventListener("error", onError);
      };
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}`;
    script.async = true;
    script.defer = true;
    script.dataset.zuweraGmaps = "true";
    script.onload = () => setJsApiReady(true);
    script.onerror = () => {
      setMapFailed(true);
      setMode("route");
    };
    document.head.appendChild(script);
  }, [inView, apiKey, mode, mapFailed]);

  // Initialize Google Maps JS API instance & markers
  useEffect(() => {
    if (!jsApiReady || !googleMapCanvasRef.current || !window.google?.maps) return;
    if (googleMapRef.current) return;

    const gmaps = window.google.maps;
    const hotelPos = {
      lat: HOTEL_LOCATION.latitude,
      lng: HOTEL_LOCATION.longitude,
    };

    const map = new gmaps.Map(googleMapCanvasRef.current, {
      center: hotelPos,
      zoom: 12,
      disableDefaultUI: false,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true,
      styles: [
        { elementType: "geometry", stylers: [{ color: "#f5f0e8" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#282321" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#f5f0e8" }] },
        {
          featureType: "water",
          elementType: "geometry",
          stylers: [{ color: "#d7e2e8" }],
        },
        {
          featureType: "road",
          elementType: "geometry",
          stylers: [{ color: "#ffffff" }],
        },
        {
          featureType: "road.highway",
          elementType: "geometry",
          stylers: [{ color: "#e4d4b6" }],
        },
      ],
    });

    // Prominent hotel marker
    new gmaps.Marker({
      position: hotelPos,
      map,
      title: HOTEL_LOCATION.name,
      icon: {
        path: gmaps.SymbolPath.CIRCLE,
        scale: 10,
        fillColor: "#c9a45f",
        fillOpacity: 1,
        strokeColor: "#282321",
        strokeWeight: 3,
      },
    });

    // Nearby destination markers
    CONNECTIVITY_DESTINATIONS.forEach((dest) => {
      const marker = new gmaps.Marker({
        position: dest.coordinates,
        map,
        title: `${dest.name} (${dest.distance} · ${dest.drivingTime})`,
        icon: {
          path: gmaps.SymbolPath.CIRCLE,
          scale: 7,
          fillColor: "#282321",
          fillOpacity: 0.9,
          strokeColor: "#f5f0e8",
          strokeWeight: 2,
        },
      });
      marker.addListener("click", () => onSelectDestination(dest.id));
    });

    googleMapRef.current = map;
  }, [jsApiReady, onSelectDestination]);

  // Draw route polyline & fit bounds when destination changes in JS API mode
  useEffect(() => {
    const map = googleMapRef.current;
    const gmaps = window.google?.maps;
    if (!map || !gmaps) return;

    if (polylineRef.current) {
      polylineRef.current.setMap(null);
      polylineRef.current = null;
    }

    const hotelPos = {
      lat: HOTEL_LOCATION.latitude,
      lng: HOTEL_LOCATION.longitude,
    };

    if (!selectedDestination) {
      map.panTo(hotelPos);
      map.setZoom(12);
      return;
    }

    const line = new gmaps.Polyline({
      path: [selectedDestination.coordinates, hotelPos],
      geodesic: true,
      strokeColor: "#c9a45f",
      strokeOpacity: 0.95,
      strokeWeight: 3.5,
    });
    line.setMap(map);
    polylineRef.current = line;

    const bounds = new gmaps.LatLngBounds();
    bounds.extend(hotelPos);
    bounds.extend(selectedDestination.coordinates);
    map.fitBounds(bounds, 64);
  }, [selectedDestination]);

  const effectiveMode: MapMode = mapFailed ? "route" : mode;
  const googleEmbedSrc = `https://maps.google.com/maps?q=${HOTEL_LOCATION.latitude},${HOTEL_LOCATION.longitude}&z=12&output=embed`;

  return (
    <div ref={containerRef} className="loc-map-shell">
      <div className="loc-map-toolbar">
        <div className="loc-map-badge">
          <span className="loc-pulse-dot" aria-hidden="true" />
          <span>Kolappuram, Kerala</span>
        </div>

        <div className="loc-map-switcher" role="tablist" aria-label="Map view">
          <button
            type="button"
            role="tab"
            aria-selected={effectiveMode === "google"}
            disabled={mapFailed}
            className={`loc-switch-btn ${effectiveMode === "google" ? "is-active" : ""}`}
            onClick={() => setMode("google")}
          >
            <MapPin size={12} aria-hidden="true" />
            <span>Google Maps</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={effectiveMode === "route"}
            className={`loc-switch-btn ${effectiveMode === "route" ? "is-active" : ""}`}
            onClick={() => setMode("route")}
          >
            <Route size={12} aria-hidden="true" />
            <span>Route Preview</span>
          </button>
        </div>
      </div>

      <div className="loc-map-viewport">
        {!inView ? (
          <div className="loc-map-skeleton" aria-hidden="true">
            <Compass size={26} strokeWidth={1.3} />
            <span>Loading interactive map…</span>
          </div>
        ) : effectiveMode === "google" ? (
          apiKey ? (
            <div
              ref={googleMapCanvasRef}
              className="loc-gmaps-canvas"
              aria-label="Interactive Google Map showing Zuwera Suites in Kolappuram"
            />
          ) : (
            <iframe
              title="Zuwera Suites Location on Google Maps"
              src={googleEmbedSrc}
              className="loc-gmaps-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onError={() => {
                setMapFailed(true);
                setMode("route");
              }}
            />
          )
        ) : (
          <div
            className="loc-route-canvas"
            role="region"
            aria-label="Interactive connectivity and route preview map for Zuwera Suites"
          >
            {/* Subtle cartographic grid & coastal contour */}
            <svg
              className="loc-route-svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="zuwera-grid"
                  width="12.5"
                  height="12.5"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 12.5 0 L 0 0 0 12.5"
                    fill="none"
                    stroke="rgba(40,35,33,0.06)"
                    strokeWidth="0.25"
                  />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#zuwera-grid)" />

              {/* Subtle Arabian Sea shoreline to the west */}
              <path
                d="M 0 0 L 11 0 Q 9 28 13 54 T 16 100 L 0 100 Z"
                fill="rgba(169, 191, 212, 0.28)"
              />
              <path
                d="M 11 0 Q 9 28 13 54 T 16 100"
                fill="none"
                stroke="rgba(169, 191, 212, 0.7)"
                strokeWidth="0.45"
              />

              {/* Subtle highway arteries */}
              <path
                d="M 24 16 Q 42 36 50 52 T 43 84"
                fill="none"
                stroke="rgba(105, 74, 55, 0.18)"
                strokeWidth="0.55"
                strokeDasharray="1.2 1.2"
              />
              <path
                d="M 20 55 Q 35 53 50 52 T 78 69"
                fill="none"
                stroke="rgba(105, 74, 55, 0.18)"
                strokeWidth="0.55"
                strokeDasharray="1.2 1.2"
              />

              {/* Faint connection lines to all hubs */}
              {CONNECTIVITY_DESTINATIONS.map((dest) => (
                <path
                  key={`base-${dest.id}`}
                  d={buildCurvePath(dest.mapPosition, HOTEL_LOCATION.mapPosition)}
                  fill="none"
                  stroke="rgba(40, 35, 33, 0.14)"
                  strokeWidth="0.4"
                />
              ))}

              {/* Animated route-line drawing for selected destination */}
              {selectedDestination && (
                <path
                  key={`active-${selectedDestination.id}`}
                  d={buildCurvePath(
                    selectedDestination.mapPosition,
                    HOTEL_LOCATION.mapPosition
                  )}
                  fill="none"
                  stroke="#c9a45f"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  pathLength={100}
                  className="loc-route-path"
                />
              )}
            </svg>

            {/* Nearby destination markers */}
            {CONNECTIVITY_DESTINATIONS.map((dest) => {
              const isSelected = dest.id === selectedId;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => onSelectDestination(dest.id)}
                  style={{
                    left: `${dest.mapPosition.x}%`,
                    top: `${dest.mapPosition.y}%`,
                  }}
                  className={`loc-map-pin ${isSelected ? "is-selected" : ""}`}
                  aria-pressed={isSelected}
                  aria-label={`${dest.name}, ${dest.distance}, ${dest.drivingTime}`}
                >
                  <span className="loc-map-pin-dot">
                    {getMarkerIcon(dest.category)}
                  </span>
                  <span className="loc-map-pin-label">
                    {dest.name.replace(" Railway Station", " Stn").replace(" International Airport", " Airport")}
                  </span>
                </button>
              );
            })}

            {/* Prominent Hotel Marker with gentle pulsing indicator */}
            <div
              className="loc-hotel-marker"
              style={{
                left: `${HOTEL_LOCATION.mapPosition.x}%`,
                top: `${HOTEL_LOCATION.mapPosition.y}%`,
              }}
            >
              <span className="loc-hotel-pulse" aria-hidden="true" />
              <span className="loc-hotel-pin">
                <MapPin size={16} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="loc-hotel-tag">ZUWERA SUITES</span>
            </div>

            {mapFailed && (
              <div className="loc-fallback-banner" role="status">
                <span>Live map unavailable — showing interactive route preview.</span>
                <a
                  href={HOTEL_LOCATION.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Google Maps <ExternalLink size={11} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}

        {/* Selected destination route summary overlay */}
        {selectedDestination && (
          <div className="loc-route-overlay" aria-live="polite">
            <div className="loc-route-overlay-info">
              <span className="loc-route-overlay-eyebrow">ROUTE PREVIEW</span>
              <strong>{selectedDestination.name}</strong>
              <span>
                {selectedDestination.distance} · {selectedDestination.drivingTime}
              </span>
            </div>
            <a
              href={getDestinationDirectionsUrl(selectedDestination.mapsOrigin)}
              target="_blank"
              rel="noopener noreferrer"
              className="loc-route-overlay-btn"
            >
              <span>Directions</span>
              <Navigation size={12} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
