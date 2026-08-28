import Image from "next/image";

interface LogoProps {
  pathname: string;
  className?: string;
}

export default function Logo({ pathname, className }: LogoProps) {
  const fileName = pathname.split("/").pop()?.split(".")[0];

  return (
    <Image
      src={pathname}
      width={100}
      height={100}
      alt={fileName || "logo"}
      className={className}
    />
  );
}
