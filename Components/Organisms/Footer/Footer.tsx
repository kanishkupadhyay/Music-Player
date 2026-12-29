import Link from "next/link";
import { Heart, Music2 } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#222944] text-white">
      <div className="mx-auto max-w-[1030px] px-6 pt-7 pb-[42px] md:px-0">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link
            href="/"
            aria-label="Go to home"
            className="flex items-center gap-2 text-base font-semibold tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff0b25] shadow-[0_8px_24px_rgba(255,11,37,0.35)]">
              <Music2 size={16} strokeWidth={2.5} />
            </span>
            <span>
              Kanishk<span className="text-[#ff0b25]">Music</span>
            </span>
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-xs text-[#b8c0d4]"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <Link href="/browse" className="transition-colors hover:text-white">
              Browse
            </Link>
            <Link href="/artists" className="transition-colors hover:text-white">
              Artists
            </Link>
            <Link href="/album" className="transition-colors hover:text-white">
              Albums
            </Link>
          </nav>

          <p className="flex items-center gap-1.5 text-xs text-[#a8b2c8]">
            Developed by
            <span className="font-medium text-white">Kanishk Upadhyay</span>
            <Heart
              size={14}
              className="fill-[#ff0b25] text-[#ff0b25]"
              aria-label="with love"
            />
          </p>
        </div>

        <div className="mt-6 border-t border-white/10 pt-4 text-center text-[10px] text-slate-500">
          © 2026 KanishkMusic. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
