"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import logo from "../../assets/logo.svg";
import logoDark from "../../assets/logo-dark.svg";
import { IoMenu } from "../common/Icons";
import PublicMobileSidebar from "./PublicMobileSidebar";

export default function PublicNavbar() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="w-full bg-white dark:bg-black">
      <div className="relative flex justify-between items-center md:py-3 md:px-7 md:pt-4 md:mb-[0px] mb-0 border border-b border-gray-100">
        <Link href="/" className="hidden md:flex cursor-pointer">
          <Image width={140} height={140} src={logo} alt="Capsai" />
        </Link>

        <div className="hidden md:flex md:gap-10 md:items-center">
          <Link href="/pricing" className="dark:font-black dark:text-[#B3B3B3]">
            Pricing
          </Link>
          <Link href="/blog" className="dark:font-black dark:text-[#B3B3B3]">
            Blogs
          </Link>
          <div className="relative">
            <button
              onClick={() => setOpen((v) => !v)}
              className="pl-2 py-2 rounded-md dark:font-black dark:text-[#B3B3B3]"
            >
              Free Tools ▾
            </button>
            {open && (
              <div className="absolute -left-4 top-9 z-10 mt-2 w-64 bg-white dark:bg-[#1f1f1f] rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
                <Link
                  href="/youtube-short-downloader"
                  className="block px-4 py-2 text-sm font-black text-left text-blue-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={() => setOpen(false)}
                >
                  YouTube Shorts Downloader
                </Link>
                <Link
                  href="/youtube-thumbnail-downloader"
                  className="block px-4 py-2 text-sm font-black text-left text-blue-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={() => setOpen(false)}
                >
                  YouTube Thumbnail Downloader
                </Link>
                <Link
                  href="/instagram-reels-downloader"
                  className="block px-4 py-2 text-sm font-black text-left text-blue-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={() => setOpen(false)}
                >
                  Instagram Reels Downloader
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/upload-video"
            className="bg-black text-white px-6 py-3 rounded-full font-semibold"
          >
            Start Creating
          </Link>
        </div>

        <div className="md:hidden w-full px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image width={110} height={110} src={logo} alt="Capsai" />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/upload-video"
              className="bg-black text-white px-4 py-2 rounded-full text-sm font-semibold"
            >
              Start
            </Link>
            <button
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="text-black"
            >
              <IoMenu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
      <PublicMobileSidebar open={mobileOpen} setOpen={setMobileOpen} />
    </div>
  );
}
