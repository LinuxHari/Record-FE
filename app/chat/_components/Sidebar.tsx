"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { CircleUserRound, Files, LogOut, Plus } from "lucide-react";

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
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { logout } from "@/app/auth/api";

import { Logo } from "@/components/ui/logo";
import ChatHistory from "./ChatHistory";
import LogoutConfirmationDialog from "./LogoutConfirmationDialog";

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
      router.replace("/auth/login");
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
        <Card className="gap-0 rounded-xl border-sidebar-border bg-sidebar py-0 text-sidebar-foreground shadow-none ring-0">
          <CardContent className="flex items-center gap-3 p-3">
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sidebar-accent text-sidebar-accent-foreground"
            >
              <CircleUserRound className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">User</span>
              <span className="block truncate text-xs text-muted-foreground">
                Signed in
              </span>
            </span>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              className="button bg-transparent hover:bg-transparent"
              onClick={() => setLogoutDialogOpen(true)}
              disabled={isLoggingOut}
              aria-label="Log out"
              title="Log out"
            >
              <LogOut className="size-4" />
              <span>{isLoggingOut ? "Logging out…" : "Log out"}</span>
            </Button>
          </CardContent>
        </Card>
      </SidebarFooter>
      <LogoutConfirmationDialog
        open={logoutDialogOpen}
        isLoggingOut={isLoggingOut}
        onOpenChange={setLogoutDialogOpen}
        onConfirm={handleLogout}
      />
    </SidebarRoot>
  );
};

export default Sidebar;
