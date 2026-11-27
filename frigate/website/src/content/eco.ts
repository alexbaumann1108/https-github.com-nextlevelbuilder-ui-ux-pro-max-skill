/** Eco tours, shelling and lunch trips (home section and /eco-tours). */
export const eco = {
  label: "Eco tours",
  homeTitle: "Eco tours, shelling & lunch trips",
  pageTitle: "Eco Tours, Shelling & Lunch Trips from Sanibel",
  pageLede:
    "Explore the islands of Pine Island Sound by boat. Go shelling, sightseeing or out to lunch on an island you can only reach by water, or mix in a little fishing.",
  homeBody: [
    "Not everyone in your group wants to fish all day. We also run eco tours around Sanibel, Captiva and Pine Island Sound: shelling trips, sightseeing, and lunch by boat at local favorites like Cabbage Key, the Mainstay on North Captiva and Phuzzy's on Pine Island.",
    "Some of the best places in Southwest Florida can only be reached by water. Islands like North Captiva, Cayo Costa and Cabbage Key have no bridges, so the only way there is by boat, or a small plane for North Captiva.",
    "Want a little of both? Combine some fishing with shelling or lunch on the islands, and we'll be happy to plan the day around it.",
  ],
  pageBody: [
    "Not everyone in your group wants to fish all day. Our eco tours take you around Sanibel, Captiva and Pine Island Sound on a shallow-water skiff that gets close to the beaches, sandbars and mangrove islands.",
    "Some of the best places in Southwest Florida can only be reached by water. Islands like North Captiva, Cayo Costa and Cabbage Key have no bridges, so the only way there is by boat, or a small plane for North Captiva.",
    "Want a little of both? Combine some fishing with shelling or lunch on the islands, and we'll be happy to plan the day around it.",
  ],
  homeNotes: [
    { label: "Trips", value: "Shelling, sightseeing, lunch by boat, or a mix with fishing" },
    { label: "Lunch", value: "Cabbage Key, the Mainstay on North Captiva, Phuzzy's on Pine Island" },
    { label: "Guests", value: "Up to 3 per boat" },
    { label: "Groups", value: "Bigger group? We offer multi-boat trips" },
  ],
  pageNotes: [
    { label: "Trips", value: "Shelling, sightseeing, lunch by boat, or a mix with fishing" },
    { label: "Guests", value: "Up to 3 per boat" },
    { label: "Groups", value: "Bigger group? We offer multi-boat trips" },
  ],
  kinds: [
    { title: "Shelling trips", body: "Run out to quiet island beaches and sandbars to look for shells away from the crowds." },
    { title: "Sightseeing", body: "Cruise the mangrove islands, bays and passes of Pine Island Sound with a local captain." },
    { title: "Lunch by boat", body: "Tie up for lunch at local favorites like Cabbage Key, the Mainstay on North Captiva or Phuzzy's on Pine Island." },
    { title: "Fish and explore", body: "Spend part of the day fishing on fly or spinning tackle, and the rest shelling or at lunch." },
  ],
  islands: ["North Captiva", "Cayo Costa", "Cabbage Key"],
  /** Booking form "Type of trip" options for eco trips. */
  options: [
    { value: "eco-tour", label: "Eco tour & sightseeing" },
    { value: "shelling", label: "Shelling trip" },
    { value: "lunch", label: "Lunch trip" },
    { value: "combo", label: "Fishing plus shelling or lunch" },
  ],
} as const;

/** Trip types that aren't fishing-only: up to 3 guests instead of 2 anglers. */
export const ecoTripValues: string[] = eco.options.map((o) => o.value);
export const maxGuests = (experience: string) => (ecoTripValues.includes(experience) ? 3 : 2);
