import React from "react";
import { IIconWithLinkProps } from "./IconWithLink.Model";
import Link from "next/link";

const IconWithLink: React.FC<IIconWithLinkProps> = ({
  icon,
  text,
  url,
  isSelected = false,
  onClick,
}) => {
  return (
    <Link
      onClick={onClick}
      className={`flex items-center gap-3 px-7 py-3 rounded-md cursor-pointer
        ${isSelected ? "text-blue-600 font-semibold" : "text-gray-700"}
        hover:bg-gray-100`} href={url}    >
      <span className="flex items-center justify-center">
        {icon}
      </span>
      <span className="text-sm">{text}</span>
    </Link>
  );
};

export default IconWithLink;
