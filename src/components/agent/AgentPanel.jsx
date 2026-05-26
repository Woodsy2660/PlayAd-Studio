import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, ArrowUp } from 'lucide-react';
import { useDemo } from '../../context/DemoContext';
import { matchScript, SUGGESTIONS } from '../../data/agentScripts';
import { useStreamedResponse } from '../../hooks/useStreamedResponse';
import AgentMessage from './AgentMessage';

// Bottom-drawer chat for Scene 3. Looks like a real assistant; under the hood
// it keyword-matches a script, streams the canned reply, then dispatches the
// script's state mutations into the phone preview. No network. See AGENT.md.
export default function AgentPanel() {
  const { state, dispatch } = useDemo();
  const reduce = useReducedMotion();
  const [input, setInput] = useState('');
  const { text, isStreaming, stream, cancel } = useStreamedResponse();

  const scrollRef = useRef(null);
  const { messages } = state.agent;

  // Keep the latest message in view as it streams.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length, text]);

  const send = (raw) => {
    const value = (raw ?? '').trim();
    if (!value || isStreaming) return;
    cancel();
    const script = matchScript(value);
    const userId = Date.now();
    const agentId = userId + 1;
    dispatch({ type: 'AGENT_SUBMIT', text: value, userId, agentId });
    setInput('');
    stream(script.response, () => {
      dispatch({ type: 'AGENT_STREAM_UPDATE', id: agentId, text: script.response, complete: true });
      script.mutations.forEach((m) => dispatch(m));
    });
  };

  return (
    <motion.section
      aria-label="Builder agent"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.32, ease: [0.2, 0, 0, 1] }}
      className="relative z-10 mx-4 mb-4 flex max-h-[248px] flex-col rounded-lg border border-cream-300 bg-cream-50 shadow-warm-md"
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-cream-300 px-3 py-2.5">
        <span className="grid h-6 w-6 place-items-center rounded-md bg-gradient-to-br from-blue-500 to-teal-500 text-white">
          <Sparkles size={14} strokeWidth={2} />
        </span>
        <span className="text-label font-semibold text-ink-900">Builder Agent</span>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 space-y-2 overflow-y-auto px-3 py-3">
        {messages.length === 0 ? (
          <div className="py-1">
            <p className="mb-2 text-caption text-ink-500">
              Describe a change in plain English — the agent edits the playable for you.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-pill border border-cream-300 bg-cream-50 px-2.5 py-1 text-caption text-ink-700 transition-colors duration-fast ease-out hover:bg-cream-200 focus-visible:outline-none focus-visible:shadow-focus"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m) => (
            <AgentMessage key={m.id} message={m} liveText={!m.complete ? text : null} />
          ))
        )}
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 border-t border-cream-300 p-2.5">
        <input
          aria-label="Ask the builder agent"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') send(input);
          }}
          placeholder="Ask the builder agent…"
          disabled={isStreaming}
          className="h-9 flex-1 rounded-md border border-cream-400 bg-white px-3 text-body-sm text-ink-900 placeholder:text-ink-400 transition-shadow duration-fast ease-out focus:border-blue-500 focus:shadow-focus focus:outline-none disabled:bg-cream-100 disabled:text-ink-400"
        />
        <button
          type="button"
          onClick={() => send(input)}
          disabled={isStreaming || !input.trim()}
          aria-label="Send"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-blue-500 text-white transition-all duration-fast ease-out hover:bg-blue-600 focus-visible:outline-none focus-visible:shadow-focus active:scale-95 disabled:cursor-not-allowed disabled:bg-cream-400"
        >
          <ArrowUp size={16} strokeWidth={2.25} />
        </button>
      </div>
    </motion.section>
  );
}
