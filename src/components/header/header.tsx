"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./style.module.scss";
import { opacity, background } from "./anim";
import Nav from "./nav";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { LanguageToggle, useLanguage } from "@/contexts/language";
import { Button } from "../ui/button";
import { config } from "@/data/config";
import OnlineUsers from "../realtime/online-users";
import { GameTrigger } from "../game/game-trigger";

interface HeaderProps {
  loader?: boolean;
}

const Header = ({ loader }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const isHome = usePathname() === "/";
  const { lang } = useLanguage();

  // Lock body scroll while the navigation overlay is open
  useEffect(() => {
    if (!isActive) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [isActive]);

  return (
    <motion.header
      className={cn(
        styles.header,
        "transition-colors delay-100 duration-500 ease-in z-[99999]"
      )}
      style={{
        background: isActive ? "hsl(var(--background))" : "transparent",
      }}
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        delay: loader ? 3.5 : 0, // 3.5 for loading, .5 can be added for delay
        duration: 0.8,
      }}
    >
      {/* <div
        className="absolute inset-0 "
        style={{
          mask: "linear-gradient(rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 12.5%)",
        }}
      >
      </div> */}
      <div className={cn(styles.bar, "flex items-center justify-between gap-2")}>
        <Link href="/" className="flex items-center justify-center min-w-0">
          <Button variant={"link"} className="text-xs sm:text-md px-1 sm:px-4 truncate max-w-[190px] sm:max-w-none">
            {config.author}
          </Button>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2 ml-auto mr-2 sm:mr-4 shrink-0">
          <FunnyThemeToggle className="w-6 h-6 flex" />
          <LanguageToggle />
        </div>
        {isHome && process.env.NEXT_PUBLIC_WS_URL && (
          <div className="flex items-center">
            <GameTrigger className="mr-3" />
            <OnlineUsers />
          </div>
        )}
        <Button
          variant={"ghost"}
          onClick={() => setIsActive(!isActive)}
          aria-label={isActive ? "Close menu" : "Open menu"}
          aria-expanded={isActive}
          className={cn(
            styles.el,
            "m-0 p-0 h-6 bg-transparent flex items-center justify-center"
          )}
        >
          <div className="relative hidden md:flex items-center">
            <motion.p
              variants={opacity}
              animate={!isActive ? "open" : "closed"}
            >
              {lang === "id" ? "Menu" : "Menu"}
            </motion.p>
            <motion.p variants={opacity} animate={isActive ? "open" : "closed"}>
              {lang === "id" ? "Tutup" : "Close"}
            </motion.p>
          </div>
          <div
            className={`${styles.burger} ${isActive ? styles.burgerActive : ""
              }`}
          ></div>
        </Button>
      </div>
      <motion.div
        variants={background}
        initial="initial"
        animate={isActive ? "open" : "closed"}
        onClick={() => setIsActive(false)}
        className={styles.background}
      ></motion.div>
      <AnimatePresence mode="wait">
        {isActive && <Nav setIsActive={setIsActive} />}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
