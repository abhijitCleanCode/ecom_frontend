import React from "react";
import AppSidebar from "./AppSidebar";
import {
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";
import { Navbar } from "@/components";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const AppLayout = () => {
  return (
    <>
      <div className="flex">
        <SidebarProvider>
          <AppSidebar />

          <main className="flex-1 flex flex-col overflow-y-auto">
            <header className="flex mt-16 items-center justify-between">
              <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <SidebarTrigger className="text-dark-200" />
                </TooltipTrigger>
                <TooltipContent side="right">
                  <SidebarOpenState />
                </TooltipContent>
              </Tooltip>
            </header>

            <div className="flex-1 p-4">
              <Outlet />
            </div>
          </main>
        </SidebarProvider>
      </div>
    </>
  );
};

export default AppLayout;

const SidebarOpenState = () => {
  const { open } = useSidebar();
  return <>{open ? "Close menu" : "Open menu"}</>;
};
