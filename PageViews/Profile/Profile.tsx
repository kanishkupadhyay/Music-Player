"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import Link from "next/link";

const musicalNotes = ["🎵", "🎶", "🎼", "🎧", "🎤"];

const UserProfile = () => {
 const userInfo = useSelector((state: RootState) => state.auth.user);

 if (!userInfo) return null;

  return (
    <div className="relative w-full min-h-screen bg-gray-50 overflow-hidden text-gray-900">
      {/* Floating musical notes */}
      {musicalNotes.map((note, idx) => (
        <motion.div
          key={idx}
          initial={{ y: 200 + idx * 50, x: -50 }}
          animate={{ y: [-200, 800], x: [0, 100] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 8 + idx * 2,
            ease: "linear",
            delay: idx * 0.3,
          }}
          className="absolute text-3xl md:text-4xl opacity-30 select-none pointer-events-none"
          style={{ left: `${15 * idx + 5}%` }}
        >
          {note}
        </motion.div>
      ))}

      {/* Main Profile Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12">
        {/* Profile Image */}
        <motion.div
          className="relative w-48 h-48 rounded-full overflow-hidden shadow-2xl border-4 border-indigo-500"
          animate={{ rotate: [0, 360] }}
          transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
        >
          <Image
            src={userInfo.imageUrl || "/default-avatar.png"}
            alt={`${userInfo.name} Profile Picture`}
            fill
            className="object-cover"
          />
          <span className="absolute inset-0 rounded-full border-4 border-indigo-300 opacity-50 animate-pulse"></span>
        </motion.div>

        {/* User Info */}
        <div className="flex flex-col flex-grow space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold tracking-wide drop-shadow-lg">
            {`${userInfo?.firstName} ${userInfo?.lastName}`}
          </h1>
          <p className="text-indigo-600 text-lg md:text-xl">{userInfo?.email}</p>

          {/* Stats */}
          <div className="flex space-x-12">
            <StatBlock label="Playlists" value={userInfo.playlistsCount || 0} icon="🎵" />
            <StatBlock label="Followers" value={userInfo.followersCount || 0} icon="👥" />
            <StatBlock label="Following" value={userInfo.followingCount || 0} icon="➡️" />
          </div>

          {/* About / Bio */}
          {userInfo.bio && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/50 backdrop-blur-md rounded-lg p-4 md:max-w-lg"
            >
              <h2 className="text-2xl font-semibold mb-2">About Me</h2>
              <p className="text-gray-800">{userInfo?.bio}</p>
            </motion.div>
          )}

          {/* Edit Profile Button */}
          <Link
            href="/profile/edit"
            className="self-start px-8 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-lg font-semibold shadow-lg transition-shadow duration-300 mt-2 text-white"
          >
            Edit Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

const StatBlock = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: string;
}) => (
  <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center cursor-default">
    <div className="text-4xl mb-1">{icon}</div>
    <p className="text-3xl font-bold">{value}</p>
    <p className="text-gray-500 text-sm">{label}</p>
  </motion.div>
);

export default UserProfile;