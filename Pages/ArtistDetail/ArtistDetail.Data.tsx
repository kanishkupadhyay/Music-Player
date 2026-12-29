import { ReactNode } from "react";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

interface ISocialLink {
  icon: ReactNode;
  url: string;
  isVisible?: string | boolean;
}

// artistDetail type assumed, adjust according to your model
export const getSocialLinks = (artistDetail: any): ISocialLink[] => [
  {
    icon: <FaInstagram size={30} />,
    isVisible: artistDetail.socialLinks?.instagram?.username,
    url: `https://www.instagram.com/${artistDetail.socialLinks?.instagram?.username}`,
  },
  {
    icon: <FaFacebookF size={30} />,
    isVisible: artistDetail.socialLinks?.facebook,
    url: artistDetail.socialLinks?.facebook,
  },
  {
    icon: <FaYoutube size={30} />,
    isVisible: artistDetail.socialLinks?.youtube,
    url: artistDetail.socialLinks?.youtube,
  },
];
