import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Cpu, User, Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import { ChatMessage } from "../types";

interface DigitalTwinProps {
  isActive: boolean;
}

const CONCIERGE_SUGGESTIONS = [
  "How does Manar optimize AI / RAG pipelines?",
  "What is her DevOps stack and GKE setup?",
  "Why is her design philosophy 'Minimal Luxury'?",
  "How does Manar fit into an elite company like Google or NVIDIA?",
];

export default function DigitalTwin({ isActive }: DigitalTwinProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hello! I am Manar Elabsi's Digital Twin, powered by Gemini 3.5. Ask me anything about her systems design, front-end visual performance, DevOps architectures, or even how she might solve a core technical bottleneck on your team.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isActive && containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      // Temporary luxury glow outline highlight
      containerRef.current.classList.add("ring-2", "ring-gold", "ring-offset-4");
      const timer = setTimeout(() => {
        containerRef.current?.classList.remove("ring-2", "ring-gold", "ring-offset-4");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;
    
    setError(null);
    const userMsg: ChatMessage = {
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      // Map message history to fit backend expectations
      const historyPayload = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const res = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: historyPayload
        }),
      });

      if (!res.ok) {
        throw new Error("Unable to contact the core node. Please check server status.");
      }

      const data = await res.json();
      const assistantMsg: ChatMessage = {
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setError("Digital Twin node experiencing telemetry issues. Verify API key in secrets.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        role: "assistant",
        content: "Core cleared. Ask me anything about Manar's engineering capabilities!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setError(null);
  };

  return (
    <section id="digital-twin" className="py-20 px-6 max-w-[1200px] mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-xs font-mono text-mocha tracking-[0.25em] uppercase mb-3 font-semibold">AI Consultation Node</h2>
        <h3 className="text-4xl md:text-5xl font-serif font-light tracking-tight text-dark-brown">
          Manar's <span className="italic font-normal text-caramel">Digital Twin</span>.
        </h3>
        <p className="text-sm text-secondary-text font-light mt-4 leading-relaxed max-w-lg mx-auto">
          Query a fully reactive agent trained on her entire professional roadmap, systems methodologies, and high-frequency technical stack.
        </p>
      </div>

      <div
        ref={containerRef}
        className="w-full bg-white/45 backdrop-blur-md border border-warm-border rounded-[40px] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-w-[1100px] mx-auto min-h-[580px] transition-all duration-700"
      >
        {/* Left Side: Dynamic Suggestion Hub */}
        <div className="lg:col-span-4 bg-soft-beige/20 border-b lg:border-b-0 lg:border-r border-warm-border/50 p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <Cpu className="w-5 h-5 text-mocha" />
              <h4 className="text-[11px] font-mono font-bold text-dark-brown uppercase tracking-widest">Telemetry Core</h4>
            </div>
            
            <p className="text-xs text-secondary-text font-light leading-relaxed mb-6">
              Select an option below to analyze specific technical competencies or enter your customized prompt. If you specify your target enterprise (e.g. Google, NVIDIA, or Amazon), the digital twin will adaptively construct a deployment proposal.
            </p>

            <div className="space-y-3">
              {CONCIERGE_SUGGESTIONS.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(s)}
                  disabled={isLoading}
                  className="w-full text-left p-3.5 rounded-[20px] bg-white/60 border border-warm-border/40 text-xs text-dark-brown hover:border-caramel hover:text-caramel transition-all shadow-2xs hover:shadow-xs font-light block group"
                >
                  <span className="text-gold group-hover:text-caramel transition-colors mr-1">✦</span> {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-warm-border flex items-center justify-between">
            <span className="text-[10px] font-mono text-secondary-text/80 uppercase">Model: Gemini 3.5 Flash</span>
            <button
              onClick={handleReset}
              className="text-xs text-secondary-text hover:text-caramel font-mono flex items-center gap-1.5 bg-white/60 border border-warm-border/45 px-3 py-1.5 rounded-full hover:shadow-2xs transition-all"
            >
              <RefreshCw className="w-3 h-3" /> Clear Console
            </button>
          </div>
        </div>

        {/* Right Side: Chat Sandbox */}
        <div className="lg:col-span-8 flex flex-col justify-between h-[580px]">
          {/* Header */}
          <div className="bg-white/60 border-b border-warm-border/40 px-8 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-white border border-warm-border flex items-center justify-center text-mocha">
                  <Cpu className="w-4.5 h-4.5" />
                </div>
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white animate-pulse" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-dark-brown tracking-wider">manar_twin_v1.0.active</h4>
                <p className="text-[10px] text-secondary-text font-light">Synthesizing intelligence & experience</p>
              </div>
            </div>
            <Sparkles className="w-4 h-4 text-gold" />
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-8 space-y-5 bg-ivory/10 scrollbar-thin">
            <AnimatePresence initial={false}>
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} items-start gap-3`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-7 h-7 rounded-full bg-white border border-warm-border flex items-center justify-center text-mocha text-[10px] shrink-0">
                      <Cpu className="w-3.5 h-3.5" />
                    </div>
                  )}
                  
                  <div
                    className={`max-w-[85%] rounded-[24px] px-5 py-4.5 text-sm leading-relaxed shadow-3xs ${
                      msg.role === "user"
                        ? "bg-dark-brown text-white rounded-tr-none"
                        : "bg-white/80 border border-warm-border/60 text-dark-brown rounded-tl-none font-light"
                    }`}
                  >
                    <div className="whitespace-pre-line prose prose-sm prose-neutral">
                      {msg.content}
                    </div>
                    <span
                      className={`block text-[9px] mt-2 text-right font-mono ${
                        msg.role === "user" ? "text-white/70" : "text-secondary-text/60"
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>

                  {msg.role === "user" && (
                    <div className="w-7 h-7 rounded-full bg-white border border-warm-border flex items-center justify-center text-caramel text-[10px] shrink-0">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </motion.div>
              ))}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start items-center gap-3"
                >
                  <div className="w-7 h-7 rounded-full bg-white border border-warm-border flex items-center justify-center text-mocha text-[10px] shrink-0">
                    <Cpu className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-white/80 border border-warm-border/60 rounded-[24px] rounded-tl-none px-5 py-4 flex items-center gap-1.5 shadow-3xs">
                    <div className="w-1.5 h-1.5 rounded-full bg-caramel animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-1.5 h-1.5 rounded-full bg-caramel animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-1.5 h-1.5 rounded-full bg-caramel animate-bounce" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {error && (
              <div className="p-4 bg-red-50/50 border border-red-200/60 rounded-[20px] text-xs text-red-700 flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Form Input */}
          <div className="bg-white/60 border-t border-warm-border/40 p-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex items-center gap-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about AI tuning, DevOps clusters, frontend animations..."
                disabled={isLoading}
                className="flex-1 bg-white/70 border border-warm-border/65 rounded-full px-5 py-3.5 text-sm focus:outline-hidden focus:border-caramel/80 font-light disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-3.5 rounded-full bg-dark-brown text-white hover:bg-mocha disabled:bg-warm-border disabled:cursor-not-allowed transition-all shadow-md shrink-0"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
