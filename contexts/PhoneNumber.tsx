"use client";
// Hooks
import { createContext, useCallback, useEffect, useState } from "react";
// Utils
import { getCookie, setCookie } from "@/lib/client_cookies";

export const PhoneNumberContext = createContext<{
	phoneNumber?: string;
	setPhoneNumber: (value: string) => void;
	verifiedPhoneNumber?: string;
	setVerifiedPhoneNumber: (value: string) => void;
} | null>(null);

export function PhoneNumberProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const [phoneNumber, setPhoneNumber] = useState<string>();
	const [verifiedPhoneNumber, setVerifiedPhoneNumber] = useState<string>();

	useEffect(() => {
		const saved = getCookie("phone_number");
		// eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydrate from cookie (external source)
		if (saved) setPhoneNumber(saved);
	}, []);

	const updatePhoneNumber = useCallback((value: string) => {
		setPhoneNumber(value);
		setCookie("phone_number", value, 30);
	}, []);

	return (
		<PhoneNumberContext.Provider
			value={{
				phoneNumber,
				setPhoneNumber: updatePhoneNumber,
				verifiedPhoneNumber,
				setVerifiedPhoneNumber,
			}}
		>
			{children}
		</PhoneNumberContext.Provider>
	);
}
