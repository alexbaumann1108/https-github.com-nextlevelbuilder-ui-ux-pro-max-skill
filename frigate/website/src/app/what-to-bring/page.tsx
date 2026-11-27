import type { Metadata } from "next";
import Link from "next/link";
import { gearKits, personalItems } from "@/content/gear";
import { BookingBand, IconList, Notes, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "What to Bring: Fly Rods, Flies & Gear for Sanibel",
  description:
    "All gear is provided on our Sanibel fly and light tackle charters. Bringing your own? Our recommended fly rods, lines, leaders and flies for snook, redfish, trout and tarpon, plus what else to pack.",
  alternates: { canonical: "/what-to-bring" },
};

export default function WhatToBringPage() {
  return (
    <>
      <PageHeader
        label="What to bring"
        title="We supply all the gear"
        lede="Every rod, reel, line, leader and fly you need is on the boat, so you don't have to bring a thing. Fly fishing can get technical, though, so if you'd like to fish your own tackle, here's exactly what we recommend."
        art="emblem"
      />

      <section aria-labelledby="gear-title" className="py-20 md:py-28">
        <div className="shell">
          <div className="max-w-2xl">
            <p className="label text-orange-ink">Fishing gear</p>
            <h2 id="gear-title" className="display-md mt-3">
              If you bring your own
            </h2>
            <p className="mt-4 text-ink-soft">
              These are our recommendations for Sanibel, Captiva and Pine Island Sound.
              Everything on this list is also on the boat.
            </p>
          </div>
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            {gearKits.map((k) => (
              <div key={k.title} className="rounded-[3px] border-[1.5px] border-tan bg-paper/80 p-6 sm:p-10">
                <p className="label text-orange-ink">{k.label}</p>
                <h3 className="brush mt-2 text-[2.2rem]">{k.title}</h3>
                <Notes
                  rows={[
                    ...k.rows,
                    ...(k.flies
                      ? [
                          {
                            label: "Flies",
                            value: (
                              <>
                                {k.flies.intro}
                                <ul className="mt-2 list-disc space-y-1.5 pl-5 font-normal">
                                  {k.flies.list.map((x) => (
                                    <li key={x}>{x}</li>
                                  ))}
                                </ul>
                              </>
                            ),
                          },
                        ]
                      : []),
                  ]}
                />
                {k.note && <p className="mt-4 text-sm text-ink-soft">{k.note}</p>}
                {k.tarponLink && (
                  <p className="mt-4 text-sm text-ink-soft">
                    More on tarpon tackle in our{" "}
                    <Link href="/fly-fishing-for-tarpon" className="link font-bold text-ink">
                      guide to fly fishing for tarpon
                    </Link>
                    .
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="personal-title" className="border-y border-tan/50 bg-seafoam-pale/70 py-16 md:py-20">
        <div className="shell max-w-3xl">
          <p className="label text-orange-ink">Everything else</p>
          <h2 id="personal-title" className="display-md mt-3">
            Personal items
          </h2>
          <IconList items={personalItems} />
          <p className="mt-6 text-ink-soft">Water is provided.</p>
        </div>
      </section>

      <BookingBand />
    </>
  );
}
