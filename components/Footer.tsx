import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { legalLinks, navigationLinks, socialLinks } from "@/lib/constants";
import { clientEnv } from "@/lib/env";
import { addToNewsletter } from "@/services/newsletter.service";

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
    <section className="dark w-full bg-[#0D3897] py-32 text-foreground lg:pt-42 lg:pb-0">
      <div className="w-full">
        <div className="page-width">
          {/* Top Section */}
          <div className="flex flex-col justify-between gap-15 lg:flex-row">
            <div className="flex flex-col gap-10">
              <p className="relative text-4xl font-medium tracking-tighter lg:text-5xl">
                Deploy Your AI Call Center
              </p>
              <div className="space-y-1 text-sm font-light lg:text-base">
                <p className="text-base font-normal tracking-tight lg:text-xl">
                  Get Support:{" "}
                </p>
                <a href="#" className="hover:underline">
                  {clientEnv.NEXT_PUBLIC_CONTACT_MAIL}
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
                    className="mt-8 h-9 w-full border-0 bg-transparent p-0 text-base uppercase outline-none placeholder:text-foreground/35 focus-visible:ring-0 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 lg:text-base"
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
                    className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-transparent px-2.5 text-sm font-medium whitespace-nowrap transition-all outline-none select-none hover:bg-foreground/10 hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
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
        <div className="relative mt-20 hidden w-full items-start overflow-hidden lg:flex">
          <h5 className="pointer-events-none h-[0.8em] w-full text-center font-sans leading-none font-extrabold tracking-tight whitespace-nowrap text-white uppercase xl:text-[32cqi]">
            hyper
          </h5>
        </div>
      </div>
    </section>
  );
}
