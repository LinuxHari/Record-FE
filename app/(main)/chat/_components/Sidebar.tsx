"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Files, Plus } from "lucide-react";

import { useSidebar } from "@/components/ui/sidebar";
import {
  Sidebar as SidebarRoot,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { logout } from "@/app/(auth)/api";

import { Logo } from "@/components/ui/logo";
import ChatHistory from "./ChatHistory";
import LogoutConfirmationDialog from "./LogoutConfirmationDialog";
import SidebarUserSection from "./SidebarUserSection";

const Sidebar = () => {
  const { isMobile, setOpenMobile } = useSidebar();
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    const { success } = await logout();
    setIsLoggingOut(false);

    if (success) {
      setLogoutDialogOpen(false);
      if (isMobile) setOpenMobile(false);
      router.replace("/login");
    }
  };

  return (
    <SidebarRoot collapsible="offcanvas">
      <SidebarHeader className="min-h-20 flex-row items-center justify-between border-b border-sidebar-border px-4 py-0">
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Main navigation" className="flex flex-col">
          <SidebarGroup className="p-0">
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={
                      <Link
                        href="/assets"
                        onClick={() => isMobile && setOpenMobile(false)}
                      />
                    }
                    isActive={pathname.startsWith("/assets")}
                    className="h-auto gap-3 px-4 py-4 font-semibold"
                  >
                    <Files />
                    <span>Assets</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={
                      <Link
                        href="/chat/new"
                        onClick={() => isMobile && setOpenMobile(false)}
                      />
                    }
                    isActive={pathname === "/chat/new"}
                    className="h-auto gap-3 px-4 py-4 font-semibold"
                  >
                    <Plus />
                    <span>New chat</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <ChatHistory />
        </nav>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-3">
        <SidebarUserSection isLoggingOut={isLoggingOut} closeLogoutDialog={() => setLogoutDialogOpen(true)} />
      </SidebarFooter>
      <LogoutConfirmationDialog
        open={logoutDialogOpen}
        isLoggingOut={isLoggingOut}
        onOpenChange={() => setLogoutDialogOpen(false)}
        onConfirm={handleLogout}
      />
    </SidebarRoot>
  );
};

export default Sidebar;
