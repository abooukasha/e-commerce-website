import { ReactNode } from "react";

type TextProps = {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
};

export default function Text({ children, className = "" }: TextProps) {
  const sizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  return <p className={`${className} `}>{children}</p>;

}
