import React from "react";

export default function Footer() {
  return (
    <footer className="bg-ink px-4 sm:px-6 lg:px-10 py-[26px] text-sand text-sm md:text-base">
      <p className="w-full max-w-[1200px] mx-auto">
        © {new Date().getFullYear()} Felicia Udosen
      </p>
    </footer>
  );
}
