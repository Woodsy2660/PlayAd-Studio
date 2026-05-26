export default function PhoneFrame({ children, className = '' }) {
  return (
    <div
      className={`relative aspect-[39/80] w-[260px] rounded-[44px] bg-ink-900 p-2.5 shadow-warm-xl ${className}`}
    >
      {/* Dynamic-island pill (absolute, not fixed — demo rule #1) */}
      <div className="absolute left-1/2 top-3 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink-900" />
      <div className="h-full w-full overflow-hidden rounded-[34px] bg-white">{children}</div>
    </div>
  );
}
