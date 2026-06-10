"use client";

/**
 * SpeakingPage.tsx
 *
 * COPILOT INTEGRATION INSTRUCTIONS
 * ─────────────────────────────────
 * 1. Place this file at:  app/speaking/page.tsx
 *
 * 2. Add your images to:  public/images/speaking/
 *    Naming convention (replace placeholders when ready):
 *      engagement-1-main.jpg     → DSG Gov House — visitor tag or main photo
 *      engagement-1-photo.jpg    → What you wore / arriving at Gov House
 *      engagement-1-building.jpg → Delta State Government House exterior
 *      engagement-2-main.jpg     → Commissioner presentation — you in the room
 *      engagement-2-photo.jpg    → What you wore at Commissioner meeting
 *      engagement-2-building.jpg → Delta State Government Secretariat
 *      engagement-3-main.jpg     → NDDC presentation — you presenting
 *      engagement-3-photo.jpg    → What you wore at NDDC
 *      engagement-3-building.jpg → NDDC office building
 *
 * 3. Update the `src` fields inside ENGAGEMENTS below when images are ready.
 *    Placeholder images show a styled empty state until then.
 *
 * 4. Connect this page to your nav — in your layout or Navbar component,
 *    ensure the "Speaking" link points to href="/speaking"
 *
 * 5. The visitor tag for engagement 1 is already committed at:
 *    public/images/speaking/engagement-1-main.jpg
 *    (copy Visitor_Tag_for_DSG.png there and rename it)
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type BadgeVariant = "amber" | "teal" | "green";

interface EngagementImage {
  src: string;       // path under /public — e.g. "/images/speaking/engagement-1-main.jpg"
  alt: string;
  placeholder?: string; // hint shown when src is empty string ""
}

interface Engagement {
  id: string;
  date: string;
  title: string;
  venue: string;
  audience: string;
  format: string;
  description: string;
  badge: { label: string; variant: BadgeVariant };
  images: {
    main: EngagementImage;
    photoA: EngagementImage;
    photoB: EngagementImage;
  };
  artifact?: {
    src: string;
    alt: string;
    caption: string;
  };
  callout?: string;
}

// ─── Engagement data — update src paths when images are ready ─────────────────

const ENGAGEMENTS: Engagement[] = [
  {
    id: "delta-state-gov",
    date: "May 11, 2026",
    title: "Tarié Governance Intelligence System — Government Presentation",
    venue: "Delta State Government House, Asaba, Nigeria",
    audience:
      "Government officials, Delta State; including the Principal Secretary to the Delta State Government",
    format: "Invited presentation (following submission of formal proposal)",
    description:
      "Presented Tarié's governance intelligence platform directly to Delta State Government officials at Government House, Asaba. The engagement included a direct audience with the Principal Secretary to the Delta State Government — a significant milestone in Tarié's path to deploying Africa's first citizen-government intelligence system across Delta State's 25 Local Government Areas. Pilot discussions are ongoing.",
    badge: { label: "Pilot discussions ongoing", variant: "amber" },
    images: {
      main: {
        src: "/images/speaking/engagement-1-main.jpg",
        alt: "Visitor credential at Delta State Government House — PSG Office, DTGH/DOP/043, May 2026",
        placeholder: "Visitor tag / arrival photo",
      },
      photoA: {
        src: "", // ← add your photo when ready
        alt: "Karen at Delta State Government House, May 2026",
        placeholder: "Your photo — what you wore",
      },
      photoB: {
        src: "", // ← add building photo when ready
        alt: "Delta State Government House, Asaba",
        placeholder: "Government House exterior",
      },
    },
    artifact: {
      src: "/images/speaking/engagement-1-main.jpg",
      alt: "Delta State Government House visitor credential — PSG Office, DTGH/DOP/043",
      caption: "Visitor credential, DSG, May 2026",
    },
  },
  {
    id: "commissioner-lga",
    date: "May 5, 2026",
    title: "Modernizing Local Governance Processes — Commissioner Presentation",
    venue:
      "Directorate of Local Government & Chieftaincy Affairs, Delta State Government Secretariat, Asaba",
    audience:
      "Commissioner for Local Government & Chieftaincy Affairs + 5 directorate team members",
    format:
      "Invited presentation (Commissioner received and reviewed formal proposal before extending invitation)",
    description:
      "Presented to the Commissioner and Directorate of Local Government and Chieftaincy Affairs, Delta State — one of the most strategically significant engagements to date. Local government officials are the closest tier of governance to citizens, making their adoption of the Tarié Intelligence Dashboard the highest-impact entry point for the pilot. Following the meeting, a formal request to convene all 25 Local Government Chairmen for a full presentation was submitted. That engagement is forthcoming.",
    badge: { label: "Convening 25 LGA Chairmen — upcoming", variant: "teal" },
    images: {
      main: {
        src: "", // ← add your main photo when ready
        alt: "Karen presenting at the Directorate of Local Government & Chieftaincy Affairs, May 2026",
        placeholder: "You presenting / in the room",
      },
      photoA: {
        src: "", // ← add your photo when ready
        alt: "Karen at the Commissioner meeting, May 2026",
        placeholder: "Your photo — what you wore",
      },
      photoB: {
        src: "", // ← add building photo when ready
        alt: "Delta State Government Secretariat, Asaba",
        placeholder: "Secretariat building / signage",
      },
    },
    callout:
      "Delta State has 25 Local Government Areas. Getting LGA chairmen on the dashboard isn't just a product win — it's democratic infrastructure at scale.",
  },
  {
    id: "nddc",
    date: "February 18, 2026",
    title: "Tarié Governance Initiative — NDDC Presentation",
    venue: "Niger Delta Development Commission (NDDC), Delta State",
    audience: "Deputy Director, NDDC Delta State + 5 key stakeholders",
    format: "Invited presentation (following submission of formal proposal)",
    description:
      "Invited by the Deputy Director of NDDC Delta State to present the Tarié Governance Intelligence project to a room of key institutional stakeholders. The engagement followed a formal proposal submission and opened discussions around a potential partnership between national development committees that could expand Tarié's reach across NDDC's operational footprint — covering up to 8 additional Nigerian states.",
    badge: { label: "Partnership discussions ongoing", variant: "amber" },
    images: {
      main: {
        src: "", // ← add your main photo when ready
        alt: "Karen presenting at NDDC Delta State, February 2026",
        placeholder: "You presenting at NDDC",
      },
      photoA: {
        src: "", // ← add your photo when ready
        alt: "Karen at NDDC, February 2026",
        placeholder: "Your photo — what you wore",
      },
      photoB: {
        src: "", // ← add building photo when ready
        alt: "NDDC Delta State office",
        placeholder: "NDDC office / entrance",
      },
    },
  },
];

// ─── Badge ────────────────────────────────────────────────────────────────────

const BADGE_STYLES: Record<BadgeVariant, string> = {
  amber: "bg-amber-950/50 text-amber-300 ring-1 ring-amber-700/60",
  teal:  "bg-teal-950/50 text-teal-300 ring-1 ring-teal-700/60",
  green: "bg-emerald-950/50 text-emerald-300 ring-1 ring-emerald-700/60",
};
const BADGE_DOT: Record<BadgeVariant, string> = {
  amber: "bg-amber-400",
  teal:  "bg-teal-400",
  green: "bg-emerald-400",
};

function Badge({ label, variant }: { label: string; variant: BadgeVariant }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${BADGE_STYLES[variant]}`}>
      <span className={`size-1.5 shrink-0 rounded-full ${BADGE_DOT[variant]}`} />
      {label}
    </span>
  );
}

// ─── Image block — real image or labelled placeholder ─────────────────────────

function ImgBlock({
  src,
  alt,
  placeholder,
  className = "",
}: {
  src: string;
  alt: string;
  placeholder?: string;
  className?: string;
}) {
  if (src) {
    return (
      <div className={`group relative overflow-hidden rounded-xl border border-border bg-secondary/40 ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    );
  }

  // Placeholder state
  return (
    <div className={`flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border/60 bg-secondary/20 ${className}`}>
      <svg
        className="size-6 text-muted-foreground/30"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 20.25h18M21 12V6.75A2.25 2.25 0 0018.75 4.5H5.25A2.25 2.25 0 003 6.75v10.5" />
      </svg>
      {placeholder && (
        <p className="px-3 text-center font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/40 leading-relaxed">
          {placeholder}
        </p>
      )}
    </div>
  );
}

// ─── Engagement card ──────────────────────────────────────────────────────────

function EngagementCard({ engagement }: { engagement: Engagement }) {
  return (
    <article className="flex flex-col gap-6 border-b border-border py-14 last:border-0">

      {/* Date + badge */}
      <div className="flex flex-wrap items-center gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {engagement.date}
        </p>
        <Badge {...engagement.badge} />
      </div>

      {/* Title */}
      <h2 className="max-w-2xl text-balance font-heading text-2xl font-bold leading-tight tracking-tight text-foreground md:text-3xl">
        {engagement.title}
      </h2>

      {/* Venue / audience / format */}
      <div className="flex flex-col gap-1.5">
        <p className="text-sm font-medium text-foreground/80">{engagement.venue}</p>
        <p className="text-sm text-muted-foreground">{engagement.audience}</p>
        <p className="text-xs italic text-muted-foreground">{engagement.format}</p>
      </div>

      {/* ── Image strip ── */}
      <div className="grid grid-cols-3 gap-2.5">
        {/* Main image — spans 2 cols */}
        <ImgBlock
          src={engagement.images.main.src}
          alt={engagement.images.main.alt}
          placeholder={engagement.images.main.placeholder}
          className="col-span-2 h-60"
        />
        {/* Side stack */}
        <div className="flex flex-col gap-2.5">
          <ImgBlock
            src={engagement.images.photoA.src}
            alt={engagement.images.photoA.alt}
            placeholder={engagement.images.photoA.placeholder}
            className="h-[111px]"
          />
          <ImgBlock
            src={engagement.images.photoB.src}
            alt={engagement.images.photoB.alt}
            placeholder={engagement.images.photoB.placeholder}
            className="h-[111px]"
          />
        </div>
      </div>

      {/* Description */}
      <p className="max-w-2xl text-pretty text-base leading-relaxed text-foreground/75">
        {engagement.description}
      </p>

      {/* Callout */}
      {engagement.callout && (
        <blockquote className="max-w-xl border-l-2 border-foreground/20 pl-5">
          <p className="text-pretty text-sm italic leading-relaxed text-muted-foreground">
            {engagement.callout}
          </p>
        </blockquote>
      )}

      {/* Artifact (visitor tag) */}
      {engagement.artifact && (
        <figure className="mt-1 inline-flex flex-col gap-2">
          <div className="group relative h-28 w-20 overflow-hidden rounded-lg ring-1 ring-border">
            <Image
              src={engagement.artifact.src}
              alt={engagement.artifact.alt}
              fill
              className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
              sizes="80px"
            />
          </div>
          <figcaption className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {engagement.artifact.caption}
          </figcaption>
        </figure>
      )}
    </article>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SpeakingPage() {
  return (
    <main className="flex-1">

      {/* Hero */}
      <section className="border-b border-border bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Speaking
          </p>
          <h1 className="mt-5 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.06] tracking-tight text-foreground md:text-5xl lg:text-6xl">
            On governance, civic tech & African systems.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            On governance, civic technology, and building systems that work for
            African communities.
          </p>
          <blockquote className="mt-8 max-w-xl border-l-2 border-foreground/20 pl-5">
            <p className="text-pretty text-base italic leading-relaxed text-muted-foreground">
              "Most of these conversations started with a proposal and a belief
              that the right people, given the right data, will make better
              decisions. I speak to move things forward."
            </p>
          </blockquote>
        </div>
      </section>

      {/* Engagements */}
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          {ENGAGEMENTS.map((e) => (
            <EngagementCard key={e.id} engagement={e} />
          ))}
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground/40">
            This page updates as engagements are confirmed. Last updated: May 2026.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-secondary/30 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Get in touch
          </p>
          <h2 className="mt-5 max-w-xl text-balance font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Invite me to speak
          </h2>
          <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            I speak on governance technology, governance systems, product
            strategy, and building in Africa.{" "}
            <span className="font-medium text-foreground">Proposals welcome.</span>
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Get in touch
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
