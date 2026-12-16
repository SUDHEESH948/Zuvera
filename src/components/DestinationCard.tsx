"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  ConnectivityDestination,
  HOTEL_LOCATION,
  getDestinationDirectionsUrl,
} from "@/config/location";

interface DestinationCardProps {
  destination: ConnectivityDestination;
  isSelected: boolean;
  index: number;
  onSelect: (id: string) => void;
}

export function DestinationCard({
  destination,
  isSelected,
  index,
  onSelect,
}: DestinationCardProps) {
  const directionsUrl = getDestinationDirectionsUrl(destination.mapsOrigin);

  return (
    <article
      className={`loc-card ${isSelected ? "is-selected" : ""}`}
      style={{ ["--stagger" as string]: `${index * 90}ms` }}
    >
      <button
        type="button"
        className="loc-card-select"
        onClick={() => onSelect(destination.id)}
        aria-pressed={isSelected}
        aria-label={`Preview ${destination.name} route on map, ${destination.distance}, ${destination.drivingTime}`}
      >
        <span className="loc-card-media">
          <Image
            src={destination.imageSrc}
            alt={destination.imageAlt}
            width={180}
            height={120}
            sizes="(max-width: 700px) 100vw, (max-width: 1050px) 144px, 180px"
            className="loc-card-img"
          />
        </span>

        <span className="loc-card-body">
          <span className="loc-card-name">{destination.name}</span>
          <span className="loc-card-metrics">
            <span className="loc-metric-distance">{destination.distance}</span>
            <span className="loc-metric-sep" aria-hidden="true">
              ·
            </span>
            <span className="loc-metric-time">{destination.drivingTime}</span>
          </span>
        </span>
      </button>

      <div className="loc-card-action">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="loc-card-dir"
          aria-label={`Get directions from ${destination.name} to ${HOTEL_LOCATION.name}`}
          onClick={() => onSelect(destination.id)}
        >
          <span>Get Directions</span>
          <ArrowRight
            size={13}
            strokeWidth={1.75}
            className="loc-dir-arrow"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}
