import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { HospitalAffiliationBanner } from "@/components/HospitalAffiliationBanner";
import { PageShell } from "@/components/PageShell";
import { buildPageMetadata } from "@/lib/metadata";
import { routePaths } from "@/lib/seo-pages";

export const metadata: Metadata = buildPageMetadata({
  title: "Book Orthopaedic Appointment in Visakhapatnam | Dr. Sandeep Kanugula",
  description:
    "Book an orthopaedic appointment in Visakhapatnam with Dr. Sandeep Kanugula for sports injuries, arthroscopy, robotic joint replacement, paediatric orthopaedics, fractures, and advanced orthopaedic care.",
  path: routePaths.book,
  keywords: [
    "book orthopaedic appointment Visakhapatnam",
    "orthopaedic consultation Vizag",
    "sports injury doctor appointment Visakhapatnam",
    "robotic joint replacement consultation Vizag"
  ]
});

export default function BookAppointmentPage() {
  return (
    <PageShell>
      <main className="pt-8 pb-24 sm:pt-12">
        <HospitalAffiliationBanner compact />
        <Contact
          id="book-appointment-form"
          eyebrow="Appointment Booking"
          title="Book your consultation"
          description="Schedule a consultation with Dr. Sandeep Kanugula at HCG Hospital, Arilova Health City, Chinagadhili, Visakhapatnam. Choose the most convenient way to reach out."
          supportText="Whether you need evaluation for sports injuries, arthroscopy, robotic joint replacement, paediatric orthopaedics, or general fracture care, we are here to help."
          consultationText="Available for primary consultations, second opinions, and post-operative follow-up care."
        />
      </main>
    </PageShell>
  );
}
