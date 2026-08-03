import clsx from "clsx";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div className={clsx("flex items-center gap-3 mb-6", className)}>
      <div className="w-8 h-px bg-[#0F3D91]" />
      <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#222222]">
        {children}
      </span>
    </div>
  );
}
