import {
  ActivityIcon,
  BookOpenIcon,
  GlobeIcon,
  Link,
  ZapIcon,
} from "lucide-react";
import type React from "react";
import { memo } from "react";
import { cn } from "@/lib/utils";
import { BusinessInfoSvg } from "./Bento/BusinessInfoSvg";
import { LeadGetterSvg } from "./Bento/LeadGetterSvg";
import { WorkflowSvg } from "./Bento/WorkflowSvg";
import Grainient from "./Grainient";
import { IntegrationGrid } from "./IntegrationGrid";
import { SectionDescription } from "./SectionDescription";
import { DotPattern } from "./ui/dot-pattern";
import { GridPattern } from "./ui/grid-pattern";
import Image from "next/image";

export function Features() {
  return (
    <section className="relative my-30" id="features">
      {/* <DotPattern
        className={cn(
            "mask-[radial-gradient(50vw_circle_at_center,white,transparent)]"
        )}
    /> */}
      <div className="page-width flex flex-col gap-24">
        <div className="flex flex-col items-center gap-8">
          <h3 className="text-[4.25rem] tracking-tighter font-roboto leading-[1.1] font-medium max-w-3xl text-center">
            Every role. Every strategy. Every{" "}
            <span className="text-blue-700">hour.</span>
          </h3>
          <SectionDescription>
            Deploy as many AI voice agents as you need - each one built for a
            different scenario, all running in parallel, around the clock.
          </SectionDescription>
        </div>

        <div
          className="relative grid
            grid-cols-1 md:grid-cols-6
            md:grid-rows-3
            gap-8 w-full
            h-[2800px] md:h-[810px] lg:h-[1000px] xl:h-[1250px]
            rounded-4xl"
        >
          {/* Card 1 - Always on */}
          <FeatureCard
            title={
              <>
                Always on.
                <br /> Every channel.
              </>
            }
            subtitle="Calls, messages, email, and directly on your website via an embeddable widget."
            icon={<ActivityIcon className="size-7" />}
            className="row-span-2 md:col-start-1 md:col-end-3 md:row-start-1 md:row-end-3 pb-5"
          >
            <DotPattern
              width={20}
              height={20}
              cx={1}
              cy={1}
              cr={1}
              opacity={0.8}
              className={cn(
                "mask-[linear-gradient(to_bottom,white_25%,transparent)]",
              )}
            />
            <div className="absolute -top-5 md:top-0 left-1/2 -translate-x-1/2 w-full h-[560px] max-h-[80%] md:h-auto">
              <LeadGetterSvg />
            </div>
          </FeatureCard>

          {/* Card 2 - Knows Your Business */}
          <FeatureCard
            title={
              <>
                An Agent That
                <br /> Knows Your Business.
              </>
            }
            subtitle="Feed it your docs, FAQs, pricing, and website. It answers like your best employee."
            icon={<BookOpenIcon className="size-7" />}
            className="col-span-full md:col-start-3 md:col-end-5 md:row-start-1 md:row-end-2 pb-5"
          >
            <BusinessInfoSvg className="absolute -top-16 w-full -translate-x-1/2 left-1/2" />
          </FeatureCard>

          {/* Card 3 - Built in Minutes */}
          <FeatureCard
            title={
              <>
                Built in Minutes.
                <br /> Not Weeks. No Code.
              </>
            }
            subtitle="No engineers needed. Configure your AI phone agent in under an hour with our no-code builder."
            icon={<ZapIcon className="size-7" />}
            className="col-span-full md:col-start-5 md:col-end-7 md:row-start-1 md:row-end-2"
          >
            <DotPattern
              width={20}
              height={20}
              cx={1}
              cy={1}
              cr={1}
              opacity={0.8}
              className={cn(
                "mask-[linear-gradient(to_bottom,white_15%,transparent)]",
              )}
            />
            <WorkflowSvg className="absolute left-0 top-0 md:w-full w-[420px] md:h-auto pb-5 -scale-95 rotate-180" />
          </FeatureCard>

          {/* Card 4 - Sounds Human */}
          <FeatureCard
            title={
              <>
                Sounds Human.
                <br /> Thinks AI.
              </>
            }
            className="col-span-full row-start-4 row-end-6 md:col-start-3 md:col-end-5 md:row-start-2 md:row-end-3 text-white rounded-xl justify-center text-center p-0 md:h-auto"
            hClassName="absolute -translate-1/2 left-1/2 top-1/2 text-4xl md:text-2xl lg:text-3xl xl:text-4xl leading-[1.2] font-medium tracking-tighter w-full max-w-full h-fit"
          >
            <Grainient
              className="absolute! top-0 left-0 h-full w-full"
              color3="#44b4ff"
              color2="#1a0d8a"
              color1="#44b4ff"
              rotationAmount={0}
              blendAngle={25}
              colorBalance={0.35}
              blendSoftness={0.5}
              warpStrength={1.8}
              warpFrequency={3.5}
              warpSpeed={0.5}
              warpAmplitude={55}
              contrast={1.8}
              saturation={1.5}
              zoom={0.65}
              centerX={0.1}
              centerY={0.1}
              grainAmount={0.12}
              grainScale={1.2}
              noiseScale={5.5}
              timeSpeed={0}
            />
          </FeatureCard>

          {/* Card 5 - Speak Every Language */}
          <FeatureCard
            title={
              <>
                Speak Every Language.
                <br /> Win Every Customer.
              </>
            }
            subtitle="Supporting 150+ languages so no customer ever gets lost in translation."
            className={cn(
              "col-span-full md:col-start-5 md:col-end-7 md:row-start-2 md:row-end-4 pb-8",
            )}
            icon={<GlobeIcon className="size-7" />}
          >
            <GridPattern
              x={0}
              y={-1}
              strokeDasharray={"4 2"}
              className={cn(
                "mask-[radial-gradient(350px_circle_at_center,white,transparent)]",
                "mask-[linear-gradient(to_bottom,white_25%,transparent)]",
              )}
            />
            <Image
              alt=""
              src="world_map.svg"
              className={cn(
                "absolute h-[150%] w-auto max-w-none! max-h-none! -top-[25%] left-[20%]",
                "mask-[linear-gradient(to_bottom,white_25%,transparent)]",
              )}
              width={2000}
              height={2000}
            />
          </FeatureCard>

          {/* Card 6 - One Call */}
          <FeatureCard
            title={
              <>
                Integrate With Your Existing Stack.
                <br /> Act Automatically.
              </>
            }
            subtitle="Your AI agents connect to the tools and systems you already use and then actually do things with them. Real-time actions during the call, automated workflows after it ends. Cutting down manual work."
            icon={<Link className="size-6" />}
            className="col-span-full md:col-start-1 md:col-end-5 md:row-start-3 md:row-end-3 pb-8"
            hClassName="mb-1 text-[1.75rem] leading-[1.2]"
            pClassName="max-w-lg"
          >
            <IntegrationGrid className="absolute! -top-7 lg:-top-7 xl:-top-10 -right-20 md:-right-45" />
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}

export const FeatureCard = memo(function FeatureCard({
  title,
  subtitle,
  icon,
  className,
  children,
  hClassName,
  pClassName,
  reverse,
}: {
  title?: React.ReactNode;
  subtitle?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  pClassName?: string;
  hClassName?: string;
  reverse?: boolean;
}) {
  return (
    <div
      className={cn(
        "bg-linear-to-b from-[#f5f5f5] to-[#FAFAFA] relative rounded-4xl border border-border-200 z-10 flex font-sans justify-between overflow-hidden text-black px-6 py-5",
        reverse ? "flex-col-reverse" : "flex-col",
        className,
      )}
      style={{
        boxShadow: "rgba(89, 89, 89, 0.04) 0px 4.8vw 8.533vw 0px",
      }}
    >
      <div className="flex-1 z-0">{children}</div>
      {(icon || title || subtitle) && (
        <div className="flex flex-col gap-1 md:gap-1.5 xl:gap-2.5 z-5">
          {title && (
            <h3
              className={cn(
                "text-2xl sm:text-xl md:text-[15px] lg:text-[1.2rem] xl:text-[1.5rem] z-5 font-medium tracking-tight leading-[1.2]",
                hClassName,
              )}
            >
              {title}
            </h3>
          )}
          {subtitle && (
            <p
              className={cn(
                "max-w-xl z-5 text-base sm:text-base md:text-xs lg:text-[0.9rem] xl:text-base text-stone-500/80 leading-[1.2]",
                pClassName,
              )}
            >
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
});
