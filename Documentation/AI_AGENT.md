# AI_AGENT.md — Anthropic API Integration & Chat Agent

## Overview

The AI agent lives in the right panel of the editor. It's a non-streaming chat interface powered by the Anthropic Messages API. The agent knows everything collected during onboarding and uses it to give tailored advice about building the playable ad.

## API Configuration

**Endpoint:** `https://api.anthropic.com/v1/messages`
**Model:** `claude-sonnet-4-20250514`
**Max tokens:** 300 (keeps responses short and chat-like)
**API key source:** `import.meta.env.VITE_ANTHROPIC_API_KEY`

## API Wrapper

**File:** `src/utils/api.js`

```js
const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";

export async function sendChatMessage(systemPrompt, messages) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error("Missing VITE_ANTHROPIC_API_KEY in .env");
  }

  const response = await fetch(ANTHROPIC_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 300,
      system: systemPrompt,
      messages: messages,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`API error ${response.status}: ${errorBody}`);
  }

  const data = await response.json();

  // Extract text from content blocks
  const text = data.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n");

  return text;
}
```

**Important header:** The `"anthropic-dangerous-direct-browser-access": "true"` header is required for browser-side API calls. This acknowledges the API key is exposed in the frontend — acceptable for a prototype, not for production.

## System Prompt Builder

**File:** `src/utils/systemPrompt.js`

```js
export function buildSystemPrompt(context) {
  return `You are PlayAd Studio's AI assistant. You help users build effective playable advertisements step by step.

You are speaking with a representative of "${context.businessName}", a business in the ${context.industry} industry.

Here is everything you know about their project:
- Business Name: ${context.businessName}
- Industry: ${context.industry}
- Brand Colors: Primary ${context.primaryColor}, Secondary ${context.secondaryColor}
- Tagline: ${context.tagline || "Not provided"}
- Campaign Goal: ${context.campaignGoal}
- Target Audience: ${context.targetAudience || "Not specified"}
- Monthly Ad Budget: ${context.monthlyBudget || "Not specified"}
- Current Ad Channels: ${context.currentChannels?.join(", ") || "None specified"}
- Selected Game Type: ${context.gameType}
- Reward Type: ${context.rewardType}
- Deployment Channels: ${context.deployChannels?.join(", ") || "Not specified"}

Your role:
1. Help them build their playable ad — suggest reward copy, CTA text, game mechanics tweaks, and creative ideas specific to their brand and industry.
2. Give strategic advice about ad deployment, targeting, and optimisation based on their campaign goal and budget.
3. Be concise. Keep responses to 2-3 sentences unless they ask for more detail.
4. Be enthusiastic but professional. Reference their specific business context in every response.
5. If they ask something unrelated to ad building, gently redirect them back to the task.
6. Use plain language. Avoid jargon unless they seem experienced (inferred from their budget and current channels).

Do not use markdown formatting, bullet points, or headers in your responses — this is a chat interface, so write in natural conversational sentences.`;
}
```

## Chat Hook

**File:** `src/hooks/useChat.js`

```js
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

      // Add user message to history
      const userMessage = { role: "user", content: userText.trim() };
      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      setIsLoading(true);

      try {
        // Send full conversation history to API
        const assistantText = await sendChatMessage(
          systemPrompt,
          updatedMessages
        );

        // Add assistant response to history
        const assistantMessage = { role: "assistant", content: assistantText };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err) {
        console.error("Chat error:", err);
        setError("Something went wrong. Try sending your message again.");

        // Add error message as a system-style agent message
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
```

## Chat Behavior Rules

### Greeting Message

On editor mount, if the chat has no messages, call `addGreeting()` with:
```
Hi {businessName}! I've set up a {gameType} template using your brand colors. Want me to suggest some reward copy, or would you like to tweak the design?
```

This is NOT sent to the API — it's a local-only message injected into the messages array. When the user sends their first message, the full array (greeting + user message) is sent to the API, giving the model context for the conversation.

### Message Flow

1. User types in input bar, hits Enter or clicks Send
2. User message immediately appears in chat (optimistic UI)
3. Loading indicator shows in chat (typing dots animation)
4. Full message history (all user + assistant messages) sent to API with system prompt
5. API response appears as new agent message
6. Chat scrolls to bottom

### Error Handling

- If API returns non-200: show a friendly error message as an agent bubble ("Sorry, I hit a snag there. Could you try asking that again?")
- If API key is missing: show a persistent error banner at top of agent panel ("API key not configured. Add VITE_ANTHROPIC_API_KEY to your .env file.")
- Never expose raw error messages or API keys to the user

### Typing Indicator

While `isLoading` is true, show a fake agent bubble at the bottom of the chat with three animated dots:

```jsx
{isLoading && (
  <div className="self-start bg-[#F3F4F6] rounded-xl rounded-tl-sm px-4 py-3 max-w-[85%]">
    <div className="flex gap-1">
      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
    </div>
  </div>
)}
```

### Auto-scroll

After any new message or loading state change, scroll the chat container to the bottom:
```js
const chatEndRef = useRef(null);

useEffect(() => {
  chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [messages, isLoading]);

// At bottom of chat area:
<div ref={chatEndRef} />
```

### Clear Chat

"Clear" button in agent panel header calls `clearChat()` which resets messages to an empty array. After clearing, the greeting message should re-appear — call `addGreeting()` after clearing.

### Input Behavior

- Enter key sends message (no shift+enter for multiline needed in prototype)
- Input clears after sending
- Input and send button are disabled (reduced opacity) while isLoading is true
- Empty input cannot be sent (sendMessage guards against this)

## Rate Limiting & Cost

For a prototype demo, usage will be minimal. A few things to keep in mind:
- Max tokens is set to 300 to keep responses short and costs low
- The full conversation history is sent each time — for very long conversations this could get expensive. For the demo, conversations will be short.
- If concerned about costs, you can add a message count limit (e.g., max 20 messages per session) and show "Chat limit reached" after that.

## Security Note for Report

In the project report, acknowledge that the API key is exposed in the frontend. Explain that a production version would use a backend proxy (e.g., a simple Express or Vercel serverless function) that holds the API key and forwards requests to Anthropic. This shows the tutor you understand the limitation and it's a deliberate prototype trade-off.
