import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Bone,
  Brain,
  Dumbbell,
  HandHeart,
  HeartPulse,
  LineChart,
  ScanFace,
  ShieldCheck,
  Stethoscope,
  ClipboardCheck,
} from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { JsonLd } from "@/components/shared/JsonLd";
import { specialtyDetails } from "@/data/specialty-details";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Medical Billing Specialties",
  description:
    "Explore PracticeCareSource medical billing support for family practice, internal medicine, cardiology, orthopedics, dermatology, behavioral health, physical therapy, and pain management.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/specialties" },
  openGraph: {
    title: "Medical Billing Specialties | PracticeCareSource",
    description:
      "Explore specialty-focused medical billing support and review the billing considerations for your type of practice.",
    url: "/specialties",
  },
  twitter: {
    card: "summary_large_image",
    title: "Medical Billing Specialties | PracticeCareSource",
    description:
      "Explore specialty-focused medical billing support for healthcare practices.",
  },
};

const specialtyIcons: Record<string, typeof Stethoscope> = {
  "family-practice": Stethoscope,
  "internal-medicine": Activity,
  cardiology: HeartPulse,
  orthopedics: Bone,
  dermatology: ScanFace,
  "behavioral-health": Brain,
  "physical-therapy": Dumbbell,
  "pain-management": HandHeart,
};

const supportAreas = [
  {
    icon: ClipboardCheck,
    title: "Coding and claim preparation",
    description:
      "Review the coding and documentation details that support clean, complete claim submissions.",
  },
  {
    icon: ShieldCheck,
    title: "Eligibility and prior authorization",
    description:
      "Keep coverage checks and authorization requirements in view before relevant services are provided.",
  },
  {
    icon: Activity,
    title: "Denial and A/R follow-up",
    description:
      "Track unpaid claims, understand denial reasons, and coordinate the next action with your practice.",
  },
  {
    icon: LineChart,
    title: "Payment posting and reporting",
    description:
      "Maintain visibility into posted payments, outstanding balances, and agreed billing reports.",
  },
];

export default function SpecialtiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Specialties"
        title="Medical billing support by specialty"
        description="Every healthcare specialty has its own services, documentation, and payer considerations. Explore the specialties featured by PracticeCareSource and review the billing focus areas that may matter to your practice."
        breadcrumbs={[{ label: "Specialties" }]}
      />

      <section id="specialty-list" className="section scroll-mt-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <span className="eyebrow mb-3 block">Find your specialty</span>
            <h2 className="text-2xl font-display font-bold text-navy sm:text-3xl lg:text-4xl">
              Support shaped around the care you provide
            </h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Select a specialty to explore common billing focus areas,
              documentation considerations, and ways to organize revenue cycle
              support around your team.
            </p>
          </div>

          <div className="mt-8 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {specialtyDetails.map((specialty, index) => {
              const Icon = specialtyIcons[specialty.id] ?? Stethoscope;

              return (
                <Link
                  key={specialty.id}
                  href={specialty.href}
                  className="card group flex h-full flex-col rounded-2xl p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-card"
                  aria-label={`Explore ${specialty.title} medical billing support`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="card-icon mb-0 grid size-12 shrink-0 place-items-center">
                      <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="font-display text-2xl font-bold text-blue/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-navy transition-colors group-hover:text-blue sm:text-2xl">
                    {specialty.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-ink-soft">
                    {specialty.summary}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue">
                    Explore specialty
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-bg-secondary">
        <div className="container-x section">
          <div className="max-w-3xl">
            <span className="eyebrow mb-3 block">Across the revenue cycle</span>
            <h2 className="text-2xl font-display font-bold text-navy sm:text-3xl lg:text-4xl">
              Specialty-aware support at every step
            </h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              The right support depends on your services and existing workflow.
              These are common areas to review together when defining the scope
              for your practice.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {supportAreas.map(({ icon: Icon, title, description }) => (
              <article key={title} className="card h-full p-6">
                <span className="card-icon mb-4 grid size-11 place-items-center">
                  <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-bold text-navy">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Your specialty is not listed?"
        description="Tell us about your practice and the services you provide. We can review your billing workflow and confirm whether the support you need fits our current scope."
        buttonLabel="Schedule a Consultation"
      />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Specialties", path: "/specialties" },
        ])}
      />
    </>
  );
}
