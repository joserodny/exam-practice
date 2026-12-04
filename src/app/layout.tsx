import "./globals.css";

import type { Metadata } from "next";
import { Suspense } from "react";
import { AppShell } from "@/components/shell/app-shell";
import { Providers } from "./providers";
import { storageKeys } from "@/lib/storage";

export const metadata: Metadata = {
  title: "Study desk",
  description:
    "A personal desk for supervisory-exam study. Practice items are not official examination questions.",
};

const themeScript = `(function(){try{var k=${JSON.stringify(storageKeys.theme)};if(localStorage.getItem(k)==="dark"){document.documentElement.classList.add("dark");document.documentElement.dataset.theme="dark"}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full">
        <Providers>
          <Suspense fallback={<div className="min-h-full bg-body" />}>
            <AppShell>{children}</AppShell>
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}