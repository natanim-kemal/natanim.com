export default function Tip({ label }: { label: string }) {
  return (
    <span
      aria-hidden
      className="bg-primary text-primary-foreground pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 translate-y-1 scale-95 rounded-lg px-2.5 py-1.5 text-xs whitespace-nowrap opacity-0 shadow-lg transition-all duration-150 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-hover:delay-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100"
    >
      {label}
    </span>
  );
}
