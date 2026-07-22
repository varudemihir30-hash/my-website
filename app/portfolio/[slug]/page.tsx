import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PORTFOLIO_ITEMS } from "@/lib/data";
import CTASection from "@/components/home/CTASection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PORTFOLIO_ITEMS.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = PORTFOLIO_ITEMS.find((p) => p.id === slug);
  if (!item) return { title: "Project Not Found" };
  return {
    title: `${item.title} — Portfolio`,
    description: item.description,
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = PORTFOLIO_ITEMS.find((p) => p.id === slug);
  if (!item) notFound();

  const currentIndex = PORTFOLIO_ITEMS.indexOf(item);
  const nextItem = PORTFOLIO_ITEMS[(currentIndex + 1) % PORTFOLIO_ITEMS.length];

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end pt-20 bg-[#0a0a0a] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
        </div>

        <div className="container-main relative z-10 pb-16">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs text-[#888888] hover:text-[#c9a96e] transition-colors duration-300 mb-10 group"
          >
            <ArrowLeft
              size={14}
              className="group-hover:-translate-x-1 transition-transform duration-300"
            />
            Back to Portfolio
          </Link>

          <div className="flex flex-wrap gap-2 mb-5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 border border-[#c9a96e]/30 text-xs text-[#c9a96e] font-medium tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>

          <span className="block text-[#c9a96e] text-xs tracking-[0.2em] uppercase font-medium mb-3">
            {item.category}
          </span>
          <h1
            className="text-[#f5f5f0] font-semibold leading-tight tracking-tight max-w-3xl"
            style={{ fontSize: "clamp(2rem, 3.5vw + 0.5rem, 4.5rem)" }}
          >
            {item.title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-[#0a0a0a]">
        <div className="container-main">
          <div className="grid grid-cols-1 desktop:grid-cols-3 gap-12 desktop:gap-20">
            {/* Sidebar */}
            <div className="desktop:col-span-1 order-2 desktop:order-1">
              <div className="border border-[#1a1a1a] p-6 space-y-6">
                <div>
                  <p className="text-xs text-[#555555] tracking-[0.15em] uppercase mb-3">
                    Category
                  </p>
                  <p className="text-[#f5f5f0] text-sm font-medium">
                    {item.category}
                  </p>
                </div>
                <div className="border-t border-[#1a1a1a] pt-6">
                  <p className="text-xs text-[#555555] tracking-[0.15em] uppercase mb-3">
                    Software Used
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 bg-[#111111] border border-[#222222] text-xs text-[#aaaaaa]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="border-t border-[#1a1a1a] pt-6">
                  <p className="text-xs text-[#555555] tracking-[0.15em] uppercase mb-3">
                    Deliverables
                  </p>
                  <ul className="space-y-2">
                    {["DWG Files", "PDF Drawings", "As-Built Documentation"].map(
                      (d) => (
                        <li key={d} className="text-[#888888] text-sm flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-[#c9a96e] shrink-0" />
                          {d}
                        </li>
                      )
                    )}
                  </ul>
                </div>
                <div className="border-t border-[#1a1a1a] pt-6">
                  <Link
                    href="/contact"
                    className="block w-full text-center py-3 bg-[#c9a96e] text-[#0a0a0a] font-semibold text-sm hover:bg-[#e8d5a3] transition-colors duration-300"
                  >
                    Request Similar Project
                  </Link>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="desktop:col-span-2 order-1 desktop:order-2">
              <p className="body-large text-[#888888] mb-10 leading-relaxed">
                {item.description}
              </p>

              {/* Image gallery */}
              <div className="grid grid-cols-1 gap-4 mb-10">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#111111]">
                  <Image
                    src={item.image}
                    alt={`${item.title} — main view`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 992px) 100vw, 66vw"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#111111]">
                    <Image
                      src={item.image}
                      alt={`${item.title} — detail 1`}
                      fill
                      className="object-cover opacity-80"
                      sizes="(max-width: 992px) 50vw, 33vw"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#111111]">
                    <Image
                      src={item.image}
                      alt={`${item.title} — detail 2`}
                      fill
                      className="object-cover opacity-60"
                      sizes="(max-width: 992px) 50vw, 33vw"
                    />
                  </div>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                <h3 className="text-[#f5f5f0] font-semibold text-xl mb-4">
                  Project Overview
                </h3>
                <p className="text-[#888888] leading-relaxed mb-4">
                  This project exemplifies our commitment to precision and
                  quality. Working closely with the client team, we delivered
                  comprehensive CAD documentation that met all local standards
                  and international best practices.
                </p>
                <p className="text-[#888888] leading-relaxed">
                  Our dedicated team coordinated throughout the process,
                  ensuring every deliverable was reviewed, refined, and approved
                  before final handover — on time and within budget.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Project */}
      <section className="bg-[#0d0d0d] border-t border-[#1a1a1a]">
        <div className="container-main">
          <div className="py-12 tablet:py-16 flex flex-col tablet:flex-row items-start tablet:items-center justify-between gap-6">
            <div>
              <p className="text-xs text-[#555555] tracking-[0.2em] uppercase mb-2">
                Next Project
              </p>
              <h3 className="text-[#f5f5f0] font-semibold text-xl">
                {nextItem.title}
              </h3>
            </div>
            <Link
              href={`/portfolio/${nextItem.id}`}
              className="inline-flex items-center gap-3 px-8 py-4 border border-[#c9a96e] text-[#c9a96e] font-medium text-sm hover:bg-[#c9a96e] hover:text-[#0a0a0a] transition-all duration-300 group"
            >
              View Project
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
