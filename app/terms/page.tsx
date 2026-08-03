import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for AS CAD Outsourcing.",
};

export default function TermsPage() {
  return (
    <section className="pt-40 pb-20 tablet:pt-48 bg-[#ffffff]">
      <div className="container-main max-w-3xl">
        <h1
          className="text-[#222222] font-semibold leading-tight mb-3"
          style={{ fontSize: "clamp(2rem, 3vw + 0.5rem, 3.5rem)" }}
        >
          Terms of Service
        </h1>
        <p className="text-[#555555] text-sm mb-12">Last updated: January 2025</p>

        <div className="space-y-10 text-[#222222] leading-relaxed">
          {[
            {
              title: "Acceptance of Terms",
              body: "By using our services, you agree to these Terms of Service. If you do not agree to these terms, please do not use our services.",
            },
            {
              title: "Services",
              body: "AS CAD Outsourcing provides CAD drafting, BIM modeling, and engineering design services. The scope of work for each project is defined in individual project agreements.",
            },
            {
              title: "Intellectual Property",
              body: "Upon full payment, clients receive ownership of all delivered CAD files and drawings. AS CAD Outsourcing retains the right to display completed work in our portfolio unless otherwise agreed.",
            },
            {
              title: "Confidentiality",
              body: "We treat all client project information as strictly confidential. We sign NDAs on request and maintain strict data security protocols for all project files.",
            },
            {
              title: "Payment Terms",
              body: "Payment terms are specified in individual project agreements. We typically require a deposit before commencing work, with the balance due upon delivery.",
            },
            {
              title: "Revisions",
              body: "The number of revisions included with each project is specified in the project agreement. Additional revisions beyond the agreed scope may incur extra charges.",
            },
            {
              title: "Contact",
              body: "For questions about these Terms, contact us at info@ascadoutsourcing.com.",
            },
          ].map((section) => (
            <div key={section.title} className="border-b border-[#e8e8e8] pb-10">
              <h2 className="text-[#222222] font-semibold text-lg mb-4">
                {section.title}
              </h2>
              <p>{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
