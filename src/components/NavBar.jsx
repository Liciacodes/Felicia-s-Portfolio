import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import NavLinks from "./NavLinks";
import {
  BracketsCurly,
  At,
  List,
  X,
  NotePencil,
  Stack,
} from "phosphor-react";
import Logo from "./Logo";
import { fadeIn } from "../lib/motion";

const SECTIONS = [
  { id: "projects", label: "Work", icon: BracketsCurly },
  { id: "writing", label: "Writing", icon: NotePencil },
  { id: "skills", label: "Skills", icon: Stack },
  { id: "contact", label: "Contact", icon: At },
];

const TRACKED_IDS = ["hero", ...SECTIONS.map((section) => section.id)];

export default function NavBar({ scrollToSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  // Where the phone menu slides in from. Written as a full transform so the
  // browser can run it off the main thread; with reduced motion it only fades.
  const menuClosed = reduceMotion ? "translateY(0px)" : "translateY(-12px)";

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 8);

    const atBottom =
      window.innerHeight + y >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
      setActiveId(TRACKED_IDS[TRACKED_IDS.length - 1]);
      return;
    }

    const line = window.innerHeight * 0.45;
    let current = TRACKED_IDS[0];
    for (const id of TRACKED_IDS) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= line) current = id;
    }
    setActiveId(current);
  });

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const goTo = (id) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  const renderLinks = (underlineId) => (
    <>
      {SECTIONS.map(({ id, label, icon }) => (
        <NavLinks
          key={id}
          to={`#${id}`}
          label={label}
          icon={icon}
          active={activeId === id}
          underlineId={underlineId}
          onClick={() => goTo(id)}
        />
      ))}
    </>
  );

  return (
    <>
      <nav
        className={`sticky -top-px z-30 w-full bg-white border-b pt-[calc(env(safe-area-inset-top)+1px)] transition-colors duration-base ease-signature ${
          scrolled ? "border-sand/40" : "border-transparent"
        }`}
      >
        <div className="relative z-10 flex items-end justify-between h-[69px] py-4 px-4 sm:px-6 lg:px-[max(2.5rem,calc((100%-1200px)/2))] bg-white">
          <a
            href="#hero"
            aria-label="Felicia Udosen, back to top"
            onClick={(e) => {
              e.preventDefault();
              goTo("hero");
            }}
          >
            <Logo />
          </a>

          <div className="hidden md:flex items-center space-x-10">
            {renderLinks("nav-underline")}
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={32} weight="bold" className="text-accent" />
            ) : (
              <List size={32} weight="light" className="text-accent" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                key="backdrop"
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="fixed inset-0 top-[69px] bg-black/50 md:hidden"
                onClick={() => setMenuOpen(false)}
              />
              <motion.div
                key="menu"
                initial={{ opacity: 0, transform: menuClosed }}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                exit={{ opacity: 0, transform: menuClosed }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-full inset-x-0 flex flex-col items-center space-y-6 bg-white p-6 shadow-lg md:hidden"
              >
                {renderLinks()}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
