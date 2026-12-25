import type { CSSProperties, ReactNode } from "react";

import { SidebarProvider } from "@/components/ui/sidebar";
import Sidebar from "@/app/(main)/chat/_components/Sidebar";
import { AssetLibraryProvider } from "./_components/AssetLibraryProvider";

export default function AssetsLayout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  return (
    <SidebarProvider
      defaultOpen
      className="h-dvh min-h-0 overflow-hidden"
      style={{ "--sidebar-width": "18rem" } as CSSProperties}
    >
      <Sidebar />
      <AssetLibraryProvider>
        {children}
        {modal}
      </AssetLibraryProvider>
    </SidebarProvider>
  );
}
