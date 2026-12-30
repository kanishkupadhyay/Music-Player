import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const featuredMoods = [
  {
    title: "Top Hits",
    description: "The tracks everyone is talking about",
    cover:
      "https://freedesignfile.com/upload/2016/10/Cheering-crowd-at-a-rock-concert-HD-picture-01.jpg",
  },
  {
    title: "Chill Vibes",
    description: "Slow down and find your moment",
    cover:
      "https://cdn.pixabay.com/photo/2017/08/01/14/51/concert-2566002_1280.jpg",
  },
  {
    title: "Workout Beats",
    description: "Keep your energy moving",
    cover:
      "https://img.freepik.com/premium-photo/asian-man-sportsman-fit-body-wearing-white-headphone-using-mobile-phone-listen-music-while-resting-before-running-exercising-fitness-gym-sport-healthy-running-fitness-gym-concept_39704-5231.jpg?w=1480",
  },
  {
    title: "Romantic Songs",
    description: "Songs for every kind of love",
    cover:
      "https://c4.wallpaperflare.com/wallpaper/370/474/368/one-last-love-song-wallpaper-preview.jpg",
  },
];

const HomePage = () => {
  return (
    <div className="page-container min-h-full bg-gray-50 px-4 py-8 md:px-8 md:py-10">
      <div className="mx-auto max-w-7xl space-y-10 md:space-y-14">
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#171a3a] via-[#292c68] to-[#5427a8] px-6 py-10 text-white shadow-xl md:px-12 md:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 right-1/4 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl"
          />
          <div className="relative z-10 max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-violet-100">
              <Sparkles size={14} aria-hidden="true" />
              Your daily soundtrack
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Find your sound.
              <span className="block text-violet-200">Feel every beat.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-indigo-100 md:text-base">
              Discover songs, artists, and moods for wherever the day takes
              you.
            </p>
            <Link
              href="/browse"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#ff0b25] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore music
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 bottom-[-7rem] hidden h-[27rem] w-[27rem] rounded-full border border-white/10 md:block"
          >
            <div className="absolute inset-8 rounded-full border border-white/10" />
            <div className="absolute inset-16 rounded-full border border-white/10" />
            <div className="absolute inset-[7.5rem] rounded-full bg-white/5" />
          </div>
        </section>

        <section aria-labelledby="featured-moods-heading">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
                Listen your way
              </p>
              <h2
                id="featured-moods-heading"
                className="mt-1 text-2xl font-bold text-gray-900 md:text-3xl"
              >
                Find your mood
              </h2>
            </div>
            <Link
              href="/browse"
              className="mb-1 inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
            >
              Browse all
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {featuredMoods.map((mood) => (
              <Link
                key={mood.title}
                href="/browse"
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-200 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <Image
                  src={mood.cover}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="text-lg font-semibold">{mood.title}</h3>
                  <p className="mt-1 text-sm text-white/80">
                    {mood.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
