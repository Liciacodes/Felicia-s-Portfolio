import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "./Button";
import MagneticButton from "./MagneticButton";
import {
  Barcode,
  ClipboardText,
  DownloadSimple,
  EnvelopeSimple,
} from "phosphor-react";
import CheckedIcon from "./CheckedIcon";
import DecodeText from "./DecodeText";
import { EMAIL, RESUME_URL } from "../data";
import { fadeIn } from "../lib/motion";

// The name, one word per line. `fit` is that line's font size as a share of
// the hero's content width, measured in the real font (weight 800, -0.03em)
// so the word spans about 97% of the width. The words differ in width, so
// each line has its own size.
const NAME_LINES = [
  { text: "Felicia", fit: 0.37 },
  { text: "Udosen", fit: 0.3025 },
];
const NAME = NAME_LINES.map((line) => line.text).join(" ");

export default function Hero({ scrollToSection }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  // The label only decodes after the first copy, not on page load.
  const [hasCopied, setHasCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard
      .writeText(EMAIL)
      .then(() => {
        setIsCopied(true);
        setHasCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      })
      .catch((err) => {
        console.error("Failed to copy email: ", err);
      });
  };

  return (
    <section id="hero" className="w-full px-4 sm:px-6 lg:px-10 mt-10 md:mt-16">
      <div className="w-full max-w-[1200px] mx-auto">
        <p className="enter-fade inline-flex items-center gap-2 font-mono text-[13px] md:text-[14px] text-ink border border-sand/50 bg-sand/10 rounded-full px-3 py-1">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#138533] opacity-60 animate-ping motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#138533]" />
          </span>
          Open to remote roles
        </p>

        {/* Screen readers hear "Felicia Udosen" once; the letters that jump
            under the mouse are hidden from them. */}
        <h1 className="hero-name enter-lead font-extrabold text-ink mt-5 md:mt-7">
          <span className="sr-only">{NAME}</span>
          <span aria-hidden="true">
            {NAME_LINES.map((line) => (
              <span
                key={line.text}
                className="hero-name-line"
                style={{ "--fit": line.fit }}
              >
                {line.text.split("").map((char, index) => (
                  <span key={index} className="ch">
                    <span className="ch-glyph">{char}</span>
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h1>

        <p className="enter-support text-[18px] md:text-[22px] font-normal text-ink leading-8 md:leading-9 mt-6 md:mt-8 md:max-w-[673px]">
          👋🏽 I&apos;m a software engineer who ships full-stack, and a part-time
          pro swimmer. For 3+ years I&apos;ve been building web apps with React,
          TypeScript and Node. Lately, I&apos;ve been curious about AI, so
          I&apos;ve been building with it.
        </p>

        <div
          className="enter-support flex flex-col md:flex-row md:flex-wrap mt-8 md:items-center gap-3 md:gap-x-4"
          style={{ "--i": 2 }}
        >
          <MagneticButton className="w-full lg:w-[241px]">
            <Button
              label="View Projects"
              Icon={<Barcode size={36} weight="light" />}
              onClick={() => scrollToSection("projects")}
            />
          </MagneticButton>

          <MagneticButton className="w-full lg:w-[241px]">
            <Button
              label="Download Resume"
              variant="outline"
              Icon={<DownloadSimple size={22} weight="light" />}
              iconHover="group-hover:translate-y-0.5"
              href={RESUME_URL}
              download
            />
          </MagneticButton>

          <button
            className="flex items-center justify-between md:justify-start w-full md:w-auto px-0 md:px-4 py-1 md:gap-x-2 text-ink text-[18px] font-medium"
            onClick={copyToClipboard}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <span className="flex items-center justify-between md:justify-start w-full md:gap-x-2 whitespace-nowrap">
              <span aria-live="polite">
                <DecodeText
                  text={isCopied ? "Copied!" : "Copy Email"}
                  play={hasCopied}
                />
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isCopied ? "copied" : "copy"}
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="flex"
                >
                  {isCopied ? (
                    <CheckedIcon />
                  ) : isHovered ? (
                    <ClipboardText
                      size={22}
                      weight="light"
                      className="text-accent"
                    />
                  ) : (
                    <EnvelopeSimple
                      size={22}
                      weight="light"
                      className="text-accent"
                    />
                  )}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
