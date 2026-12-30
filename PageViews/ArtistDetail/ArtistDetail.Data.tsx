import { ReactNode } from "react";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

interface ISocialLink {
  icon: ReactNode;
  url: string;
  isVisible?: string | boolean;
}

export interface IArtistDetailData {
  _id: string;
  name: string;
  profileImage: string;
  bio?: string;
  stageName?: string;
  genres?: string[];
  socialLinks?: {
    instagram?: { username?: string };
    facebook?: string;
    youtube?: string;
  };
}

export const getSocialLinks = (
  artistDetail: IArtistDetailData,
): ISocialLink[] => [
  {
    icon: <FaInstagram size={30} />,
    isVisible: artistDetail.socialLinks?.instagram?.username,
    url: `https://www.instagram.com/${artistDetail.socialLinks?.instagram?.username}`,
  },
  {
    icon: <FaFacebookF size={30} />,
    isVisible: artistDetail.socialLinks?.facebook,
    url: artistDetail.socialLinks?.facebook ?? "",
  },
  {
    icon: <FaYoutube size={30} />,
    isVisible: artistDetail.socialLinks?.youtube,
    url: artistDetail.socialLinks?.youtube ?? "",
  },
];
