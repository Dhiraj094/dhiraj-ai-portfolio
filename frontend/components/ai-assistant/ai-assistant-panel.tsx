"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { streamChat, type ChatMessage } from "@/lib/api";
import { ChatMessageView } from "./chat-message";

const QUICK_PROMPTS = [
  "What kind of AI systems has Dhiraj shipped?",
  "Explain his RAG platform in 3 sentences.",
  "What's his strongest computer-vision work?",
  "How would he approach a multi-agent system?",
];

export function AIAssistantPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi — I'm Dhiraj's AI twin. Ask me about projects, architecture decisions, or how he'd approach a problem you're hiring for.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(msg?: string) {
    const text = (msg ?? input).trim();
    if (!text || busy) return;

    const next: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setBusy(true);

    // Optimistic empty assistant message we'll fill via streaming.
    setMessages((m) => [...m, { role: "assistant", content: "" }]);

    try {
      let acc = "";
      for await (const chunk of streamChat({ messages: next, mode: "default" })) {
        acc += chunk;
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: "assistant", content: acc };
          return copy;
        });
      }
    } catch {
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = {
          role: "assistant",
          content:
            "(The backend isn't reachable right now. Start `uvicorn` in `/backend` and set `NEXT_PUBLIC_API_URL` to enable streaming responses.)",
        };
        return copy;
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="assistant" className="section-pad">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="AI Assistant"
              title="Talk to my digital twin"
              description="Memory-grounded RAG over my resume, projects, blogs, and tech decisions. Streaming responses, always context-aware."
            />
            <div className="mt-8 space-y-2">
              <ModeButton
                active
                icon={<Sparkles className="h-4 w-4" />}
                title="Conversational"
                hint="Ask anything"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <GlassPanel strong className="overflow-hidden">
              <div className="flex h-[560px] flex-col">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/80" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    <span className="text-sm font-medium text-white/80">
                      NeuralDeck · Live
                    </span>
                  </div>
                  <Badge tone="cyan">default</Badge>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-6">
                  <div className="space-y-5">
                    <AnimatePresence initial={false}>
                      {messages.map((m, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChatMessageView message={m} streaming={busy && i === messages.length - 1} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="border-t border-white/10 p-4">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {QUICK_PROMPTS.map((p) => (
                      <button
                        key={p}
                        onClick={() => send(p)}
                        disabled={busy}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70 hover:border-accent-cyan/40 hover:text-white disabled:opacity-50"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      send();
                    }}
                    className="flex items-center gap-2"
                  >
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask about projects, architecture, or approach…"
                      className="h-12 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 focus:border-accent-cyan/50 focus:outline-none focus:ring-2 focus:ring-accent-cyan/20"
                    />
                    <Button type="submit" size="md" disabled={busy || !input.trim()}>
                      <Send className="h-4 w-4" />
                      Send
                    </Button>
                  </form>
                </div>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
}

function ModeButton({
  active,
  icon,
  title,
  hint,
}: {
  active: boolean;
  icon: React.ReactNode;
  title: string;
  hint: string;
}) {
  return (
    <div
      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left ${
        active
          ? "border-accent-cyan/40 bg-accent-cyan/[0.06] shadow-glow"
          : "border-white/10 bg-white/[0.02]"
      }`}
    >
      <span
        className={`grid h-9 w-9 place-items-center rounded-lg ${
          active ? "bg-accent-cyan/15 text-accent-cyan" : "bg-white/5 text-white/70"
        }`}
      >
        {icon}
      </span>
      <span className="flex-1">
        <span className="block text-sm font-medium text-white">{title}</span>
        <span className="block text-xs text-white/50">{hint}</span>
      </span>
    </div>
  );
}
