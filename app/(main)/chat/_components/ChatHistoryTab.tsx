import Link from "next/link";
import { Circle } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const ChatHistoryTab = ({ id, title }: { id: string; title: string }) => {
  const { isMobile, setOpenMobile } = useSidebar();
  const pathname = usePathname();
  const isActive = pathname === `/chat/${id}`;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={isActive}
        className="h-auto gap-4 px-4 py-3"
        render={
          <Link
            href={`/chat/${id}`}
            aria-current={isActive ? "page" : undefined}
            onClick={() => isMobile && setOpenMobile(false)}
          />
        }
      >
        <Circle className="size-2" />
        <span>{title}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
};

export default ChatHistoryTab;
