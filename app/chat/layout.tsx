import type { CSSProperties } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import Sidebar from "./_components/Sidebar";

export default function ChatLayout({ children }: LayoutProps<"/chat">) {
  return (
    <SidebarProvider
      defaultOpen
      className="h-dvh min-h-0 overflow-hidden"
      style={{ "--sidebar-width": "18rem" } as CSSProperties}
    >
      <Sidebar />
      {children}
    </SidebarProvider>
  );
}
