/** What to bring (/what-to-bring) and the tarpon guide's tackle notes. */
export const gearKits = [
  {
    label: "Inshore · year-round",
    title: "Snook, redfish & trout",
    rows: [
      { label: "Rod", value: "8-weight. We use an 8-weight for almost all of our inshore fishing, whether it's snook, redfish or trout." },
      {
        label: "Line",
        value:
          "Floating. We fish shallow water and often target tailing redfish, so a floating line is the go-to. When the conditions call for an intermediate line, I'll have one ready on the boat.",
      },
      { label: "Leader", value: "9-foot tapered leader, 20 lb" },
    ],
    flies: {
      intro: "Mostly baitfish and shrimp patterns:",
      list: ["EP minnows in white and chartreuse", "Small, lightly weighted shrimp patterns in natural colors", "Gurglers in all colors"],
    },
    note: "Crab patterns are seldom needed.",
    tarponLink: false,
  },
  {
    label: "Beach snook · April to August",
    title: "Beach snook",
    rows: [
      { label: "Rod", value: "8-weight, the same rod we use for the rest of our inshore fishing." },
      { label: "Line", value: "Intermediate. On the beach we fish an intermediate line most of the time." },
    ],
    flies: null,
    note: "",
    tarponLink: false,
  },
  {
    label: "Tarpon season · late March to August",
    title: "Tarpon",
    rows: [
      {
        label: "Rod",
        value: "11- or 12-weight. We recommend every angler fish an 11 or 12 during tarpon season. If the situation calls for a 10-weight, I have one on the boat.",
      },
    ],
    flies: {
      intro: "",
      list: ["Larger EP minnows", "Tarpon toads with marabou or rabbit strip", "Other baitfish patterns", "Worm imitations, at times"],
    },
    note: "",
    tarponLink: true,
  },
];

export const personalItems = [
  "A good pair of polarized sunglasses",
  "Sunscreen",
  "A hat",
  "A snack or two",
  "Wading shoes for beach snook trips",
];

export const tarponGuide = {
  label: "Fly fishing for tarpon",
  title: "Fly Fishing for Tarpon on Sanibel Island",
  lede: "Big, acrobatic and unforgettable on a fly rod, tarpon are the fish people travel to Florida for. Every spring and summer they run the beaches and the bay around Sanibel and Captiva, and that's where we chase them on fly.",
  photo: {
    src: "/photos/tarpon-on-fly-boatside-leader.jpg",
    alt: "A tarpon caught on fly, held beside the boat before release",
    position: "50% 45%",
  },
  seasonTitle: "Tarpon season on Sanibel",
  season: [
    "The big tarpon are seasonal. They show up on the beaches and in the bay around Sanibel and Captiva in late March and stay through August. That's when we chase them on fly, sight casting to fish rolling and cruising in clear, shallow water. Prefer spinning gear? We fish for tarpon with spinning rods too.",
    "A tarpon on fly is the biggest fish most anglers will ever hook in shallow water. The eat is visual, the jumps are huge, and the fight is a test for any angler.",
    "Juvenile tarpon are here year-round in the backcountry, so there's a chance at a tarpon in every season.",
  ],
  notes: [
    { label: "Where", value: "The beaches of Sanibel and Captiva and Pine Island Sound" },
    { label: "Season", value: "Big tarpon late March to August; juveniles year-round" },
    { label: "Rod", value: "11- or 12-weight; a 10-weight when the situation calls for it" },
    { label: "Release", value: "Always. Tarpon over 40 inches stay in the water" },
  ],
  tackle: [
    { title: "Fly rods", body: "We recommend every angler fish an 11- or 12-weight during tarpon season. If there's a situation for a 10-weight, I have one on the boat." },
    { title: "Flies", body: "Larger EP minnows, tarpon toads with marabou or rabbit strip, other baitfish patterns, and at times worm imitations." },
    {
      title: "Always released",
      body: "Tarpon in Florida are catch-and-release. By FWC rule, any tarpon over 40 inches must stay in the water, so photos are taken with the fish beside the boat.",
    },
  ],
};
