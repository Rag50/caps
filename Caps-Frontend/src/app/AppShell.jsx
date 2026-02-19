"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const AppProviders = dynamic(() => import("./AppProviders"), { ssr: false });

export default function AppShell({ children, loginModal }) {
  const pathname = usePathname();

  if (pathname === "/") {
    return <>{children}</>;
  }

  return <AppProviders loginModal={loginModal}>{children}</AppProviders>;
}
