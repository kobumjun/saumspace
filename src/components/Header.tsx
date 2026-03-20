"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "홈" },
    { href: "/product", label: "사주 상담" },
    { href: "/reserve", label: "상담 신청" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          href="/"
          className="font-serif text-xl font-medium tracking-wide text-white/90 transition-opacity hover:opacity-80"
        >
          사주
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/60 transition-colors hover:text-white/90"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/reserve"
            className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-all hover:bg-white/20"
          >
            상담 신청
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="메뉴"
        >
          <span
            className={`block h-0.5 w-6 bg-white/80 transition-transform ${
              mobileOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-white/80 transition-opacity ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-white/80 transition-transform ${
              mobileOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 top-16 flex flex-col gap-6 bg-[#0b0b0f]/98 p-6 backdrop-blur-xl md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-2xl text-white/90"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/reserve"
              onClick={() => setMobileOpen(false)}
              className="mt-4 rounded-full border border-white/20 px-6 py-3 text-center"
            >
              상담 신청
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
