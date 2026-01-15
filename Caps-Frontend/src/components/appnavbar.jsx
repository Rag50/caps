import React, { useCallback, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAuth, signOut } from "firebase/auth";
import { signOut as nextAuthSignOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import useUserData from "@/hooks/useUserData";
import { IoIosArrowDown } from "react-icons/io";
import { Unstable_Popup as BasePopup } from "@mui/base/Unstable_Popup";
import arrow from "../assets/icon/logoutArrow.png";
// ThemeToggle disabled due to inconsistent styling in dark mode
// TODO: Fix dark mode styling and re-enable
import ThemeToggle from "./ui/ThemeToggle";

const auth = getAuth();
const hideNavbarRoutes = [
  "/onboarding",
  "/onboarding/projects",
  "/onboarding/pricing",
];

const AppNavBar = () => {
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState(null);
  const pathname = usePathname();
  const user = auth.currentUser;
  const { userData } = useUserData(user?.uid);

  const shouldHideNavbar = useMemo(
    () => hideNavbarRoutes.includes(pathname),
    [pathname]
  );

  const handleClickLogoutBtn = useCallback((event) => {
    setOpen((prev) => !prev);
    setAnchor(event.currentTarget);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setOpen(false);
    setAnchor(null);
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      // Sign out from both Firebase and NextAuth simultaneously
      await Promise.all([
        signOut(auth),
        nextAuthSignOut({ redirect: false })
      ]);
      
      // Clear any session storage
      sessionStorage.removeItem("redirected");
      
      // Force redirect to home page
      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
      // Fallback: still redirect even if there's an error
      window.location.href = "/";
    }
  }, []);

  return (
    <div className="hidden dark:border-b-2 dark:border-b-[#262729]  w-full md:block dark:bg-black">
      <div className="flex items-center justify-between w-full py-4 bg-white px-11 dark:bg-black">
        <h1 className="text-[20px] font-bold text-center p-1 dark:text-white">
          {shouldHideNavbar
            ? "👋 Welcome to CapsAI"
            : `Hello ${userData?.name || "User"} 👋🏼`}
        </h1>
        <div className="flex items-center gap-4">
        {/* <ThemeToggle/> */}
        {shouldHideNavbar ? (
          <Link
            href="/login"
            className="flex items-center border rounded-[24px] px-6 py-3 text-[#7f7f7f]"
          >
            Login/Signup
          </Link>
        ) : (
          <div
            onMouseEnter={handleClickLogoutBtn}
            onMouseLeave={handleMouseLeave}
          >
            <div className="flex items-center border rounded-[24px] p-[6px] ">
              {userData ? (
                <div className="px-1">
                  <Image
                    width={25}
                    height={25}
                    src={userData.image}
                    alt="User"
                    className="object-cover rounded-full"
                  />
                </div>
              ) : (
                <div className="px-2 py-1 font-semibold text-white rounded-full">
                  <h1>C</h1>
                </div>
              )}
              <IoIosArrowDown
                className={`text-stone-600 transform transition-transform duration-300 ${
                  open ? "rotate-180" : ""}`}
                onClick={handleClickLogoutBtn}
              />
            </div>
            {open && (
              <BasePopup
                id="simple-popup"
                open={open}
                anchor={anchor}
                placement="bottom-start"
              >
                <div className="shadow-lg rounded-[12px] bg-white dark:bg-[#29292B] p-5 w-60">
                  <Link
                    href="/"
                    className="flex items-center justify-center gap-3 p-3 border rounded-full border-stone-300 text-stone-700 dark:text-stone-400"
                    onClick={handleLogout}
                  >
                    <p>Logout</p>
                    <Image
                      src={arrow}
                      alt="logout"
                      className="w-4 h-4 mt-[5px]"
                    />
                  </Link>
                </div>
              </BasePopup>
            )}
          </div>
        )}
        </div>
      </div>
     </div>
  );
};

export default AppNavBar;
