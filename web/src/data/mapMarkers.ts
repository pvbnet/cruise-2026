import type { MapMarker } from "../types";

export const CRUISE_MAP_IMAGE =
  "/assets/ancient-mediterranean-treasures-cruise-map.png";

export const cruiseMarkers: Record<string, MapMarker> = {
  athens: { left: "43%", top: "52%", label: "Athens (Piraeus)" },
  heraklion: { left: "50%", top: "88%", label: "Heraklion" },
  rhodes: { left: "66%", top: "72%", label: "Rhodes" },
  kusadasi: { left: "62%", top: "50%", label: "Kuşadası" },
  canakkale: { left: "55%", top: "24%", label: "Çanakkale" },
  istanbul: { left: "72%", top: "8%", label: "Istanbul" },
};

export function getMarker(highlightKey: string): MapMarker | undefined {
  return cruiseMarkers[highlightKey];
}
