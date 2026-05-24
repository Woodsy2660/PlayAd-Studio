import { useState, useEffect, useRef } from "react";
import { useChat } from "../../hooks/useChat";
import { useProject } from "../../context/ProjectContext";

const gameTypeLabels = {
  catch: "catch",
  quiz: "quiz",
  spin: "spin-to-win",
  match: "match",
  runner: "runner",
};

export default function AgentPanel() {
  const { state } = useProject();
  const { messages, isLoading, error, sendMessage, addGreeting, clearChat } =
    useChat(state);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);
  const hasApiKey = !!import.meta.env.VITE_ANTHROPIC_API_KEY;

  useEffect(() => {
    const greeting = `Hi ${state.businessName || "there"}! I've set up a ${
      gameTypeLabels[state.gameType] || state.gameType
    } template using your brand colors. Want me to suggest some reward copy, or would you like to tweak the design?`;
    addGreeting(greeting);
  }, [state.businessName, state.gameType, addGreeting]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    sendMessage(input);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClear = () => {
    clearChat();
    const greeting = `Hi ${state.businessName || "there"}! I've set up a ${
      gameTypeLabels[state.gameType] || state.gameType
    } template using your brand colors. Want me to suggest some reward copy, or would you like to tweak the design?`;
    setTimeout(() => addGreeting(greeting), 0);
  };

  return (
    <aside className="w-[320px] bg-white flex flex-col h-full border-l border-outline-variant/20 shadow-[-4px_0_24px_rgba(0,0,0,0.02)]">
      {/* Header */}
      <div className="p-4 flex items-center gap-3 border-b border-outline-variant/10">
        <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
          <span className="material-symbols-outlined text-secondary text-xl">smart_toy</span>
        </div>
        <div>
          <h3 className="text-sm font-black text-primary leading-tight">PlayAd Studio Agent</h3>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">AI Assistant Active</span>
          </div>
        </div>
      </div>

      {/* API Key Warning */}
      {!hasApiKey && (
        <div className="px-4 py-2 bg-accent/10 border-b border-accent/20 flex items-center gap-2">
          <span className="material-symbols-outlined text-accent text-sm">warning</span>
          <span className="text-xs text-accent">Add VITE_ANTHROPIC_API_KEY to .env</span>
        </div>
      )}

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex flex-col ${
              message.role === "assistant" ? "items-start" : "items-end ml-auto"
            } max-w-[90%]`}
          >
            <div
              className={`p-3 rounded-2xl ${
                message.role === "assistant"
                  ? "bg-surface-container-low rounded-tl-none"
                  : "bg-accent rounded-tr-none shadow-sm"
              }`}
            >
              <p
                className={`text-sm leading-relaxed ${
                  message.role === "assistant" ? "text-on-surface-variant" : "text-primary font-medium"
                }`}
              >
                {message.content}
              </p>
            </div>
            <span className="text-[10px] font-mono mt-1 mx-1 text-outline">
              {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </span>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 opacity-50">
            <div className="w-8 h-4 bg-surface-container flex items-center justify-center gap-1 rounded-full">
              <div className="w-1 h-1 bg-outline rounded-full animate-bounce"></div>
              <div className="w-1 h-1 bg-outline rounded-full animate-bounce [animation-delay:75ms]"></div>
              <div className="w-1 h-1 bg-outline rounded-full animate-bounce [animation-delay:150ms]"></div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Bar */}
      <div className="p-4 bg-white">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask the agent..."
            disabled={isLoading || !hasApiKey}
            rows="2"
            className="w-full bg-surface-container-low border-none rounded-2xl text-sm p-4 pr-12 focus:ring-2 ring-secondary/50 resize-none"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !hasApiKey || !input.trim()}
            className="absolute bottom-3 right-3 w-8 h-8 bg-secondary text-white rounded-xl flex items-center justify-center shadow-lg active:scale-90 transition-transform disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-lg">send</span>
          </button>
        </div>
        <div className="flex gap-2 mt-2 overflow-x-auto pb-1">
          <button className="whitespace-nowrap px-3 py-1 bg-surface-container-high rounded-full text-[10px] font-bold text-primary hover:bg-secondary-container transition-colors">
            Suggest Colors
          </button>
          <button className="whitespace-nowrap px-3 py-1 bg-surface-container-high rounded-full text-[10px] font-bold text-primary hover:bg-secondary-container transition-colors">
            Generate Copy
          </button>
        </div>
      </div>
    </aside>
  );
}
