import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ variant = "light", size = "md" }: BrandLogoProps) {
  const heightClass =
    size === "lg" ? "h-11 w-auto" : size === "sm" ? "h-8 w-auto" : "h-10 w-auto";
  const src = variant === "dark" ? "/logo-dark.svg" : "/logo.svg";

  return (
    <Image
      src={src}
      alt="BuildSpec3D Logo"
      width={272}
      height={56}
      priority={variant === "light"}
      className={heightClass}
    />
  );
}
