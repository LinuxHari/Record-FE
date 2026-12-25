"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
} from "@/components/ui/sidebar";
import ChatHistoryTab from "./ChatHistoryTab";

const HISTORY = [
  { id: "1", title: "Greeting" },
  { id: "2", title: "Goodbye" },
];

const ChatHistory = () => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <SidebarGroup className="gap-2 p-0 mt-3">
      <SidebarGroupLabel
        render={
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="chat-history-list"
            onClick={() => setIsOpen((open) => !open)}
          />
        }
        className="h-auto w-full cursor-pointer justify-between px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
      >
        Chats
        <ChevronDown
          className={cn("size-4 transition-transform", !isOpen && "-rotate-90")}
        />
      </SidebarGroupLabel>
      <SidebarGroupContent
        id="chat-history-list"
        className={cn(!isOpen && "hidden")}
      >
        <SidebarMenu>
          {HISTORY.map((chat) => (
            <ChatHistoryTab key={chat.id} id={chat.id} title={chat.title} />
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};

export default ChatHistory;
