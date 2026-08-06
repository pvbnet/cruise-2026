import type { TripStage } from "../types";

const WELCOME_PICKUPS =
  "https://traveler.welcomepickups.com/traveler_app/trip/WBAaa5bz/transfer/vBW7J6eqGnkp?travelers_access_token=coyRCyvgL9u4IEcyjRqGsBd-X0UuvSCZk6wOA8nKOr8&utm_campaign=trip_booked_confirmation_v3&utm_medium=email&utm_source=crm_traveler";

const ACROPOLIS_TOUR =
  "https://www.tripadvisor.com/AttractionBookingDetails-a1428497405-a_reservationId.G7Qa__2D__YNSJRK2DS8J76-a_reservationToken.1zras8ukxe6r06dkfcp97zgd8";

const EPHESUS_TOUR =
  "https://www.tripadvisor.com/AttractionBookingDetails-a1431184127-a_reservationId.G81a__2D__4VH8PG6R324ZT-a_reservationToken.do2dj9n6hnwrp1gokay0vaovt";

export const tripStages: TripStage[] = [
  {
    id: "pre-trip",
    kind: "pre",
    title: "Pre-trip",
    location: "Portland, OR",
    summary:
      "Countdown to departure. Final packing, travel documents, and anticipation before flying from Portland to Athens.",
    activities: [],
    detailLinks: [],
    phase: "pre-cruise",
    mapId: "western-usa",
    mapHighlight: "portland",
  },
  {
    id: "day-0",
    kind: "day",
    dayNumber: 0,
    date: "2026-08-17",
    title: "Depart from Portland",
    location: "Portland, OR → Athens",
    summary:
      "Long travel day: two United flights from Portland via Chicago, arriving in Athens the next morning.",
    activities: [
      {
        time: "8:29 AM – 2:40 PM",
        label: "United 2822 — Portland (PDX) → Chicago (ORD)",
      },
      {
        time: "4:20 PM – 10:35 AM (Tue)",
        label: "United 422 — Chicago (ORD) → Athens (ATH)",
      },
    ],
    detailLinks: [],
    phase: "travel",
    localTimezone: "America/Los_Angeles",
    mapId: "western-usa",
    mapHighlight: "portland",
  },
  {
    id: "day-1",
    kind: "day",
    dayNumber: 1,
    date: "2026-08-18",
    title: "Athens, Greece",
    location: "Athens (Piraeus)",
    summary:
      "Arrive in Athens, transfer to the cruise terminal in Piraeus, and board the Viking ship.",
    activities: [
      {
        time: "12 noon",
        label: "Transfer from Airport → Cruise Terminal in Piraeus",
        href: WELCOME_PICKUPS,
      },
      { time: "~2 PM", label: "Board Viking cruise ship" },
    ],
    detailLinks: [],
    phase: "cruise",
    localTimezone: "Europe/Athens",
    mapId: "cruise",
    mapHighlight: "athens",
  },
  {
    id: "day-2",
    kind: "day",
    dayNumber: 2,
    date: "2026-08-19",
    title: "Athens (Piraeus), Greece",
    location: "Athens (Piraeus)",
    summary:
      "Full day in Athens: Acropolis and Parthenon tour in the morning, Viking panoramic tour and Archaeological Museum in the afternoon.",
    activities: [
      {
        time: "9–11 AM",
        label: "Acropolis and Parthenon Guided Walking Tour",
        href: ACROPOLIS_TOUR,
      },
      {
        time: "12:30–4:30 PM",
        label: "Viking tour of Athens (incl. Archaeological Museum)",
      },
    ],
    detailLinks: [],
    phase: "cruise",
    localTimezone: "Europe/Athens",
    mapId: "cruise",
    mapHighlight: "athens",
  },
  {
    id: "day-3",
    kind: "day",
    dayNumber: 3,
    date: "2026-08-20",
    title: "Crete (Heraklion), Greece",
    location: "Heraklion",
    summary:
      "Port day in Heraklion, Crete — Viking tour including the Archaeological Museum.",
    activities: [
      {
        time: "1:15–4:15 PM",
        label: "Viking tour of Heraklion (incl. Archaeological Museum)",
      },
    ],
    detailLinks: [],
    phase: "cruise",
    localTimezone: "Europe/Athens",
    mapId: "cruise",
    mapHighlight: "heraklion",
  },
  {
    id: "day-4",
    kind: "day",
    dayNumber: 4,
    date: "2026-08-21",
    title: "Rhodes, Greece",
    location: "Rhodes",
    summary: "Explore the medieval old town of Rhodes on a Viking-guided walking tour.",
    activities: [
      { time: "12:45–3:15 PM", label: "Viking tour of Rhodes" },
    ],
    detailLinks: [],
    phase: "cruise",
    localTimezone: "Europe/Athens",
    mapId: "cruise",
    mapHighlight: "rhodes",
  },
  {
    id: "day-5",
    kind: "day",
    dayNumber: 5,
    date: "2026-08-22",
    title: "Ephesus (Kuşadası), Turkey",
    location: "Kuşadası",
    summary:
      "Two excursions from Kuşadası: an independent Ancient Ephesus & Mary's House tour in the morning, and a Viking Ephesus tour in the afternoon (to cancel).",
    activities: [
      {
        time: "8:00 AM",
        label: "Ancient Ephesus & Mary's House tour",
        href: EPHESUS_TOUR,
      },
      {
        time: "12:45–3:45 PM",
        label: "Viking tour of Ancient Ephesus (need to cancel)",
      },
    ],
    detailLinks: [],
    phase: "cruise",
    localTimezone: "Europe/Athens",
    mapId: "cruise",
    mapHighlight: "kusadasi",
  },
  {
    id: "day-6",
    kind: "day",
    dayNumber: 6,
    date: "2026-08-23",
    title: "Troy (Çanakkale), Turkey",
    location: "Çanakkale",
    summary:
      "Visit the legendary site of Troy and explore Çanakkale on a Viking shore excursion.",
    activities: [
      {
        time: "12:45–4:45 PM",
        label: "Viking tour of Troy and Çanakkale",
      },
    ],
    detailLinks: [],
    phase: "cruise",
    localTimezone: "Europe/Athens",
    mapId: "cruise",
    mapHighlight: "canakkale",
  },
  {
    id: "day-7",
    kind: "day",
    dayNumber: 7,
    date: "2026-08-24",
    title: "Istanbul, Turkey",
    location: "Istanbul",
    summary:
      "First taste of Istanbul: Cityscape tour featuring Rüstem Pasha Mosque and the Spice Bazaar.",
    activities: [
      {
        time: "12:15–3:30 PM",
        label:
          "Viking Cityscape tour: Rüstem Pasha Mosque and Spice Bazaar",
      },
    ],
    detailLinks: [],
    phase: "cruise",
    localTimezone: "Europe/Istanbul",
    mapId: "cruise",
    mapHighlight: "istanbul",
  },
  {
    id: "day-8",
    kind: "day",
    dayNumber: 8,
    date: "2026-08-25",
    title: "Istanbul, Turkey",
    location: "Istanbul",
    summary:
      "Disembark the Viking ship and spend the day touring Istanbul — Blue Mosque, Bosphorus cruise with lunch, and the Grand Bazaar. First night at the Conrad hotel.",
    activities: [
      { label: "Disembark in Istanbul" },
      {
        time: "All day",
        label:
          "Viking tour: Blue Mosque, Bosphorus cruise & lunch, Grand Bazaar",
      },
      { label: "Conrad hotel — night 1 of 2" },
    ],
    detailLinks: [],
    phase: "istanbul",
    localTimezone: "Europe/Istanbul",
    mapId: "cruise",
    mapHighlight: "istanbul",
  },
  {
    id: "day-9",
    kind: "day",
    dayNumber: 9,
    date: "2026-08-26",
    title: "Istanbul, Turkey",
    location: "Istanbul",
    summary:
      "Free day to explore Istanbul on our own. Second night at the Conrad hotel.",
    activities: [
      { label: "Istanbul on our own" },
      { label: "Conrad hotel — night 2 of 2" },
    ],
    detailLinks: [],
    phase: "istanbul",
    localTimezone: "Europe/Istanbul",
    mapId: "cruise",
    mapHighlight: "istanbul",
  },
  {
    id: "day-10",
    kind: "day",
    dayNumber: 10,
    date: "2026-08-27",
    title: "Istanbul → Amsterdam",
    location: "Istanbul → Amsterdam",
    summary:
      "Check out of the Conrad, fly to Amsterdam, and check in at Hotel Amrath for the first of six nights.",
    activities: [
      {
        label: "Hotel check-out & transfer to Istanbul airport (arranged by Viking)",
      },
      {
        time: "2:55–5:25 PM",
        label: "TK1953 — Istanbul → Amsterdam",
      },
      { label: "Check in at Hotel Amrath, Amsterdam (night 1 of 6)" },
    ],
    detailLinks: [],
    phase: "amsterdam",
    localTimezone: "Europe/Amsterdam",
    mapId: "netherlands",
    mapHighlight: "amsterdam",
  },
  {
    id: "day-11",
    kind: "day",
    dayNumber: 11,
    date: "2026-08-28",
    title: "Amsterdam",
    location: "Amsterdam",
    summary: "First full day in Amsterdam. Staying at Hotel Amrath.",
    activities: [{ label: "Hotel Amrath" }],
    detailLinks: [],
    phase: "amsterdam",
    localTimezone: "Europe/Amsterdam",
    mapId: "netherlands",
    mapHighlight: "amsterdam",
  },
  {
    id: "day-12",
    kind: "day",
    dayNumber: 12,
    date: "2026-08-29",
    title: "Amsterdam",
    location: "Amsterdam",
    summary: "Exploring Amsterdam. Staying at Hotel Amrath.",
    activities: [{ label: "Hotel Amrath" }],
    detailLinks: [],
    phase: "amsterdam",
    localTimezone: "Europe/Amsterdam",
    mapId: "netherlands",
    mapHighlight: "amsterdam",
  },
  {
    id: "day-13",
    kind: "day",
    dayNumber: 13,
    date: "2026-08-30",
    title: "Amsterdam",
    location: "Amsterdam",
    summary: "Exploring Amsterdam. Staying at Hotel Amrath.",
    activities: [{ label: "Hotel Amrath" }],
    detailLinks: [],
    phase: "amsterdam",
    localTimezone: "Europe/Amsterdam",
    mapId: "netherlands",
    mapHighlight: "amsterdam",
  },
  {
    id: "day-14",
    kind: "day",
    dayNumber: 14,
    date: "2026-08-31",
    title: "Amsterdam",
    location: "Amsterdam",
    summary: "Exploring Amsterdam. Staying at Hotel Amrath.",
    activities: [{ label: "Hotel Amrath" }],
    detailLinks: [],
    phase: "amsterdam",
    localTimezone: "Europe/Amsterdam",
    mapId: "netherlands",
    mapHighlight: "amsterdam",
  },
  {
    id: "day-15",
    kind: "day",
    dayNumber: 15,
    date: "2026-09-01",
    title: "Amsterdam",
    location: "Amsterdam",
    summary: "Last full day in Amsterdam. Staying at Hotel Amrath.",
    activities: [{ label: "Hotel Amrath" }],
    detailLinks: [],
    phase: "amsterdam",
    localTimezone: "Europe/Amsterdam",
    mapId: "netherlands",
    mapHighlight: "amsterdam",
  },
  {
    id: "day-16",
    kind: "day",
    dayNumber: 16,
    date: "2026-09-02",
    title: "Depart from Amsterdam",
    location: "Amsterdam → Portland",
    summary:
      "Fly home from Amsterdam via San Francisco — two United flights back to Portland.",
    activities: [
      {
        time: "2:50–4:50 PM",
        label: "UA969 — Amsterdam → San Francisco",
      },
      {
        time: "6:55–8:50 PM",
        label: "UA2262 — San Francisco → Portland, OR",
      },
    ],
    detailLinks: [],
    phase: "travel",
    localTimezone: "Europe/Amsterdam",
    mapId: "netherlands",
    mapHighlight: "amsterdam",
  },
  {
    id: "post-trip",
    kind: "post",
    title: "Post-trip",
    location: "Portland, OR",
    summary:
      "Back home in Portland. Time to unpack, share photos, and relive the memories.",
    activities: [],
    detailLinks: [],
    phase: "pre-cruise",
    mapId: "western-usa",
    mapHighlight: "portland",
  },
];

export function getStageById(id: string): TripStage | undefined {
  return tripStages.find((s) => s.id === id);
}

export function getStageLabel(stage: TripStage): string {
  if (stage.kind === "pre") return "Pre-trip";
  if (stage.kind === "post") return "Post-trip";
  return `Day ${stage.dayNumber}`;
}
