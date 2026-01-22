"use client";

import { ThemeProvider } from "next-themes";
import { NewsProvider } from "@/context/NewsContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <NewsProvider>{children}</NewsProvider>
    </ThemeProvider>
  );
}
