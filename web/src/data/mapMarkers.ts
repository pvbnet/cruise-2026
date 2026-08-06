import type { MapId, MapMarker } from "../types";

export const MAP_IMAGES: Record<MapId, string> = {
  cruise: "/assets/ancient-mediterranean-treasures-cruise-map.png",
  netherlands: "/assets/netherlands-map.jpg",
  "western-usa": "/assets/western-usa-map.jpg",
};

export const cruiseMarkers: Record<string, MapMarker> = {
  athens: { left: "43%", top: "52%", label: "Athens (Piraeus)" },
  heraklion: { left: "50%", top: "88%", label: "Heraklion" },
  rhodes: { left: "66%", top: "72%", label: "Rhodes" },
  kusadasi: { left: "62%", top: "50%", label: "Kuşadası" },
  canakkale: { left: "55%", top: "24%", label: "Çanakkale" },
  istanbul: { left: "72%", top: "8%", label: "Istanbul" },
};

export const netherlandsMarkers: Record<string, MapMarker> = {
  amsterdam: { left: "53%", top: "41%", label: "Amsterdam" },
};

export const westernUsaMarkers: Record<string, MapMarker> = {
  portland: { left: "16%", top: "30%", label: "Portland, OR" },
};

export function getMarker(
  mapId: MapId,
  highlightKey: string,
): MapMarker | undefined {
  switch (mapId) {
    case "cruise":
      return cruiseMarkers[highlightKey];
    case "netherlands":
      return netherlandsMarkers[highlightKey];
    case "western-usa":
      return westernUsaMarkers[highlightKey];
  }
}
