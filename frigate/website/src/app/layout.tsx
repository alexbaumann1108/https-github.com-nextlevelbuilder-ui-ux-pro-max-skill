import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site, siteUrl } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LocalBusinessJsonLd } from "@/components/json-ld";
import "./globals.css";

// Frigate font family (owner supplied). Display: headings. Sans: everything
// else, and the small uppercase labels. Display is respaced so letters like W
// don't leave gaps (see frigate/brand/fonts/frigate-font-family).
const frigateDisplay = localFont({
  src: "../fonts/Frigate-Display.woff2",
  variable: "--font-display-face",
  weight: "800",
  style: "italic",
  display: "swap",
});

const frigateSans = localFont({
  src: "../fonts/Frigate-Sans.woff2",
  variable: "--font-text-face",
  weight: "500",
  style: "normal",
  display: "swap",
});

const description =
  "Fly and light tackle fishing charters on Sanibel Island, Florida. Sight fishing for beach snook, tarpon and backcountry redfish around Sanibel, Captiva, Pine Island Sound and Fort Myers.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sanibel Island Fishing Charters | Fly & Light Tackle | Frigate",
    template: "%s | Frigate Fly & Light Tackle Charters",
  },
  description,
  keywords: [
    "Sanibel Island fishing charters",
    "Sanibel fishing guide",
    "Southwest Florida fly fishing",
    "Captiva fishing charter",
    "Pine Island Sound fishing",
    "snook fishing Sanibel",
    "tarpon fishing Sanibel",
    "redfish fishing Fort Myers",
    "inshore fishing charter Florida",
    "light tackle fishing",
  ],
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
    title: "Frigate Fly & Light Tackle Charters, Sanibel Island",
    description,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f4eee1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${frigateDisplay.variable} ${frigateSans.variable}`}>
      <body className="flex min-h-svh flex-col">
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}
