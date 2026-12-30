import { IProfileCardProps } from "./ProfileCard.Model";
import Image from "next/image";
import "./ProfileCard.scss";
import Link from "next/link";

const ProfileCard: React.FC<IProfileCardProps> = ({ image, name, email }) => {
  return (
    <section className="profile-card-container flex flex-col items-center pt-8 pb-6 px-4">
      <Link href="/profile" className="profile-avatar relative block h-24 w-24">
        <div className="relative z-10 h-full w-full overflow-hidden rounded-full shadow-md ring-2 ring-white">
          <Image
            src={image}
            alt={name}
            width={96}
            height={96}
            className="h-full w-full rounded-full object-cover"
          />
        </div>
      </Link>

      {/* Name */}
      <h3 className="mt-4 text-center font-semibold text-lg text-[#3a3a70]">
        {name}
      </h3>

      {/* Email */}
      <span className="text-center text-gray-500 text-sm">{email}</span>
    </section>
  );
};

export default ProfileCard;
