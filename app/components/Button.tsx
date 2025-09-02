type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  onClick,
  className = "",
  variant = "primary",
}: ButtonProps) {
  const baseStyles =
    "px-20 py-5 rounded-md font-medium transition-colors duration-200";
  const variants = {
    primary: "bg-black text-white hover:bg-gray-300",
    secondary: "bg-white text-black border hover:bg-gray-300",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
