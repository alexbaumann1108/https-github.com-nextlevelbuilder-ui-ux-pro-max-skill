/**
 * Business details. Everything here appears on the public site.
 */
export const site = {
  name: "Frigate Fly & Light Tackle Charters",
  shortName: "Frigate",
  tagline: "Fly & light tackle charters on Sanibel Island",
  location: "Sanibel Island, Florida",
  serviceArea: ["Sanibel", "Captiva", "Pine Island Sound", "Fort Myers", "Cape Coral", "Fort Myers Beach", "Estero Bay"],
  /** Last line of the "Waters we fish" list on the home page. */
  serviceAreaMore: "and the surrounding Southwest Florida waters, Naples to Pine Island",
  /** "Where we fish" section: the paragraph and the place tags. */
  whereWeFish:
    "Trips cover Sanibel, Captiva and Pine Island Sound, and reach Fort Myers, Cape Coral, Fort Myers Beach and Estero Bay. Anglers staying in Naples, Estero and Bonita Springs fish with us too.",
  mapAreas: ["Sanibel", "Captiva", "Pine Island Sound", "Fort Myers", "Cape Coral", "Fort Myers Beach", "Estero Bay", "Naples"],
  serviceAreaSummary:
    "Sanibel, Captiva, Pine Island Sound, Fort Myers and the surrounding Southwest Florida waters",
  phone: "(704) 999-0571",
  phoneHref: "tel:+17049990571",
  email: "CaptainAlex@frigatefly.com",
  instagram: { handle: "@frigate_fly", url: "https://www.instagram.com/frigate_fly/" },

  /** Sanibel Lighthouse, used for the map and structured data. */
  geo: { lat: 26.4528, lng: -82.0146, label: "26°27′N 82°01′W" },
  mapEmbedUrl:
    "https://www.google.com/maps?q=Sanibel+Island,+FL&z=11&output=embed",
  mapLinkUrl: "https://www.google.com/maps/place/Sanibel,+FL",

  /**
   * Optional: a link to an online booking platform (FareHarbor, Peek,
   * Checkfront, a Calendly page...). When set, the booking page shows a
   * "Book online" button beside the inquiry form.
   */
  bookingPlatformUrl: null as string | null,

  /**
   * Online booking switch. While false, the booking page shows a
   * "booking opens soon, call or text" note instead of the form, and the
   * server refuses booking requests. Set to true to open booking.
   */
  bookingOpen: false,
};

/**
 * Preview mode shows dashed notes wherever content still needs real
 * details. Turn it off for launch with NEXT_PUBLIC_SHOW_PLACEHOLDERS=false.
 */
export const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS !== "false";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? "https://www.frigatefly.com" : "http://localhost:3000")).replace(/\/$/, "");

/** Every page: the phone menu and the footer. */
export const nav = [
  { href: "/fishery", label: "The Fishery" },
  { href: "/what-to-bring", label: "What to Bring" },
  { href: "/fly-fishing-for-tarpon", label: "Fly Fishing for Tarpon" },
  { href: "/eco-tours", label: "Eco Tours" },
  { href: "/captain", label: "Captain" },
  { href: "/boat", label: "The Boat" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reports", label: "Fishing Reports" },
  { href: "/conditions", label: "Conditions" },
] as const;

/** The shorter list across the top of the page on wide screens. */
export const headerNav = [
  { href: "/fishery", label: "The Fishery" },
  { href: "/fly-fishing-for-tarpon", label: "Fly Fishing for Tarpon" },
  { href: "/eco-tours", label: "Eco Tours" },
  { href: "/what-to-bring", label: "What to Bring" },
  { href: "/captain", label: "Captain" },
  { href: "/gallery", label: "Gallery" },
] as const;
