import React, { useCallback, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAuth, signOut } from "firebase/auth";
import { usePathname } from "next/navigation";
import useUserData from "@/hooks/useUserData";
import { IoIosArrowDown } from "react-icons/io";
import { Unstable_Popup as BasePopup } from "@mui/base/Unstable_Popup";
import arrow from "../assets/icon/logoutArrow.png";

const auth = getAuth();
const hideNavbarRoutes = [
  "/onboarding",
  "/onboarding/projects",
  "/onboarding/pricing",
  "/edit-clip"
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

  const handleLogout = useCallback(() => {
    signOut(auth);
  }, []);

  if (shouldHideNavbar) return null;
  return (
    <div className="hidden md:block w-full">
      <div className="flex justify-between w-full py-4 px-11 bg-white items-center">
        <h1 className="text-[20px] font-bold text-center p-1">
          {shouldHideNavbar
            ? "👋 Welcome to CapsAI"
            : `Hello ${userData?.name || "User"} 👋🏼`}
        </h1>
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
            <div className="flex items-center border rounded-[24px] p-[6px]">
              {userData ? (
                <div className="px-1">
                  <Image
                    width={25}
                    height={25}
                    src={userData.image}
                    alt="User"
                    className="rounded-full object-cover"
                  />
                </div>
              ) : (
                <div className="font-semibold py-1 px-2 text-white rounded-full">
                  <h1>C</h1>
                </div>
              )}
              <IoIosArrowDown
                className={`text-stone-600 transform transition-transform duration-300 ${
                  open ? "rotate-180" : ""
                }`}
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
                    className="flex justify-center items-center gap-3 border border-stone-300 rounded-full p-3 text-stone-700 dark:text-stone-400"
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
  );
};

export default AppNavBar;
