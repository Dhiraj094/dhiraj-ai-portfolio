"use client";

import ReactMarkdown from "react-markdown";
import { Bot, User } from "lucide-react";
import type { ChatMessage } from "@/lib/api";
import { cn } from "@/lib/utils";

type Props = { message: ChatMessage; streaming?: boolean };

/**
 * Renders a single chat bubble. Markdown-aware so model output looks great.
 */
export function ChatMessageView({ message, streaming }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex gap-3", isUser && "flex-row-reverse")}>
      <div
        className={cn(
          "grid h-8 w-8 shrink-0 place-items-center rounded-lg",
          isUser
            ? "bg-white/10 text-white"
            : "bg-gradient-to-br from-accent-cyan to-accent-violet text-black",
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser
            ? "bg-white/10 text-white"
            : "border border-white/10 bg-white/[0.03] text-white/90",
        )}
      >
        {message.content ? (
          <div
            className={cn(
              "[&_a]:text-accent-cyan [&_a]:underline-offset-2 [&_code]:rounded [&_code]:bg-black/40 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[12px] [&_p]:my-1 [&_pre]:my-2 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-black/50 [&_pre]:p-3 [&_ul]:my-1 [&_ul]:list-disc [&_ul]:pl-5",
              streaming && "terminal-cursor",
            )}
          >
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        ) : (
          <span className="inline-flex items-center gap-1 text-white/50">
            <Dot /> <Dot delay={120} /> <Dot delay={240} />
          </span>
        )}
      </div>
    </div>
  );
}

function Dot({ delay = 0 }: { delay?: number }) {
  return (
    <span
      className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-current"
      style={{ animationDelay: `${delay}ms` }}
    />
  );
}
