import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHeader, PlaceholderNote } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: `How ${site.name} handles the details you send through this website.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader label="Privacy" title="Privacy notice" book={false} />
      <section className="py-16 md:py-24">
        <div className="shell max-w-3xl space-y-6 text-ink-soft [&_h2]:mt-10 [&_h2]:text-[1.5rem] [&_h2]:text-ink">
          <PlaceholderNote>
            A starting point only. Have it reviewed for the laws that apply to
            your business, and name the services you use (for example your
            email or booking provider).
          </PlaceholderNote>
          <h2>What we collect</h2>
          <p>
            When you send a booking request or a message, we receive the
            details you enter: your name, email address, phone number, your
            preferred trip, date, time and group size, and anything you
            write in the message box.
          </p>
          <h2>How we use it</h2>
          <p>
            We use these details to reply to you, check availability and
            arrange your trip. From time to time, we may also email you our
            fishing report or a short note about the season and upcoming trips.
            We keep these emails occasional, and every one includes a link to
            unsubscribe. We never sell or share your information.
          </p>
          <h2>How long we keep it</h2>
          <p>
            We keep booking correspondence for as long as needed to arrange
            your trip and meet our record-keeping obligations, then delete it.
          </p>
          <h2>Your choices</h2>
          <p>
            You can unsubscribe from our emails at any time with the link at the
            bottom of each one. You can also ask us to see, correct or delete
            the details we hold about you at any time
            {site.email ? (
              <>
                {" "}by emailing{" "}
                <a className="underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </>
            ) : (
              " using the contact page"
            )}
            .
          </p>
        </div>
      </section>
    </>
  );
}
