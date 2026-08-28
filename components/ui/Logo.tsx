import Image from "next/image";

export default function Logo({
  className,
  pathname,
}: {
  className?: string;
  pathname: string;
}) {
  return (
    <Image
      src={pathname}
      alt="Logo"
      className={className}
      width={100}
      height={100}
    />
  );
}
