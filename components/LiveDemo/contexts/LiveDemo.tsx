"use client";
// Hooks
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { VerifiedPhoneContext } from "./VerifiedPhone";

// Utils
import { getCookie, setCookie } from "@/lib/client_cookies";
import { setSessionId as setSessionIdCookie } from "@/lib/session";

export const LiveDemoContext = createContext<{
  phoneNumber?: string;
  setPhoneNumber: (value: string) => void;
  verifiedPhoneNumber?: string;
  setVerifiedPhoneNumber: (value: string) => void;
  sessionId?: string;
} | null>(null);

export function LiveDemoProvider({ children }: { children: React.ReactNode }) {
  const [sessionId, setSessionId] = useState<string>();
  useEffect(() => {
    let sessionId = getCookie("session_id");
    if (!sessionId) sessionId = crypto.randomUUID();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydrate from cookie (external source)
    setSessionId(sessionId);
    setSessionIdCookie(sessionId);
  }, []);

  const [phoneNumber, setPhoneNumber] = useState<string>();
  useEffect(() => {
    const saved = getCookie("phone_number");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydrate from cookie (external source)
    if (saved) setPhoneNumber(saved);
  }, []);

  const updatePhoneNumber = useCallback((value: string) => {
    setPhoneNumber(value);
    setCookie("phone_number", value, 30);
  }, []);

  // Shared by every demo on the site (see VerifiedPhone.tsx); a demo
  // rendered outside the provider keeps its own.
  const shared = useContext(VerifiedPhoneContext);
  const [ownVerifiedPhoneNumber, setOwnVerifiedPhoneNumber] =
    useState<string>();
  const verifiedPhoneNumber = shared
    ? shared.verifiedPhoneNumber
    : ownVerifiedPhoneNumber;
  const setVerifiedPhoneNumber = shared
    ? shared.setVerifiedPhoneNumber
    : setOwnVerifiedPhoneNumber;

  return (
    <LiveDemoContext.Provider
      value={{
        phoneNumber,
        setPhoneNumber: updatePhoneNumber,
        verifiedPhoneNumber,
        setVerifiedPhoneNumber,
        sessionId,
      }}
    >
      {children}
    </LiveDemoContext.Provider>
  );
}
