"use client";

import { createContext, useState } from "react";

/**
 * The phone number a visitor verified by SMS, shared by every live demo
 * on the site: verify once, and the other demos start right away. Mounted
 * in the root layout, so it lasts while the visitor moves between pages
 * and is forgotten on refresh.
 */
export const VerifiedPhoneContext = createContext<{
  verifiedPhoneNumber?: string;
  setVerifiedPhoneNumber: (value: string) => void;
} | null>(null);

export function VerifiedPhoneProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [verifiedPhoneNumber, setVerifiedPhoneNumber] = useState<string>();
  return (
    <VerifiedPhoneContext.Provider
      value={{ verifiedPhoneNumber, setVerifiedPhoneNumber }}
    >
      {children}
    </VerifiedPhoneContext.Provider>
  );
}
