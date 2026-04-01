"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const tabs = [
  "Accueil",
  "Dev",
  "Marketing",
  "Ads",
  "Réalisation",
  "Contact",
];

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex h-20 items-center justify-between px-6 lg:px-12 pointer-events-none">
      {/* Left: Logo */}
      <div className="flex-1 pointer-events-auto">
        <button
          onClick={() => setActiveTab("Accueil")}
          className="text-2xl font-bold tracking-tight text-slate-800 focus:outline-none"
        >
          JUYO
        </button>
      </div>

      {/* Center: Desktop Navigation (Glassmorphism Pill) */}
      <div className="hidden lg:flex flex-1 justify-center pointer-events-auto">
        <nav className="flex items-center space-x-1 rounded-full bg-white/40 backdrop-blur-md border border-white/50 px-2 py-2 shadow-sm">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={twMerge(
                  clsx(
                    "relative px-4 py-2 rounded-full text-sm font-medium transition-colors focus:outline-none",
                    isActive
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                  )
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-[#E2725B] rounded-full -z-10 shadow-sm"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right: Contact CTA */}
      <div className="hidden lg:flex flex-1 justify-end pointer-events-auto">
        <button
          onClick={() => setActiveTab("Contact")}
          className="rounded-full bg-[#E2725B] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#c95d47] transition-colors focus:outline-none focus:ring-2 focus:ring-[#E2725B] focus:ring-offset-2"
        >
          Contact
        </button>
      </div>

      {/* Mobile: Hamburger Button */}
      <div className="flex lg:hidden flex-1 justify-end pointer-events-auto">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-full bg-white/60 backdrop-blur-md border border-white/50 shadow-sm text-slate-700 hover:bg-white focus:outline-none"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-24 inset-x-4 p-4 rounded-3xl bg-white/80 backdrop-blur-xl border border-white/50 shadow-lg lg:hidden flex flex-col space-y-2 pointer-events-auto"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setIsMobileMenuOpen(false);
                  }}
                  className={twMerge(
                    clsx(
                      "w-full px-6 py-3 text-left rounded-2xl text-base font-medium transition-colors",
                      isActive
                        ? "bg-[#E2725B] text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    )
                  )}
                >
                  {tab}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
