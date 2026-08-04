export default function ImageSkeleton() {
  return (
    <div className="relative w-full h-full overflow-hidden rounded-3xl bg-zinc-900">
      <div className="absolute inset-0 animate-pulse bg-zinc-800" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-1/2 top-0 h-full w-1/2 animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
    </div>
  );
}