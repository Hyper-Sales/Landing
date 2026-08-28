"use client";

import Image from "next/image";
import Slider from "react-infinite-logo-slider";

const partners = [
  {
    name: "Google for Startups",
    logo: "https://res.cloudinary.com/di6tqrg5y/image/upload/v1771428661/Google_Logo_0_a7shj5.svg",
  },
  {
    name: "Meta",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meta_Platforms_Inc._logo.svg/1280px-Meta_Platforms_Inc._logo.svg.png",
  },
  {
    name: "Twilio",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Twilio-logo-red.svg/1280px-Twilio-logo-red.svg.png",
  },
];

const maskStyle: React.CSSProperties = {
  maskImage:
    "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)",
  WebkitMaskImage:
    "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)",
};

export default function SocialProof() {
  return (
    <section className="page-width flex flex-col items-center gap-16 overflow-hidden py-40">
      <p className="tracking- font-denton text-6xl leading-tight font-light">
        Backed &amp; supported by
      </p>

      <div
        className="relative mx-auto w-full md:w-4/5 lg:w-[70%]"
        style={maskStyle}
      >
        <Slider duration={35} pauseOnHover blurBorders={false}>
          {partners.map((partner, index) => (
            <Slider.Slide key={index}>
              <div className="mx-auto flex w-[120px] items-center justify-center">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={200}
                  height={200}
                  className="h-[35px] w-full object-contain opacity-70 grayscale transition-all duration-300"
                />
              </div>
            </Slider.Slide>
          ))}
        </Slider>
      </div>
    </section>
  );
}
