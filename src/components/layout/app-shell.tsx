"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { CommandPalette } from "./command-palette";
import { MobileNav } from "./mobile-nav";
import { SidebarNav } from "./sidebar-nav";
import { ToastProvider } from "./toast-provider";

export function AppShell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const settings = window.localStorage.getItem("marketpulse.settings");
    const dark = settings ? JSON.parse(settings).theme !== "light" : true;
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  return (
    <ToastProvider>
      <SidebarNav />
      <main className="min-h-screen pb-24 lg:pl-72">
        <motion.div
          className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </main>
      <MobileNav />
      <CommandPalette />
    </ToastProvider>
  );
}
