import clsx from "clsx";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div className={clsx("flex items-center gap-3 mb-6", className)}>
      <div className="w-8 h-px bg-[#c9a96e]" />
      <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#c9a96e]">
        {children}
      </span>
    </div>
  );
}
