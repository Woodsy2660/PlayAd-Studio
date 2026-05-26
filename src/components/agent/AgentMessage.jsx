// One chat bubble. User messages sit right (Cobalt tint); agent messages sit
// left (cream). While an agent message is incomplete it renders the live
// streamed text plus a blinking cursor.
export default function AgentMessage({ message, liveText }) {
  const isUser = message.role === 'user';
  const streaming = !message.complete;
  const body = streaming ? liveText ?? '' : message.text;

  if (isUser) {
    return (
      <div className="flex justify-end">
        <p className="max-w-[80%] rounded-lg rounded-br-sm bg-blue-50 px-3 py-2 text-body-sm text-blue-700">
          {message.text}
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <p className="max-w-[85%] rounded-lg rounded-bl-sm bg-cream-200 px-3 py-2 text-body-sm leading-relaxed text-ink-900">
        {body}
        {streaming && (
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block h-3 w-0.5 translate-y-0.5 bg-blue-500 align-baseline"
            style={{ animation: 'blink 1s steps(2) infinite' }}
          />
        )}
      </p>
    </div>
  );
}
