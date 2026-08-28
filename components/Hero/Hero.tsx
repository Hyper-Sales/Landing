import Image from "next/image";

import { NewsletterForm } from "../NewsletterForm";
import { Iphone } from "./iphone";
import { cn } from "@/lib/utils";

interface Hero47Props {
  heading?: string;
  subheading?: string;
  image?: {
    src: string;
    alt: string;
  };
  className?: string;
}

const Hero47 = ({
  image = {
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-dark-7-tall.svg",
    alt: "Placeholder",
  },
  className,
}: Hero47Props) => {
  return (
    <section className={cn("page-width py-30", className)}>
      <div className="container flex flex-col items-center justify-center gap-22 justify-self-center lg:my-0 lg:flex-row">
        <div className="flex flex-col items-center gap-4 text-center lg:w-3xl lg:items-start lg:gap-7 lg:text-left">
          <h2 className="max-w-2xl font-roboto text-[2.5rem] leading-none font-medium tracking-tighter text-foreground sm:text-4xl md:text-5xl lg:text-6xl xl:text-[5.5rem]">
            <span>Professional voice agents. Zero lines of code.</span>
          </h2>
          <p className="max-w-2xl text-base text-muted-foreground md:text-xl lg:text-xl">
            Launch human like voice agents that manage your entire customer
            journey. Easy setup, infinite possibilities, and a voice your
            customers will appreciate.
          </p>
          <NewsletterForm />
        </div>
        <div className="relative z-10">
          <div className="absolute top-2.5 left-1/2! h-[92%]! w-[69%]! -translate-x-[52%] overflow-hidden rounded-[35px]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover object-[50%_0%]"
            />
          </div>
          <div className="w-81">
            <Iphone />
          </div>
        </div>
      </div>
    </section>
  );
};

export { Hero47 };
