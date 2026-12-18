export type DestinationCategory = "airport" | "railway" | "city";

export interface ConnectivityDestination {
  id: string;
  name: string;
  category: DestinationCategory;
  distance: string;
  drivingTime: string;
  imageSrc: string;
  imageAlt: string;
  mapsOrigin: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  /** Normalized coordinates (0-100) for the interactive route preview map */
  mapPosition: {
    x: number;
    y: number;
  };
}

export const HOTEL_LOCATION = {
  name: "Zuwera Suites",
  eyebrow: "DISCOVER OUR LOCATION",
  headingLead: "Perfectly Connected.",
  headingAccent: "Conveniently Located.",
  description:
    "Experience a comfortable and convenient stay in Kolappuram, with easy access to major transportation hubs, airports, railway stations and nearby cities.",
  address: "3W6Q+PF3, NH Kolappuram, Calicut Airport Road, Kerala, India.",
  gpsDms: `11°03'42.4"N 75°56'19.2"E`,
  latitude: 11.0617778,
  longitude: 75.9386667,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=11.0617778,75.9386667",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=11.0617778,75.9386667",
  mapPosition: {
    x: 50,
    y: 52,
  },
} as const;

export const CONNECTIVITY_DESTINATIONS: ConnectivityDestination[] = [
  {
    id: "calicut-airport",
    name: "Calicut International Airport",
    category: "airport",
    distance: "15 km",
    drivingTime: "31 min",
    imageSrc: "/images/connectivity/calicut-airport.webp",
    imageAlt: "Calicut International Airport terminal exterior in Kerala",
    mapsOrigin: "Calicut International Airport, Karipur, Kerala, India",
    coordinates: { lat: 11.1368, lng: 75.9553 },
    mapPosition: { x: 64, y: 24 },
  },
  {
    id: "parappanangadi-railway",
    name: "Parappanangadi Railway Station",
    category: "railway",
    distance: "11 km",
    drivingTime: "23 min",
    imageSrc: "/images/connectivity/parappanangadi-station.webp",
    imageAlt: "Parappanangadi Railway Station entrance surrounded by palms",
    mapsOrigin: "Parappanangadi Railway Station, Kerala, India",
    coordinates: { lat: 11.0537, lng: 75.8559 },
    mapPosition: { x: 20, y: 55 },
  },
  {
    id: "tirur-railway",
    name: "Tirur Railway Station",
    category: "railway",
    distance: "23 km",
    drivingTime: "36 min",
    imageSrc: "/images/connectivity/tirur-station.webp",
    imageAlt: "Tirur Railway Station building and shaded platform in Kerala",
    mapsOrigin: "Tirur Railway Station, Kerala, India",
    coordinates: { lat: 10.9163, lng: 75.9225 },
    mapPosition: { x: 43, y: 84 },
  },
  {
    id: "kottakkal",
    name: "Kottakkal",
    category: "city",
    distance: "13 km",
    drivingTime: "17 min",
    imageSrc: "/images/connectivity/kottakkal.webp",
    imageAlt: "Traditional Malabar architecture and courtyard in Kottakkal, Kerala",
    mapsOrigin: "Kottakkal, Kerala, India",
    coordinates: { lat: 11.0018, lng: 76.0046 },
    mapPosition: { x: 78, y: 69 },
  },
  {
    id: "kozhikode-city",
    name: "Kozhikode City",
    category: "city",
    distance: "35 km",
    drivingTime: "45 min",
    imageSrc: "/images/connectivity/kozhikode-city.webp",
    imageAlt: "Kozhikode Beach promenade and Arabian Sea coastline at golden hour",
    mapsOrigin: "Kozhikode, Kerala, India",
    coordinates: { lat: 11.2588, lng: 75.7804 },
    mapPosition: { x: 24, y: 16 },
  },
];

export const LOCATION_DISCLAIMER =
  "Distances and travel times are approximate and may vary depending on traffic and route conditions.";

export function getDestinationDirectionsUrl(origin: string): string {
  const destination = `${HOTEL_LOCATION.latitude},${HOTEL_LOCATION.longitude}`;
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    origin
  )}&destination=${destination}`;
}
