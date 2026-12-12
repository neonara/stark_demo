import { cx } from './cx';
type SkeletonProps = { className?: string; lines?: number; tone?: string; label?: string };
/** Loading placeholder (announced politely; respects reduced motion). */
export default function Skeleton({ className = '', lines = 0, tone = 'light', label }: SkeletonProps) {
  const bg = tone === 'dark' ? 'bg-white/[.15]' : 'bg-[#dfe6f3]';
  if (lines) return (
    <div role="status" aria-busy="true" aria-label={label} className="flex flex-col gap-2">
      {Array.from({ length: lines }, (_, i) => <div key={i} className={cx('h-3.5 rounded-md animate-shimmer', bg, i === lines - 1 && 'w-2/3', className)} />)}
    </div>
  );
  return <div role="status" aria-busy="true" aria-label={label} className={cx('rounded-xl animate-shimmer', bg, className)} />;
}
