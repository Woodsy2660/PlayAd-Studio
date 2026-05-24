import { useState, useCallback } from "react";
import { sendChatMessage } from "../utils/api";
import { buildSystemPrompt } from "../utils/systemPrompt";

export function useChat(projectContext) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const systemPrompt = buildSystemPrompt(projectContext);

  const sendMessage = useCallback(
    async (userText) => {
      if (!userText.trim() || isLoading) return;

      setError(null);

      const userMessage = { role: "user", content: userText.trim() };
      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      setIsLoading(true);

      try {
        const assistantText = await sendChatMessage(
          systemPrompt,
          updatedMessages
        );

        const assistantMessage = { role: "assistant", content: assistantText };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err) {
        console.error("Chat error:", err);
        setError("Something went wrong. Try sending your message again.");

        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "Sorry, I hit a snag there. Could you try asking that again?",
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading, systemPrompt]
  );

  const addGreeting = useCallback(
    (greetingText) => {
      if (messages.length === 0) {
        setMessages([{ role: "assistant", content: greetingText }]);
      }
    },
    [messages.length]
  );

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    addGreeting,
    clearChat,
  };
}
