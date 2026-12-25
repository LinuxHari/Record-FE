import ChatInput from "./ChatInput";
import { SidebarTrigger } from "@/components/ui/sidebar";

const NewChat = () => {
  return (
    <main className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-wash">
      <SidebarTrigger
        aria-label="Toggle chat sidebar"
        className="fixed left-4 top-4 z-30 size-10 rounded-lg md:hidden"
      />
      <div className="flex min-h-full w-full flex-1 flex-col items-center justify-center px-4 pb-12 pt-20 text-center sm:px-8 sm:pt-12">
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          What would you like to <span className="text-gradient">know?</span>
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
          Start a conversation or ask a question about the information in your
          workspace.
        </p>
        <ChatInput />
      </div>
    </main>
  );
};

export default NewChat;
