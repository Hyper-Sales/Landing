"use client";

import { useState, use, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { emailService } from "@/services/email.service";
import { Mail, Phone } from "lucide-react";
import { contactSchema } from "@/lib/validations/contact";

type PageProps = {
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default function ContactUs({ searchParams }: PageProps) {
	const resolvedSearchParams = use(searchParams);
	const contentFromParams = (resolvedSearchParams?.content ||
		resolvedSearchParams?.message) as string | undefined;

	const defaultFormData = {
		firstName: "",
		lastName: "",
		email: "",
		company: "",
		phone: "",
		message: contentFromParams || "",
		newsletter: false,
	};

	const [formData, setFormData] = useState(defaultFormData);

	const [status, setStatus] = useState<
		"idle" | "loading" | "success" | "error"
	>("idle");
	const [errorMessage, setErrorMessage] = useState("");

	useEffect(() => {
		if (status === "success") {
			const timer = setTimeout(() => {
				setStatus("idle");
			}, 2000);
			return () => clearTimeout(timer);
		}
	}, [status]);

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		if (status === "error") setStatus("idle");
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleCheckboxChange = (checked: boolean) => {
		if (status === "error") setStatus("idle");
		setFormData((prev) => ({ ...prev, newsletter: checked }));
	};

	const handleSubmit = async (e: React.SubmitEvent) => {
		e.preventDefault();

		const parseResult = contactSchema.safeParse(formData);
		if (!parseResult.success) {
			setErrorMessage(
				parseResult.error.issues[0]?.message || "Invalid input data",
			);
			setStatus("error");
			return;
		}

		setStatus("loading");

		try {
			await emailService.sendEmail(formData);
			setStatus("success");
			setFormData(defaultFormData);
		} catch (err) {
			setErrorMessage(
				err instanceof Error
					? err.message
					: "Something went wrong. Please try again.",
			);
			setStatus("error");
		}
	};

	return (
		<section className="relative w-full">
			<div className="grid min-h-screen lg:grid-cols-2">
				<div className="relative hidden lg:block bg-[#0D3897]">
					<div className="absolute inset-0 bg-black/40"></div>
					<div className="relative flex h-full flex-col justify-end p-8 lg:p-12 text-white">
						<p className="mb-2 text-sm lg:text-base tracking-widest uppercase opacity-80">
							Get in touch
						</p>
						<h2 className="text-4xl lg:text-5xl xl:text-6xl tracking-tight font-medium">
							Let&apos;s create something amazing together
						</h2>
					</div>
				</div>
				<div className="flex flex-col justify-center px-6 py-20 md:px-12 md:py-16 lg:px-16">
					<div className="mx-auto w-full max-w-md">
						<div className="mb-8 md:mb-10">
							<h1 className="mb-3 md:mb-4 text-3xl font-medium tracking-tight sm:text-4xl md:text-4xl">
								Contact Us
							</h1>
							<p className="text-sm sm:text-base text-muted-foreground">
								Fill out the form and our team will get back to you within 24
								hours.
							</p>
						</div>
						<div className="mb-8 md:mb-10 flex flex-col gap-4 sm:flex-row sm:gap-8">
							<a
								href="mailto:hello@studio.com"
								className="group flex items-center gap-2 text-sm sm:text-sm whitespace-nowrap"
							>
								<Mail
									className="size-4 sm:size-5 text-muted-foreground"
									aria-hidden="true"
								/>
								<span className="group-hover:underline">
									contact@hyper-sales.com
								</span>
							</a>
							<a
								href="tel:+972 54 777 7340"
								className="group flex items-center gap-2 text-sm sm:text-sm whitespace-nowrap"
							>
								<Phone
									className="size-4 sm:size-5 text-muted-foreground"
									aria-hidden="true"
								/>
								<span className="group-hover:underline whitespace-nowrap">
									+972 54 777 7340
								</span>
							</a>
						</div>
						<form onSubmit={handleSubmit}>
							<div
								data-slot="field-group"
								className="flex w-full flex-col gap-5"
							>
								<div className="grid gap-4 sm:grid-cols-2">
									<div className="gap-3 flex w-full flex-col">
										<Label htmlFor="firstName">
											First Name <span className="text-destructive">*</span>
										</Label>
										<Input
											id="firstName"
											placeholder="John"
											name="firstName"
											value={formData.firstName}
											onChange={handleChange}
											required
											disabled={status === "loading"}
										/>
									</div>
									<div className="gap-3 flex w-full flex-col">
										<Label htmlFor="lastName">
											Last Name <span className="text-destructive">*</span>
										</Label>
										<Input
											id="lastName"
											placeholder="Doe"
											name="lastName"
											value={formData.lastName}
											onChange={handleChange}
											required
											disabled={status === "loading"}
										/>
									</div>
									<div className="gap-3 flex w-full flex-col">
										<Label htmlFor="email">
											Work Email <span className="text-destructive">*</span>
										</Label>
										<Input
											id="email"
											placeholder="john@company.com"
											type="email"
											name="email"
											value={formData.email}
											onChange={handleChange}
											required
											disabled={status === "loading"}
										/>
									</div>
									<div className="gap-3 flex w-full flex-col">
										<Label htmlFor="company">
											Company{" "}
											<span className="text-muted-foreground font-normal">
												(Optional)
											</span>
										</Label>
										<Input
											id="company"
											placeholder="Your Company"
											name="company"
											value={formData.company}
											onChange={handleChange}
											disabled={status === "loading"}
										/>
									</div>
								</div>
								<div className="gap-3 flex w-full flex-col">
									<Label htmlFor="phone">
										Phone Number{" "}
										<span className="text-muted-foreground font-normal">
											(Optional)
										</span>
									</Label>
									<Input
										id="phone"
										placeholder="+1 (555) 000-0000"
										type="tel"
										name="phone"
										value={formData.phone}
										onChange={handleChange}
										disabled={status === "loading"}
									/>
								</div>
								<div className="gap-3 flex w-full flex-col">
									<Label htmlFor="message">
										Message <span className="text-destructive">*</span>
									</Label>
									<Textarea
										name="message"
										id="message"
										placeholder="Tell us about your project..."
										rows={5}
										value={formData.message}
										onChange={handleChange}
										required
										disabled={status === "loading"}
									/>
								</div>
								<div className="flex items-center space-x-2">
									<Checkbox
										id="newsletter"
										name="newsletter"
										checked={formData.newsletter}
										onCheckedChange={handleCheckboxChange}
										disabled={status === "loading"}
									/>
									<Label
										htmlFor="newsletter"
										className="font-normal cursor-pointer"
									>
										Join our newsletter
									</Label>
								</div>
								<div className="relative min-h-[24px] flex items-center">
									<AnimatePresence mode="wait">
										{status === "error" && (
											<motion.p
												key="error"
												initial={{ opacity: 0 }}
												animate={{ opacity: 1 }}
												exit={{ opacity: 0 }}
												transition={{ duration: 0.25, ease: "easeInOut" }}
												className="absolute inset-0 text-sm text-destructive font-medium"
											>
												{errorMessage ||
													"Something went wrong. Please try again."}
											</motion.p>
										)}

										{status === "success" && (
											<motion.p
												key="success"
												initial={{ opacity: 0 }}
												animate={{ opacity: 1 }}
												exit={{ opacity: 0 }}
												transition={{ duration: 0.25, ease: "easeInOut" }}
												className="absolute inset-0 text-sm text-green-600 font-medium"
											>
												Message Sent! Thank you for reaching out.
											</motion.p>
										)}
									</AnimatePresence>
								</div>
								<PrimaryButton
									text={status === "loading" ? "Sending..." : "Send Message"}
									className="rounded-lg shadow-none mt-2"
									type="submit"
									disabled={status === "loading"}
								/>
							</div>
						</form>
					</div>
				</div>
			</div>
		</section>
	);
}
