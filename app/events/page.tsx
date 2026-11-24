import type { Metadata } from "next";
import { CalendarDays, Clock3, MapPin, Maximize2 } from "lucide-react";
import { AdmissionsCta } from "@/components/AdmissionsCta";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { InteriorHero } from "@/components/InteriorHero";
import { ManagedImage as Image } from "@/components/ManagedImage";
import { SectionHeading } from "@/components/SectionHeading";
import { getPublishedEvents } from "@/db/dashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Upcoming Events | Shah Lalji Nangpar Academy",
  description: "See upcoming events, activities and important dates at Shah Lalji Nangpar Academy.",
  alternates: { canonical: "/events" },
};

export default async function EventsPage() {
  let events = [] as Awaited<ReturnType<typeof getPublishedEvents>>;
  try {
    events = await getPublishedEvents();
  } catch {
    // The designed empty state keeps this page usable before its migration runs.
  }

  return (
    <>
      <Header />
      <main>
        <InteriorHero
          eyebrow="School Calendar"
          title={<>What’s coming <span className="italic text-school-gold">next.</span></>}
          description="Keep up with the gatherings, competitions, performances and important dates that bring our school community together."
          image="/images/school/campus-assembly.webp"
          imageKey="events.hero"
          imageAlt="SLNA learners gathered for a school event"
          compact
        />

        <section className="bg-school-cream py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <SectionHeading
              eyebrow="Upcoming Events"
              title={<>Dates for your <span className="italic text-school-navy">diary.</span></>}
              description="Event details are published by the school team and may be updated as arrangements are confirmed."
              compact
            />

            {events.length ? (
              <div className="mt-10 space-y-6 sm:mt-12">
                {events.map((event) => (
                    <article key={event.id} className="grid overflow-hidden border border-school-navy/15 bg-white shadow-sm md:grid-cols-[minmax(270px,0.82fr)_minmax(0,1.18fr)]">
                      <a
                        href={event.image}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View the full ${event.title} poster in a new tab`}
                        className="group relative flex min-h-[360px] items-center justify-center overflow-hidden bg-school-navy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-school-red sm:min-h-[430px] md:min-h-[460px]"
                      >
                        <Image
                          src={event.image}
                          imageKey={`event.${event.slug}.image`}
                          alt={event.alt}
                          fill
                          unoptimized
                          sizes="(max-width: 768px) 100vw, 42vw"
                          className="object-contain"
                        />
                        <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-school-navy px-3 py-2 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-white shadow-lg transition-colors group-hover:bg-school-red">
                          <Maximize2 aria-hidden="true" className="size-4" />
                          View full poster
                        </span>
                      </a>
                      <div className="self-center p-6 sm:p-8 lg:p-10">
                        <p className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.15em] text-school-red">
                          <CalendarDays aria-hidden="true" className="size-4" />
                          {formatEventDate(event.startsAt)}
                        </p>
                        <h2 className="mt-3 font-serif text-3xl tracking-[-0.03em] text-school-ink sm:text-[2.15rem]">{event.title}</h2>
                        <p className="mt-3 text-base leading-7 text-school-muted">{event.summary}</p>
                        <div className="mt-5 grid gap-3 border-t border-school-navy/10 pt-4 text-sm text-school-ink sm:grid-cols-2">
                          <span className="flex items-center gap-3"><Clock3 aria-hidden="true" className="size-4 text-school-red" />{formatEventTime(event.startsAt, event.endsAt)}</span>
                          <span className="flex items-center gap-3"><MapPin aria-hidden="true" className="size-4 text-school-red" />{event.location}</span>
                        </div>
                        <p className="mt-5 whitespace-pre-line text-base leading-7 text-school-ink">{event.description}</p>
                      </div>
                    </article>
                ))}
              </div>
            ) : (
              <div className="mt-14 border-l-4 border-school-gold bg-white p-8 sm:p-10">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-school-red">Calendar update</p>
                <h2 className="mt-3 font-serif text-3xl text-school-ink">New dates will appear here soon.</h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-school-muted">The school team is preparing the next set of events. Please check back, or contact the academy for a specific date.</p>
              </div>
            )}
          </div>
        </section>
        <AdmissionsCta title="Come and experience the academy." description="Arrange a visit and meet the people behind our learning community." />
      </main>
      <Footer />
    </>
  );
}

function formatEventDate(value: string) {
  return new Intl.DateTimeFormat("en-KE", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Nairobi" }).format(new Date(value));
}

function formatEventTime(start: string, end: string | null) {
  const formatter = new Intl.DateTimeFormat("en-KE", { hour: "numeric", minute: "2-digit", timeZone: "Africa/Nairobi" });
  return end ? `${formatter.format(new Date(start))} – ${formatter.format(new Date(end))}` : formatter.format(new Date(start));
}
