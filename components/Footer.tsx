import { ArrowRight, ArrowUpRight } from "lucide-react";
import { legalLinks, navigationLinks, socialLinks } from "@/lib/constants";
import { useState } from "react";
import { addToNewsletter } from "@/services/newsletter.service";
import { toast } from "sonner";

export default function Footer() {
	const [email, setEmail] = useState("");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		await addToNewsletter(email);
		toast.success("Thank you for subscribing to our newsletter!");
		setEmail("");
	};
	const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setEmail(e.target.value);
	};

	return (
		<section className="dark bg-[#0D3897] py-32 lg:pt-42 lg:pb-0 text-foreground w-full">
			<div className="w-full">
				<div className="page-width">
					{/* Top Section */}
					<div className="flex flex-col justify-between gap-15 lg:flex-row">
						<div className="flex flex-col gap-10">
							<p className="relative text-4xl font-medium tracking-tighter lg:text-5xl">
								Deploy Your AI Call Center
							</p>
							<div className="space-y-1 text-sm font-light lg:text-base">
								<p className="font-normal tracking-tight text-base lg:text-xl">
									Get Support:{" "}
								</p>
								<a href="#" className="hover:underline">
									contact@hyper-sales.com
								</a>
							</div>
						</div>

						<div className="grid w-full max-w-xs grid-cols-2 gap-10 text-sm font-light lg:text-base">
							{/* Navigation Links */}
							<ul className="space-y-1">
								{navigationLinks.map((link) => (
									<li key={link.label}>
										<a
											href={link.href}
											className="tracking-tight text-foreground hover:underline"
										>
											{link.label}
										</a>
									</li>
								))}
							</ul>

							{/* Social Links */}
							<ul className="space-y-1">
								{socialLinks.map((link) => (
									<li key={link.label}>
										<a
											href={link.href}
											className="group flex items-center gap-1 tracking-tight text-foreground hover:underline"
										>
											{link.label}{" "}
											<ArrowUpRight
												className="size-3.5 text-foreground"
												aria-hidden="true"
											/>
										</a>
									</li>
								))}
							</ul>
						</div>
					</div>

					{/* Bottom Section */}
					<div className="mt-20 flex flex-col justify-between gap-15 lg:flex-row">
						<div className="flex w-full max-w-md flex-col gap-10">
							<div className="space-y-1 text-base font-normal tracking-tight lg:text-xl">
								<p>Join our newsletter: </p>
								<form
									className="flex w-full items-end border-b border-b-foreground/20"
									onSubmit={handleSubmit}
								>
									<input
										suppressHydrationWarning
										data-slot="input"
										className="h-9 w-full bg-transparent text-base outline-none mt-8 border-0 p-0 uppercase placeholder:text-foreground/35 focus-visible:ring-0 lg:text-base disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
										placeholder="email*"
										type="text"
										value={email}
										onChange={handleEmailChange}
									/>
									<button
										suppressHydrationWarning
										data-slot="button"
										data-variant="ghost"
										data-size="default"
										className="rounded-md border border-transparent text-sm font-medium inline-flex items-center justify-center whitespace-nowrap cursor-pointer transition-all disabled:pointer-events-none disabled:opacity-50 outline-none select-none hover:bg-foreground/10 hover:text-foreground h-9 gap-1.5 px-2.5"
										type="submit"
									>
										<ArrowRight aria-hidden="true" />
									</button>
								</form>
							</div>
						</div>

						<div className="grid w-full max-w-xs grid-cols-2 gap-10 text-sm font-light lg:text-base">
							<div className="space-y-1">
								<div className="w-32">Tel Aviv,</div>
								<div className="w-32">Israel</div>
							</div>

							{/* Legal Links */}
							<ul className="space-y-1">
								{legalLinks.map((link) => (
									<li key={link.label}>
										<a
											href={link.href}
											className="group flex items-center gap-1 tracking-tight text-foreground hover:underline"
										>
											{link.label}{" "}
										</a>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>

				{/* Large HYPER Text */}
				<div className="w-full relative overflow-hidden hidden lg:flex items-start mt-20">
					<h5 className="xl:text-[32cqi] tracking-tight w-full text-center uppercase h-[0.8em] font-sans font-extrabold leading-none whitespace-nowrap pointer-events-none text-white">
						hyper
					</h5>
				</div>
			</div>
		</section>
	);
}
