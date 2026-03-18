import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function CoolButtonHeader() {
  const router = useRouter();
  const [isHovered, setisHovered] = useState<boolean>(false);

  function routeToLogin() {
    router.push("https://app.hyper-sales.com/login");
  }

  return (
    <motion.button
      suppressHydrationWarning
      onMouseEnter={() => setisHovered(true)}
      onMouseLeave={() => setisHovered(false)}
      onClick={routeToLogin}
      className=" relative overflow-hidden border-blue-700 border-[1.5px] bg-white/70 text-blue-700 text-[15px] font-medium tracking-tight font-untitled-sans  px-5 py-2.5 rounded-full  no-underline cursor-pointer flex flex-row items-center active:scale-97 backdrop-blur-md"
    >
      <motion.span
        className="relative z-10"
        animate={{
          color: isHovered ? "#000000" : "#1447e6",
        }}
        transition={{ duration: 0.2, ease: [0.215, 0.61, 0.355, 1] }}
      >
        Login
      </motion.span>
      <motion.div
        className="absolute z-0 -translate-x-1/2 left-1/2 -bottom-5 h-5 w-5 rounded-full bg-blue-700"
        animate={{ scale: isHovered ? 10 : 0 }}
        transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
      />
    </motion.button>
  );
}
