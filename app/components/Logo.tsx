export function Logo({ className = "text-3xl" }: { className?: string }) {
  return (
    <span
      className={`font-logo inline-flex items-baseline leading-none text-moss ${className}`}
      aria-label="Clicked"
    >
      Clicked
      <span
        aria-hidden
        className="ml-[0.06em] inline-block size-[0.2em] rounded-full bg-sage"
      />
    </span>
  );
}
