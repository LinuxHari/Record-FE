'use client';

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import ChatHistoryTab from "./ChatHistoryTab";

const HISTORY = [
  { id: "1", title: "Greeting" },
  { id: "2", title: "Goodbye" },
//   { id: "3", title: "Thank you" },
//   { id: "4", title: "How are you?" },
//   { id: "6", title: "What's your name?" },
//   { id: "7", title: "Greeting" },
//   { id: "8", title: "Goodbye" },
//   { id: "9", title: "Thank you" },
//   { id: "10", title: "How are you?" },
//   { id: "11", title: "What's your name? Tell me full name as well." },
//   { id: "12", title: "Greeting" },
//   { id: "13", title: "Goodbye" },
//   { id: "14", title: "Thank you" },
//   { id: "15", title: "How are you?" },
//   { id: "16", title: "What's your name?" },
//   { id: "17", title: "Greeting" },
//   { id: "18", title: "Goodbye" },
//   { id: "19", title: "Thank you" },
//   { id: "20", title: "How are you?" },
//   { id: "21", title: "What's your name?" },

];

const ChatHistory = () => {
    const [isOpen, setIsOpen] = useState(true);
  return (
    <section className="space-y-2">
      <button
        type="button"
        className="text-white flex gap-x-3 items-center font-semibold px-4 text-sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        Chats <ChevronDown className= {cn("w-4 h-4", `${!isOpen ? 'rotate-270' : ''}`)} />
      </button>
      <div className={cn("mb-5", `${!isOpen ? 'hidden' : ''}`)}>
      {
        HISTORY.map((chat) => (
          <ChatHistoryTab key={chat.id} id={chat.id} title={chat.title} />
        ))
      }</div>
    </section>
  );
};

export default ChatHistory;
