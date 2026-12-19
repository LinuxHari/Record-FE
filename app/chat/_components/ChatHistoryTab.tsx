import Link from "next/link";
import { Circle } from "lucide-react";

const ChatHistoryTab = ({ id, title }: { id: string; title: string }) => {
  return (
    <Link
      key={id}
      href={`/chat/${id}`}
      className="text-white px-4 py-3 hover:bg-black/5 cursor-pointer text-sm flex items-center gap-x-4"
    >
      <Circle className="w-2 h-2" />
      <span className="overflow-x-clip line-clamp-1">{title}</span>
    </Link>
  );
};

export default ChatHistoryTab;
