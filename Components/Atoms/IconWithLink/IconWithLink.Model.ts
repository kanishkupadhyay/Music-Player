import { ReactNode } from "react";

export interface IIconWithLinkProps {
  icon: ReactNode;
  text: string;
  url: string;
  isSelected?: boolean;
  isProtected?: boolean;
  onClick?: () => void;
}
