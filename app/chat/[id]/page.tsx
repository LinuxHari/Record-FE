"use client";

import { useParams } from "next/navigation";
import ChatInput from "../_components/ChatInput";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";

type ConversationMessage = {
  role: "user" | "assistant";
  time: string;
  dateTime: string;
  text: string;
};

const MessageRow = ({ message }: { message: ConversationMessage }) => {
  const isUser = message.role === "user";

  return (
    <Message align={isUser ? "end" : "start"}>
      <MessageContent className="min-w-0 gap-1.5">
        <MessageHeader className="gap-2 px-1">
          <span className="font-semibold text-foreground">
            {isUser ? "You" : "Noah"}
          </span>
          <time dateTime={message.dateTime}>{message.time}</time>
        </MessageHeader>
        <Bubble
          align={isUser ? "end" : "start"}
          variant={isUser ? "default" : "outline"}
        >
          <BubbleContent className="whitespace-pre-wrap px-4 py-3 text-sm leading-6 sm:px-5">
            {message.text}
          </BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  );
};

const conversations = {
  "1": {
    title: "Hi there! I can help you find information",
    messages: [
      {
        role: "user",
        time: "10:42 AM",
        dateTime: "2026-12-20T10:42:00",
        text: "Hey! What can you help me with?",
      },
      {
        role: "assistant",
        time: "10:42 AM",
        dateTime: "2026-12-20T10:42:00",
        text: "Hi there! I can help you find information, make sense of your notes, and explore ideas across your knowledge base. What would you like to work on?",
      },
      {
        role: "user",
        time: "10:43 AM",
        dateTime: "2026-12-20T10:43:00",
        text: "How should I get started?",
      },
      {
        role: "assistant",
        time: "10:43 AM",
        dateTime: "2026-12-20T10:43:00",
        text: "Try asking a question about something you’ve saved, or tell me what you’re trying to accomplish. I’ll help you find a useful next step.",
      },
    ],
  },
  "2": {
    title: "Goodbye",
    messages: [
      {
        role: "user",
        time: "2:16 PM",
        dateTime: "2026-12-20T14:16:00",
        text: "That’s everything I needed. Thanks!",
      },
      {
        role: "assistant",
        time: "2:16 PM",
        dateTime: "2026-12-20T14:16:00",
        text: "You’re welcome! I’m glad I could help. Come back any time you want to pick this up or explore something new.",
      },
    ],
  },
} as const;

const ChatPage = () => {
  const { id } = useParams<{ id: string }>();
  const conversation =
    id === "1"
      ? conversations["1"]
      : id === "2"
        ? conversations["2"]
        : {
            title: "A conversation with Record",
            messages: conversations["1"].messages,
          };

  return (
    <main className="flex min-w-0 flex-1 flex-col bg-wash">
      <header className="flex min-h-20 shrink-0 items-center border-b border-border/70 bg-background/80 px-4 backdrop-blur sm:px-6">
        <div className="flex min-w-0 max-w-full items-center">
          <SidebarTrigger
            aria-label="Toggle chat sidebar"
            className="size-9 shrink-0 md:hidden"
          />
          <h1 className="min-w-0 max-w-[calc(100vw-7rem)] truncate text-sm font-semibold text-foreground sm:max-w-lg sm:text-base">
            {conversation.title}
          </h1>
        </div>
      </header>

      <div className="min-h-0 flex-1">
        <MessageScrollerProvider defaultScrollPosition="last-anchor">
          <MessageScroller>
            <MessageScrollerViewport aria-label="Conversation transcript">
              <MessageScrollerContent
                aria-live="polite"
                className="mx-auto w-full max-w-3xl gap-7 px-4 py-6 sm:gap-9 sm:px-6 sm:py-8"
              >
                {conversation.messages.map((message, index) => (
                  <MessageScrollerItem
                    key={`${message.time}-${index}`}
                    messageId={`${message.time}-${index}`}
                    scrollAnchor={message.role === "user"}
                  >
                    <MessageRow message={message} />
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </div>

      <footer className="shrink-0 border-t border-border/70 bg-background/75 px-4 pb-safe pt-4 sm:px-6">
        <div className="mx-auto w-full max-w-3xl">
          <ChatInput compact placeholder="Continue the conversation..." />
        </div>
      </footer>
    </main>
  );
};

export default ChatPage;
