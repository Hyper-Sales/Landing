import Image from "next/image";
import { cn } from "@/lib/utils";
import { NewsletterForm } from "../NewsletterForm";
import { Iphone } from "./iphone";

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
			<div className="container flex flex-col items-center justify-center justify-self-center gap-22 lg:my-0 lg:flex-row">
				<div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-4 lg:gap-7 lg:w-3xl">
					<h2 className="text-[2.5rem] leading-none font-medium font-roboto tracking-tighter text-foreground sm:text-4xl md:text-5xl lg:text-6xl xl:text-[5.5rem] max-w-2xl">
						<span>Professional voice agents. Zero lines of code.</span>
					</h2>
					<p className="text-base text-muted-foreground md:text-xl lg:text-xl max-w-2xl">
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
