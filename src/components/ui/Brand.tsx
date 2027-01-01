
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { site } from "@/data/site";

const SPLASH_COMPLETE_EVENT = "splash:complete";

export default function Brand() {
  const [splashComplete, setSplashComplete] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.splashComplete === "true") {
      setSplashComplete(true);
      return;
    }

    const handleSplashComplete = () => setSplashComplete(true);
    window.addEventListener(SPLASH_COMPLETE_EVENT, handleSplashComplete, { once: true });

    return () => window.removeEventListener(SPLASH_COMPLETE_EVENT, handleSplashComplete);
  }, []);

  return (
    <Link href="/" className="relative flex h-[70px] w-[min(62vw,243px)] shrink-0 items-center mx-5 md:mx-0 no-underline">
      <motion.div
        className="brand-wordmark absolute left-0 w-[78%]"
        initial={{ opacity: 0, x: -15 }}
        animate={splashComplete ? { opacity: 1, x: 0 } : { opacity: 0, x: -15 }}
        transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
      >
        <Image
          src="/logot.png"
          alt={site.name}
          width={190}
          height={79}
          priority
          className="h-auto w-full object-contain"
        />
      </motion.div>
      <motion.div
        className="brand-mark absolute left-0 z-10 max-md:left-[78%]"
        initial={{ opacity: 0, x: 0 }}
        animate={splashComplete ? { opacity: 1, x: 190 } : { opacity: 0, x: 0 }}
        transition={{
          opacity: { duration: 0.1 },
          x: { duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] },
        }}
      >
        <Image
          src="/logoml.png"
          alt=""
          width={50}
          height={57}
          priority
          className="h-auto ml-2 w-[min(13vw,50px)] object-contain"
        />
      </motion.div>
    </Link>
  );
}
