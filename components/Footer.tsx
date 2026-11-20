import { ManagedImage as Image } from "@/components/ManagedImage";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { creator, educationLinks, navigation, school } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-school-ink text-white">
      <div className="border-b border-white/12">
        <div className="mx-auto grid max-w-[1440px] gap-px bg-white/12 px-4 sm:px-6 md:grid-cols-3 lg:px-10">
          <a
            href={school.phoneHref}
            className="group flex items-start gap-4 bg-school-ink px-1 py-6 transition-colors hover:bg-school-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-school-gold sm:min-h-32 sm:px-6 sm:py-8"
          >
            <Phone
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 text-school-gold"
            />
            <span>
              <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white/45">
                Call admissions
              </span>
              <span className="mt-2 block font-serif text-xl text-white">
                {school.phoneDisplay}
              </span>
            </span>
          </a>
          <a
            href={school.emailHref}
            className="group flex items-start gap-4 bg-school-ink px-1 py-6 transition-colors hover:bg-school-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-school-gold sm:min-h-32 sm:px-6 sm:py-8"
          >
            <Mail
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 text-school-gold"
            />
            <span>
              <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white/45">
                Email the school
              </span>
              <span className="mt-2 block break-all font-serif text-xl text-white">
                {school.email}
              </span>
            </span>
          </a>
          <div className="flex items-start gap-4 bg-school-ink px-1 py-6 sm:min-h-32 sm:px-6 sm:py-8">
            <MapPin
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 text-school-gold"
            />
            <span>
              <span className="block text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white/45">
                Find us
              </span>
              <span className="mt-2 block font-serif text-xl leading-7 text-white">
                {school.address}
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2 lg:grid-cols-12 lg:px-10 lg:py-20">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-4">
            <Image
              src="/images/school-logo.png"
              imageKey="global.footer.logo"
              alt=""
              width={90}
              height={90}
              unoptimized
              className="h-[78px] w-[78px] object-contain"
            />
            <div>
              <p className="max-w-[220px] text-sm font-extrabold uppercase leading-[1.35] tracking-[0.09em]">
                {school.name}
              </p>
              <p className="mt-2 text-[0.67rem] font-bold uppercase tracking-[0.18em] text-school-gold">
                {school.motto}
              </p>
            </div>
          </div>
          <p className="mt-7 max-w-sm text-sm leading-7 text-white/58">
            {school.description}
          </p>
          <div className="mt-7 flex gap-2">
            {[
              {
                label: "Facebook",
                href: school.social.facebook,
                platform: "facebook" as const,
              },
              {
                label: "Instagram",
                href: school.social.instagram,
                platform: "instagram" as const,
              },
              {
                label: "LinkedIn",
                href: school.social.linkedin,
                platform: "linkedin" as const,
              },
            ].map(({ label, href, platform }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                className="flex size-11 items-center justify-center border border-white/15 text-white/70 transition-colors hover:border-school-gold hover:bg-school-gold hover:text-school-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-school-gold"
              >
                <SocialIcon platform={platform} />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 lg:col-start-6">
          <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-school-gold">
            Quick links
          </h2>
          <ul className="mt-6 space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-white/62 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-school-gold"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-school-gold">
            Education
          </h2>
          <ul className="mt-6 space-y-3">
            {educationLinks.map((stage) => (
              <li key={stage.href}>
                <a
                  href={stage.href}
                  className="text-sm text-white/62 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-school-gold"
                >
                  {stage.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-school-gold">
            School stories
          </h2>
          <p className="mt-6 text-sm leading-6 text-white/58">
            Explore features from across the academy—from early discovery and
            student life to sport, creativity and learning beyond the classroom.
          </p>
          <Link
            href="/stories"
            className="mt-6 inline-flex items-center gap-3 border-b border-white/25 pb-3 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-school-gold transition-colors hover:border-school-gold hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-school-gold"
          >
            Read our stories
            <span
              className="flex size-8 items-center justify-center border border-white/20"
              aria-hidden="true"
            >
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </div>

      <div className="border-t border-white/12">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-6 text-[0.65rem] uppercase tracking-[0.12em] text-white/38 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>© 2026 {school.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/admissions" className="transition-colors hover:text-white">
              Admissions
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Contact us
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/dashboard" className="transition-colors hover:text-white">
              Staff dashboard
            </Link>
            {creator.portfolioUrl ? (
              <a
                href={creator.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="text-school-gold transition-colors hover:text-white"
              >
                Created by {creator.name}
              </a>
            ) : (
              <span
                className="text-school-gold"
                title="Portfolio link will be added when the new portfolio is ready"
              >
                Created by {creator.name}
              </span>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  platform,
}: {
  platform: "facebook" | "instagram" | "linkedin";
}) {
  if (platform === "facebook") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.099 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.414c0-3.025 1.792-4.696 4.533-4.696 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.931-1.956 1.887v2.261h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.099 24 12.073Z" />
      </svg>
    );
  }

  if (platform === "instagram") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-4 fill-none stroke-current"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM6.964 20.452H3.71V9h3.254v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}
