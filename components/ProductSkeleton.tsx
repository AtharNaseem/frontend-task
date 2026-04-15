export function ProductsSkeleton() {
  return (
    <>
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="rounded-3xl border border-white/10 bg-[#0d0d0d] p-5 animate-pulse"
        >
          {/* Image */}
          <div className="h-40 rounded-xl mb-4 bg-gradient-to-r from-[#1a1a1a] via-[#222] to-[#1a1a1a]" />

          {/* Title */}
          <div className="h-4 rounded w-3/4 mb-2 bg-gradient-to-r from-[#1a1a1a] via-[#222] to-[#1a1a1a]" />

          {/* Description */}
          <div className="h-3 rounded w-full mb-2 bg-gradient-to-r from-[#1a1a1a] via-[#222] to-[#1a1a1a]" />
          <div className="h-3 rounded w-5/6 mb-4 bg-gradient-to-r from-[#1a1a1a] via-[#222] to-[#1a1a1a]" />

          {/* Price */}
          <div className="h-4 rounded w-1/3 bg-gradient-to-r from-[#1a1a1a] via-[#222] to-[#1a1a1a]" />
        </div>
      ))}
    </>
  );
}