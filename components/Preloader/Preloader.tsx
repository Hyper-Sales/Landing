"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

import { opacity, slideUp } from "./anim";

const words = [
  "Hyper",
  "Iper",
  "Híper",
  "ハイパー",
  "Υπέρ",
  "Гипер",
  "هايبر",
  "היפר",
  "하이퍼",
  "Hyper",
];

export function Preloader() {
  const [index, setIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDimension({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  useEffect(() => {
    if (index == words.length - 1) return;
    setTimeout(
      () => {
        setIndex(index + 1);
      },
      index == 0 ? 1000 : 150,
    );
  }, [index]);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 300} 0 ${dimension.height}  L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height}  L0 0`;

  const curve = {
    initial: {
      d: initialPath,
      transition: {
        duration: 0.7,
        ease: [0.76, 0, 0.24, 1] as [number, number, number, number],
      },
    },
    exit: {
      d: targetPath,
      transition: {
        duration: 0.7,
        ease: [0.76, 0, 0.24, 1] as [number, number, number, number],
        delay: 0.3,
      },
    },
  };

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      exit="exit"
      className="fixed z-999999999 flex h-dvh w-screen items-center justify-center bg-[#0D3897]"
    >
      {dimension.width > 0 && (
        <>
          <motion.p
            variants={opacity}
            initial="initial"
            animate="enter"
            className="absolute z-1 flex items-center text-[42px] text-white"
          >
            <span className="me-[10px] block h-[10px] w-[10px] rounded-full bg-white"></span>
            {words[index]}
          </motion.p>
          <svg
            viewBox={`0 0 ${dimension.width} ${dimension.height + 300}`}
            preserveAspectRatio="none"
            className="absolute top-0 h-[calc(100%+300px)] w-full"
          >
            <motion.path
              variants={curve}
              initial="initial"
              exit="exit"
              className="fill-[#0D3897]"
            ></motion.path>
          </svg>
        </>
      )}
    </motion.div>
  );
}
