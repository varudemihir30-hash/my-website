import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#ffffff]">
      <div className="container-main text-center">
        <div
          className="font-semibold text-[#e8e8e8] leading-none mb-6 select-none"
          style={{ fontSize: "clamp(6rem, 15vw, 18rem)" }}
        >
          404
        </div>
        <h1 className="text-[#222222] font-semibold text-2xl tablet:text-3xl mb-4">
          Page Not Found
        </h1>
        <p className="text-[#222222] mb-10 max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-3 px-8 py-4 bg-[#FF7A00] text-[#ffffff] font-semibold text-sm hover:bg-[#e8d5a3] transition-colors duration-300 group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform duration-300"
          />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
