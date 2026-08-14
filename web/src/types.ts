export type DetailLinkType = "photos" | "instagram" | "diary" | "other";

export type MapOverlay =
  | { type: "corner-label"; text: string }
  | { type: "marker"; highlightKey: string }
  | { type: "none" };

export type TripPhase =
  | "pre-cruise"
  | "cruise"
  | "istanbul"
  | "amsterdam"
  | "travel";

export type Activity = {
  time?: string;
  label: string;
  href?: string;
};

export type DetailLink = {
  label: string;
  href: string;
  type?: DetailLinkType;
};

export type TripStage = {
  id: string;
  kind: "pre" | "day" | "post";
  dayNumber?: number;
  date?: string;
  title: string;
  location?: string;
  summary: string;
  activities: Activity[];
  detailLinks: DetailLink[];
  phase: TripPhase;
  localTimezone?: string;
  mapHighlight?: string;
};

export type MapMarker = {
  left: string;
  top: string;
  label: string;
};

export type StageStatus = "past" | "current" | "future";

export type DiaryEntry = {
  timestamp: Date;
  date: string;
  text: string;
  email?: string;
};
