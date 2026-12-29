import Link from "next/link";
import { ILinkButtonProps } from "./LinkButton.Model";

const LinkButton = ({ url, icon, isVisible }: ILinkButtonProps) => {
  return isVisible ? (
    <Link
      className="hover:text-[#ff0b25] transition-colors"
      href={url}
      target="_blank"
    >
      {icon}
    </Link>
  ) : null;
};

export default LinkButton;
