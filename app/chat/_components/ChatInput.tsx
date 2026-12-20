"use client";
import { ArrowUp } from "lucide-react";
import { useRef } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

type ChatInputFormData = {
  message: string;
};

type ChatInputProps = {
  compact?: boolean;
  placeholder?: string;
};

const isValidMessage = (message: string) => message.trim().length > 0;

const ChatInput = ({
  compact = false,
  placeholder = "How can I help you today?",
}: ChatInputProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const form = useForm<ChatInputFormData>({
    defaultValues: { message: "" },
    mode: "onChange",
  });
  const message = useWatch({ control: form.control, name: "message" });
  const isMessageValid = isValidMessage(message);

  const handleInput = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  return (
    <div
      className={cn(
        "w-full",
        compact ? "sm:mx-auto sm:w-[80%]" : "mt-8 max-w-2xl",
      )}
    >
      <Card className="relative w-full gap-0 rounded-2xl border border-composer-border bg-composer py-0 text-foreground shadow-composer ring-0">
        <form onSubmit={form.handleSubmit(() => undefined)} noValidate>
          <Controller
            name="message"
            control={form.control}
            rules={{
              validate: (message) =>
                isValidMessage(message) || "Message cannot be empty",
            }}
            render={({ field }) => (
              <Textarea
                {...field}
                ref={(element) => {
                  field.ref(element);
                  textareaRef.current = element;
                }}
                rows={compact ? 2 : 1}
                onInput={handleInput}
                aria-label="Message Record"
                aria-required="true"
                className={cn(
                  "block w-full rounded-2xl border-0 bg-transparent text-foreground shadow-none transition focus:ring-0 focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50",
                  compact
                    ? "max-h-40 min-h-20 resize-y overflow-y-auto p-4 pb-12 pr-14 text-sm leading-6 sm:min-h-24 sm:p-5 sm:pb-12 sm:pr-16"
                    : "min-h-32 resize-none overflow-y-auto p-4 pb-14 pr-16 sm:min-h-36 sm:p-5 sm:pb-14 sm:pr-16",
                )}
                placeholder={placeholder}
              />
            )}
          />
          <Button
            type="submit"
            aria-label="Send message"
            title="Send message"
            disabled={!isMessageValid}
            className={cn(
              "absolute bottom-3 right-3 rounded-lg bg-primary text-primary-foreground shadow-soft hover:bg-primary/90",
              compact ? "size-9" : "size-10",
            )}
          >
            <ArrowUp className={cn(compact ? "size-4" : "size-5")} />
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default ChatInput;
