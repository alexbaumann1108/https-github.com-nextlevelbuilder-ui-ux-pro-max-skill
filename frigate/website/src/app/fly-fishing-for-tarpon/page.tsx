import type { Metadata } from "next";
import Link from "next/link";
import { tarponGuide } from "@/content/gear";
import { tarponFaq } from "@/content/faq";
import { BookingBand, FaqSection, Notes, PageHeader, Photo, Tiles } from "@/components/ui";

export const metadata: Metadata = {
  title: "Fly Fishing for Tarpon on Sanibel Island",
  description:
    "Fly fishing for tarpon on Sanibel and Captiva: big tarpon from late March through August, juveniles year-round. Recommended fly rods and flies, and how we release every fish.",
  alternates: { canonical: "/fly-fishing-for-tarpon" },
};

export default function TarponPage() {
  const g = tarponGuide;
  return (
    <>
      <PageHeader label={g.label} title={g.title} lede={g.lede} art="emblem" book={false}>
        <Link href="/book?trip=tarpon" data-book className="btn btn-primary rise mt-7" style={{ animationDelay: "0.2s" }}>
          Book a tarpon trip
        </Link>
      </PageHeader>

      <section id="tarpon-season" aria-labelledby="season-title" className="scroll-mt-24 py-20 md:py-28">
        <div className="shell grid items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-[3px] bg-seafoam-pale sm:aspect-[5/4] lg:aspect-square">
              <Photo photo={g.photo} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <h2 id="season-title" className="display-lg brush mt-4">
              {g.seasonTitle}
            </h2>
            <div className="mt-5 space-y-4 text-[1.0625rem] text-ink-soft">
              {g.season.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Notes rows={g.notes} />
            <Link href="/book?trip=tarpon" data-book className="btn btn-primary mt-8">
              Book a tarpon trip
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="tackle-title" className="border-y border-tan/50 bg-seafoam-pale/70 py-16 md:py-20">
        <div className="shell">
          <div className="max-w-2xl">
            <p className="label text-orange-ink">Tackle</p>
            <h2 id="tackle-title" className="display-md mt-3">
              Tarpon fly rods and flies
            </h2>
            <p className="mt-4 text-ink-soft">
              All tarpon tackle is provided. If you&apos;d like to bring your own, this is
              what we use. See{" "}
              <Link href="/what-to-bring" className="link font-bold text-ink">
                what to bring
              </Link>{" "}
              for the full list.
            </p>
          </div>
          <Tiles items={g.tackle} columns={3} />
        </div>
      </section>

      <FaqSection id="tfaq" title="Tarpon on fly FAQ" items={tarponFaq} />

      <BookingBand />
    </>
  );
}
