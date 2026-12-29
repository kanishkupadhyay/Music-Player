const SongCardSkeleton = () => {
  return (
    <section className="w-56 flex-none animate-pulse">
      {/* Image Skeleton */}
      <div className="rounded-xl overflow-hidden bg-gray-200 min-h-[224px]" />

      {/* Text Skeleton */}
      <div className="mt-3 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
      </div>
    </section>
  );
};

export default SongCardSkeleton;
