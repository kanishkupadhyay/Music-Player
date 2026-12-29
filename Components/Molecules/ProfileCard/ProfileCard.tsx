import { IProfileCardProps } from "./ProfileCard.Model";
import Image from "next/image";
import "./ProfileCard.scss";
import Link from "next/link";

const ProfileCard: React.FC<IProfileCardProps> = ({ image, name, email }) => {
  return (
    <section className="profile-card-container flex flex-col items-center pt-8 pb-6 px-4">
      <Link href="/profile" className="relative">
        {/* Outer circle background */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-400 via-green-400 to-yellow-400 bg-[length:200%_200%] animate-[gradient_4s_ease_infinite] flex items-center justify-center shadow-md">
          <Image
            src={image}
            alt={name}
            width={80}
            height={80}
            className="rounded-full border-4 border-white"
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
