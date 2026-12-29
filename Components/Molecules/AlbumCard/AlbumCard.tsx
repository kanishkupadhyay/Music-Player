import Image from "next/image";

type AlbumCardProps = {
  title: string;
  artist: string;
  cover: string;
};

export default function AlbumCard({ title, artist, cover }: AlbumCardProps) {
  return (
    <div className="relative w-64">
      {/* Vinyl Disc */}
      <div
        className="
        absolute right-[-30px] top-6
        h-32 w-32
        rounded-full
        bg-black
        shadow-[0_8px_30px_rgba(0,0,0,0.4)]
        before:absolute
        before:inset-4
        before:rounded-full
        before:bg-neutral-800
        after:absolute
        after:inset-14
        after:rounded-full
        after:bg-blue-500
      "
      />

      {/* Album Card */}
      <div
        className="
        relative z-10
        rounded-2xl
        shadow-[0_12px_40px_rgba(0,0,0,0.25)]
      "
      >
        <Image
          src={cover}
          height={48}
          width={48}
          alt={title}
          className="w-full rounded-xl object-cover"
        />

        <div className="mt-3">
          <p className="text-sm font-semibold text-gray-900">{title}</p>
          <p className="text-xs text-gray-500">{artist}</p>
        </div>
      </div>
    </div>
  );
}
