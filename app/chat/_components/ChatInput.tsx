'use client'
import { useRef, useEffect } from "react";

const ChatInput = () => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInput = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  return (
    <div className="mt-6 max-w-xl">
      <textarea
        ref={textareaRef}
        rows={1}
        onInput={handleInput}
        className="bg-primary sm:w-sm md:w-md lg:w-xl border-none rounded-2xl text-white font-semibold placeholder:text-white/50 placeholder:px-1 placeholder:font-medium p-10 focus:outline-none resize-none overflow-hidden"
        placeholder="How can I help you today?"
      />
    </div>
  );
};

export default ChatInput;