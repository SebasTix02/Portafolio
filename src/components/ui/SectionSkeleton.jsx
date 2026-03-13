export function SectionSkeleton({ height = '100vh', className = '' }) {
  return (
    <div
      className={`w-full bg-[var(--bg-primary)] animate-pulse flex items-center justify-center ${className}`}
      style={{ height, minHeight: height }}
    >
      <div className="w-16 h-16 rounded-full border-4 border-[var(--border)] border-t-[var(--accent)] animate-spin opacity-50"></div>
    </div>
  );
}
