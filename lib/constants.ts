import { clientEnv } from "./env";

export const INITIAL_LOAD_DURATION = 2000;

export const menuItems = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/#features" },
  { name: "Contact Us", href: "/contact-us" },
  { name: "Pricing", href: "/pricing" },
];

export const navigationLinks = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  // { label: "Live Demo", href: "#final-cta" },
  { label: "Pricing", href: "/pricing" },
  { label: "Login", href: `${clientEnv.NEXT_PUBLIC_APP_URL}/login` },
];

export const socialLinks = [
  { label: "Linkedin", href: "http://linkedin.com/company/108098022" },
  { label: "X (Twitter)", href: "https://x.com/hyper.sc.ai" },
  {
    label: "Facebook",
    href: "#",
  },
];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-of-service" },
];
