import { ReactNode } from "react";

type TitleProps = {
  children: ReactNode;
  level?: 1 | 2 | 3 | 4;
  className?: string;
};

export default function Title({ children, level = 1, className = "" }: TitleProps) {
  const sizes = {
    1: "text-3xl font-bold",
    2: "text-2xl font-semibold",
    3: "text-xl font-medium",
    4: "text-lg font-medium",
  };

  switch (level) {
    case 1:
      return <h1 className={`${sizes[1]} ${className}`}>{children}</h1>;
    case 2:
      return <h2 className={`${sizes[2]} ${className}`}>{children}</h2>;
    case 3:
      return <h3 className={`${sizes[3]} ${className}`}>{children}</h3>;
    case 4:
      return <h4 className={`${sizes[4]} ${className}`}>{children}</h4>;
    default:
      return <h1 className={`${sizes[1]} ${className}`}>{children}</h1>;
  }
}
