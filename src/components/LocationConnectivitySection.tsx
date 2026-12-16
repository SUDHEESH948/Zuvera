"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, MapPin, Navigation } from "lucide-react";
import {
  CONNECTIVITY_DESTINATIONS,
  HOTEL_LOCATION,
  LOCATION_DISCLAIMER,
} from "@/config/location";
import { DestinationCard } from "@/components/DestinationCard";
import { InteractiveLocationMap } from "@/components/InteractiveLocationMap";

export function LocationConnectivitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(
    CONNECTIVITY_DESTINATIONS[0]?.id ?? null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  async function handleCopyAddress() {
    try {
      await navigator.clipboard.writeText(HOTEL_LOCATION.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement("textarea");
      textarea.value = HOTEL_LOCATION.address;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  }

  function handleSelectDestination(id: string) {
    setSelectedId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      ref={sectionRef}
      id="location"
      aria-labelledby="location-heading"
      className={`location-section section-pad ${isVisible ? "is-visible" : ""}`}
    >
      <div className="location-header">
        <div className="location-header-copy">
          <p className="eyebrow">{HOTEL_LOCATION.eyebrow}</p>
          <h2 id="location-heading">
            {HOTEL_LOCATION.headingLead}
            <br />
            <i>{HOTEL_LOCATION.headingAccent}</i>
          </h2>
        </div>
        <p className="location-header-desc">{HOTEL_LOCATION.description}</p>
      </div>

      <div className="location-grid">
        {/* Left Column: Interactive Map + Address & Navigation Actions */}
        <div className="location-map-col">
          <InteractiveLocationMap
            selectedId={selectedId}
            onSelectDestination={handleSelectDestination}
          />

          <div className="location-details-card">
            <div className="location-address-block">
              <div className="location-address-label">
                <MapPin size={14} strokeWidth={1.7} aria-hidden="true" />
                <span>HOTEL ADDRESS</span>
              </div>
              <address className="location-address-text">
                {HOTEL_LOCATION.address}
              </address>
              <div className="location-coords">
                <span>{HOTEL_LOCATION.gpsDms}</span>
                <span className="location-coords-sep" aria-hidden="true">
                  ·
                </span>
                <span>Latitude: {HOTEL_LOCATION.latitude}</span>
                <span className="location-coords-sep" aria-hidden="true">
                  ·
                </span>
                <span>Longitude: {HOTEL_LOCATION.longitude}</span>
              </div>
            </div>

            <div className="location-actions">
              <a
                href={HOTEL_LOCATION.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="loc-btn loc-btn-primary"
              >
                <span>Get Directions</span>
                <Navigation
                  size={13}
                  strokeWidth={1.8}
                  className="loc-dir-icon"
                  aria-hidden="true"
                />
              </a>

              <a
                href={HOTEL_LOCATION.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="loc-btn loc-btn-outline"
              >
                <span>View on Google Maps</span>
                <ExternalLink size={13} strokeWidth={1.7} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="loc-btn loc-btn-ghost"
                aria-live="polite"
              >
                {copied ? (
                  <>
                    <Check size={13} strokeWidth={2} aria-hidden="true" />
                    <span>Address Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={1.7} aria-hidden="true" />
                    <span>Copy Hotel Address</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Nearby Destinations */}
        <div className="location-cards-col">
          <div className="location-cards-header">
            <span className="location-cards-eyebrow">NEARBY CONNECTIVITY</span>
            <span className="location-cards-hint">
              Select a hub to preview route
            </span>
          </div>

          <div className="location-cards-list">
            {CONNECTIVITY_DESTINATIONS.map((destination, index) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                isSelected={selectedId === destination.id}
                index={index}
                onSelect={handleSelectDestination}
              />
            ))}
          </div>

          <p className="location-disclaimer">{LOCATION_DISCLAIMER}</p>
        </div>
      </div>
    </section>
  );
}
