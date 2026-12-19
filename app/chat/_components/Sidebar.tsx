import Link from "next/link";
import { Plus } from "lucide-react";
import ChatHistory from "./ChatHistory";

const Sidebar = () => {
  return (
    <aside className="w-72 h-screen flex flex-col bg-primary">
      <h1 className="text-xl text-white uppercase font-bold p-4">Record</h1>
      <div className="border border-white" />
      <nav className="flex-1 min-h-0 overflow-y-auto scroll-smooth">
        <Link
          href="/chat/new"
          className="text-white hover:bg-black/5 p-4 text-center flex gap-x-3 font-semibold"
        >
          <Plus className="h-5 w-5" /> New Chat
        </Link>
        <ChatHistory />
      </nav>
    </aside>
  );
};

export default Sidebar;
