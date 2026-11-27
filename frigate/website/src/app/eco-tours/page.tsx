import type { Metadata } from "next";
import Link from "next/link";
import { eco } from "@/content/eco";
import { boat } from "@/content/boat";
import { BookingBand, IconList, Notes, PageHeader, Photo, Tiles } from "@/components/ui";

export const metadata: Metadata = {
  title: "Eco Tours, Shelling & Lunch Trips from Sanibel",
  description:
    "Eco tours, shelling trips and lunch by boat around Sanibel, Captiva and Pine Island Sound. Visit North Captiva, Cayo Costa and Cabbage Key, islands you can only reach by water. Up to 3 guests.",
  alternates: { canonical: "/eco-tours" },
};

export default function EcoToursPage() {
  return (
    <>
      <PageHeader label={eco.label} title={eco.pageTitle} lede={eco.pageLede} art="emblem" book={false}>
        <Link href="/book?trip=eco-tour" data-book className="btn btn-primary rise mt-7" style={{ animationDelay: "0.2s" }}>
          Plan an eco tour
        </Link>
      </PageHeader>

      <section aria-labelledby="eco-page-title" className="py-20 md:py-28">
        <div className="shell grid items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-[3px] bg-seafoam-pale sm:aspect-[5/4] lg:aspect-square">
              <Photo
                photo={{ src: boat.photo2.src, alt: "The Frigate skiff anchored on a clear flat in Pine Island Sound", position: "50% 55%" }}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <h2 id="eco-page-title" className="display-lg brush mt-4">
              A day on the islands
            </h2>
            <div className="mt-5 space-y-4 text-[1.0625rem] text-ink-soft">
              {eco.pageBody.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Notes rows={eco.pageNotes} />
            <Link href="/book?trip=eco-tour" data-book className="btn btn-primary mt-8">
              Plan an eco tour
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="eco-kinds-title" className="border-y border-tan/50 bg-seafoam-pale/70 py-16 md:py-20">
        <div className="shell">
          <div className="max-w-2xl">
            <p className="label text-orange-ink">Trips</p>
            <h2 id="eco-kinds-title" className="display-md mt-3">
              Ways to spend the day
            </h2>
          </div>
          <Tiles items={eco.kinds} />
        </div>
      </section>

      <section aria-labelledby="eco-islands-title" className="py-20 md:py-28">
        <div className="shell max-w-3xl">
          <p className="label text-orange-ink">Boat-only islands</p>
          <h2 id="eco-islands-title" className="display-md mt-3">
            Islands you can only reach by water
          </h2>
          <IconList items={eco.islands} />
        </div>
      </section>

      <BookingBand />
    </>
  );
}
