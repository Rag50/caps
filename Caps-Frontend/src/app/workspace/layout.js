"use client";
import AppSideBar from "../../components/appsidebar";
import AppNavBar from "../../components/appnavbar";
import { SidebarProvider } from "../../context/SidebarContext";
export default function WorkspaceLayout({ children }) {
  return (
    <SidebarProvider>
      <div className="flex flex-row   md:items-start md:justify-start justify-center md:bg-[#F7F7F7] h-screen">
        <AppSideBar />
        {/* <div className="bg-[#F0F0F0] p-[1px] h-[100vh]" /> */}
        <div className="flex flex-col  w-full h-full md:p-0 p-0">
          <AppNavBar />
          {/* <div className="hidden md:flex bg-[#F0F0F0] p-[1px] w-full" /> */}
          {children}{" "}
        </div>
      </div>
    </SidebarProvider>
  );
}
