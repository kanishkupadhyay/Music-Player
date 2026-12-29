import Image from "next/image";
import { IAvatarProps } from "./Avatar.Model";

const Avatar = ({ headline, subText, imageUrl, size = 220 }: IAvatarProps) => {
  return (
    <section className="flex items-center gap-10">
      {/* Avatar Image */}
      <div
        className="relative rounded-full overflow-hidden shadow-lg"
        style={{ width: size, minWidth: size, height: size }}
      >
        <Image
          src={imageUrl}
          alt={headline}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Text Content */}
      <div>
        <h1 className="text-4xl font-bold text-[#3a3a70]">{headline}</h1>

        {subText && <p className="mt-2 text-gray-500">{subText}</p>}
      </div>
    </section>
  );
};

export default Avatar;
