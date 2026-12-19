import ChatInput from "./ChatInput";

const NewChat = () => {
  return (
    <div className="flex-1">
      <div className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto">
          <div className="flex flex-col items-center h-full">
            <h1 className="text-4xl font-bold text-black h-[40vh] flex flex-col justify-end">
              Greetings, Hariharan
            </h1>
            <p className="text-gray-400 mt-2 text-sm">
              Select a chat from the sidebar or start a new one.
            </p>
           <ChatInput />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewChat;
