
"use client";

import { site } from "@/data/site";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Brand() {
  return (
    <div className="relative flex items-center h-[70px] w-[243px]">

      {/* Brand text - appears at original logo position */}
      <motion.div
        className="absolute left-0"
        initial={{ opacity: 0, x: -15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.5,
          delay: 0.7,
          ease: "easeOut",
        }}
      >
        <Image
          src="/logot.png"
          alt={site.name}
          width={190}
          height={70}
          priority
        />
      </motion.div>

      {/* Logo - appears first, then moves right */}
      <motion.div
        className="absolute left-0 z-10"
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: 1, x: 190 }}
        transition={{
          opacity: { duration: 0.1 },
          x: {
            duration: 0.9,
            delay: 0.5,
            ease: [0.22, 1, 0.36, 1],
          },
        }}
      >
        <Image
          src="/logoml.png"
          alt={site.name}
          width={50}
          height={50}
          priority
        />
      </motion.div>

    </div>
  );
}
