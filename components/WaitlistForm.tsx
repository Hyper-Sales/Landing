"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { ArrowRight, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { AnimatePresence, motion } from "motion/react";
import { waitlistService } from "@/services/waitlist.service";

export function WaitlistForm({ formClassName }: { formClassName?: string }) {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMessage("");

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setStatus('error');
            setErrorMessage("Please enter a valid email address.");
            setTimeout(() => {
                setStatus('idle');
                setErrorMessage("");
            }, 3000);
            return;
        }

        setStatus('loading');
        try {
            const supabase = createClient();
            await waitlistService.addToWaitlist(supabase, email);

            setStatus('success');
            setTimeout(() => setStatus('idle'), 3000);
            setEmail("");
        } catch (err) {
            console.error(err);
            setStatus('error');
            const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
            setErrorMessage(message);
            setTimeout(() => {
                setStatus('idle');
                setErrorMessage("");
            }, 3000);
        }
    };

    return (
        <div className="flex flex-col w-full items-center justify-center lg:items-start mt-4 gap-2">
            <form
                onSubmit={handleSubmit}
                className={cn(
                    "flex items-center w-full max-w-sm rounded-[3rem] bg-secondary/50 p-1.5 shadow-md border focus-within:ring-1 transition-all",
                    status === 'error'
                        ? "border-red-600 focus-within:border-red-600 focus-within:ring-red-600/40"
                        : status === 'success'
                            ? "border-green-600 focus-within:border-green-600 focus-within:ring-green-600/40"
                            : "border-border/50 focus-within:border-blue-600 focus-within:ring-primary/40", formClassName
                )}
            >
                <Input
                    type="email"
                    placeholder="Your Email"
                    className="flex-1 bg-transparent dark:bg-transparent border-none shadow-none focus-visible:ring-0 focus-visible:ring-offset-0  outline-none px-4 text-base placeholder:text-base placeholder:text-muted-foreground min-w-0"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === 'loading'}
                />
                <JoinWaitlistBtn disabled={status === 'loading'} isLoading={status === 'loading'} />
            </form>
            <div className="h-4 mt-2">
                <AnimatePresence mode="wait">
                    {status === 'error' && errorMessage && (
                        <motion.p
                            key="error"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="text-red-500 text-sm font-medium px-2"
                        >
                            {errorMessage}
                        </motion.p>
                    )}
                    {status === 'success' && (
                        <motion.p
                            key="success"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="text-green-500 text-sm font-medium px-2"
                        >
                            Successfully joined the waitlist!
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

function JoinWaitlistBtn({ onClick, className, disabled, isLoading }: { onClick?: () => void, className?: string, disabled?: boolean, isLoading?: boolean }) {
    return (
        <button
            suppressHydrationWarning
            onClick={onClick}
            disabled={disabled}
            className={cn(
                `group inline-flex items-center justify-center gap-2 
                rounded-full bg-blue-700 hover:bg-blue-600 border border-stone-500 px-6 py-3 cursor-pointer 
                font-sans font-semibold text-white no-underline 
                transition-all duration-200 ease-out
                active:scale-98 disabled:opacity-70 disabled:cursor-not-allowed
                `,
                className,
            )}
        >
            {/* Subtle shine effect on hover */}
            <span className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full pointer-events-none rounded-full" />

            <span className="relative flex items-center gap-2">
                Join Waitlist
                {isLoading ? (
                    <Loader2 size={16} className="animate-spin" />
                ) : (
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                )}
            </span>
        </button>
    )
}