"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { RxCross1 } from "./Icons";
import Button from "./Button";
import logoDark from "../../assets/logo-dark.svg";

export default function PublicMobileSidebar({ open, setOpen }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    {
      icon: "https://cdn.capsai.co/folderIcon.png",
      label: "My Videos",
      href: "/workspace/projects",
    },
    {
      icon: "https://cdn.capsai.co/fuelMinIcon.png",
      label: "Fuel Mins",
      href: "/pricing",
    },
    {
      icon: "https://cdn.capsai.co/helpIcon.png",
      label: "Help",
      href: "/feedback",
    },
  ];

  const isProjectPage = pathname === "/workspace/projects";

  const handleNavigate = (path) => {
    setIsOpen(false);
    setOpen(false);
    router.push(path);
  };

  return (
    <div
      className={`md:hidden fixed top-0 left-0 ${
        open ? "visible" : "-translate-x-[50rem] invisible"
      } flex flex-col gap-3 h-[100vh] w-[68%] z-[100] bg-white duration-300 p-2 sm:pl-15 overflow-y-auto`}
    >
      <div className="flex items-center justify-between text-black">
        <Link href="/" className="px-5 mt-6" onClick={() => setOpen(false)}>
          <Image width={100} height={60} src={logoDark} alt="Capsai" />
        </Link>
        <button onClick={() => setOpen(false)}>
          <RxCross1
            className="font-bold text-xl h-[35px] w-[35px] p-[8px] bg-[#F0F0F0] border-[#E6E6E6] dark:border-1 dark:border-[#29292B] rounded-lg"
          />
        </button>
      </div>

      <div className="flex flex-col mt-[50px] gap-7">
        <ul>
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                href={item.href}
                className="flex items-center p-4 px-8 hover:text-black hover:font-bold rounded-[8px] gap-4 text-black hover:bg-[#F5F5F5] dark:hover:bg-gray-800"
                onClick={() => setOpen(false)}
              >
                {item.icon && (
                  <Image src={item.icon} alt="Item Icon" width={24} height={24} />
                )}
                <span>{item.label}</span>
              </Link>
            </li>
          ))}

          <li className="relative">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="flex w-full items-center p-4 px-8 gap-4 text-black rounded-[8px] hover:bg-[#F5F5F5] hover:font-bold dark:hover:bg-gray-800"
            >
              <Image
                src="/assets/free-tool-icon.png"
                alt="Free Tools"
                width={24}
                height={24}
              />
              <span>Free Tools</span>
            </button>

            {isOpen && (
              <div className="mt-2 w-56 mx-auto bg-white dark:bg-[#1f1f1f] rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
                <div className="py-1">
                  <button
                    onClick={() => handleNavigate("/youtube-short-downloader")}
                    className="flex w-full px-4 py-2 text-sm text-blue-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    YouTube Shorts Downloader
                  </button>

                  <button
                    onClick={() => handleNavigate("/youtube-thumbnail-downloader")}
                    className="flex w-full px-4 py-2 text-sm text-blue-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    YouTube Thumbnail Downloader
                  </button>

                  <button
                    onClick={() => handleNavigate("/instagram-reels-downloader")}
                    className="flex w-full px-4 py-2 text-sm text-blue-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Instagram Reels Downloader
                  </button>
                </div>
              </div>
            )}
          </li>
        </ul>
      </div>

      <div className="px-8 mt-auto mb-[130%]">
        <Button
          name={"Get Started"}
          buttonColor="bg-black"
          onClick={() => {
            if (isProjectPage) {
              router.push("/login");
            } else {
              router.push("/upload-video");
            }
          }}
        />
      </div>
    </div>
  );
}
