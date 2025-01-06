import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  deleteDoc,
} from "firebase/firestore";
import { getAuth, signOut } from "firebase/auth";
import { useTheme } from "next-themes";
import { app } from "../utils/firebaseConfig";
import useUserData from "@/hooks/useUserData";
import { IoIosArrowDown } from "react-icons/io";
import { Unstable_Popup as BasePopup } from "@mui/base/Unstable_Popup";
import arrow from "../assets/icon/logoutArrow.png";
const db = getFirestore(app);
const auth = getAuth(app);
const AppNavBar = () => {
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState(null);
  const user = auth.currentUser;
  const { userData, loading, error } = useUserData(user?.uid);

  const handleClickLogoutBtn = useCallback((event) => {
    setOpen((prev) => !prev);
    setAnchor(event.currentTarget);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setOpen(false); // Close the dropdown menu
    setAnchor(null); // Reset the anchor element
  }, []);

  const handleLogout = useCallback(() => {
    signOut(auth);
  }, []);
  return (
    <div className="hidden md:block w-full">
      <div className="flex flex-row justify-between w-full py-4 px-11 bg-white item-center">
        <h1 className="text-[20px] font-[#000000] text-center item-center p-1">
          Hello {userData ? userData.name : "User"}👋🏼,
        </h1>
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
          <BasePopup
            id={open ? "simple-popup" : undefined}
            open={open}
            anchor={anchor}
            placement="bottom-start"
          >
            <div className="items-center shadow-lg rounded-[12px] bg-white dark:bg-[#29292B] p-5 w-60">
              {/* <div className="border-b border-b-[#F4F4F4] py-1">
                {userData?.usertype === "premium" && (
                  <div className="bg-[#F4F4F4] p-2 mt-1 rounded-full w-full">
                    <span className="text-[#9898A8]">valid till</span>{" "}
                    <span className="text-[#007BFF]">
                      {userData ? userData.validity : 10}
                    </span>
                  </div>
                )}
              </div> */}
              <Link
                href="/"
                className="flex justify-center item-center   gap-3  border border-stone-300 rounded-full p-3 text-stone-700 dark:text-stone-400"
                onClick={handleLogout}
              >
                <p>Logout</p>
                <Image src={arrow} alt="logout" className="w-4 h-4 mt-[5px]" />
              </Link>
            </div>
          </BasePopup>
        </div>
      </div>
    </div>
  );
};

export default AppNavBar;
