import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for AS CAD Outsourcing.",
};

export default function PrivacyPage() {
  return (
    <section className="pt-40 pb-20 tablet:pt-48 bg-[#ffffff]">
      <div className="container-main max-w-3xl">
        <h1
          className="text-[#222222] font-semibold leading-tight mb-3"
          style={{ fontSize: "clamp(2rem, 3vw + 0.5rem, 3.5rem)" }}
        >
          Privacy Policy
        </h1>
        <p className="text-[#555555] text-sm mb-12">Last updated: January 2025</p>

        <div className="space-y-10 text-[#222222] leading-relaxed">
          {[
            {
              title: "Information We Collect",
              body: "We collect information you provide directly to us, such as when you fill out our contact form or request a quote. This includes your name, email address, company name, and project details.",
            },
            {
              title: "How We Use Your Information",
              body: "We use the information we collect to respond to your inquiries, provide our services, send you updates about your project, and improve our services.",
            },
            {
              title: "Information Security",
              body: "We implement robust security measures to protect your information. All project files and communications are handled under strict NDA agreements. We do not share your information with third parties without your consent.",
            },
            {
              title: "Data Retention",
              body: "We retain your information for as long as necessary to provide our services and comply with legal obligations. You may request deletion of your data at any time.",
            },
            {
              title: "Contact Us",
              body: "If you have questions about this Privacy Policy, please contact us at info@ascadoutsourcing.com.",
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
