import { useCallback, useEffect, useRef, useState } from 'react';

// Mimics LLM token streaming with a word-by-word reveal: a short "thinking"
// pause, randomised inter-word pacing, and a longer beat after punctuation.
// No network — just scheduled setTimeouts. Honours prefers-reduced-motion by
// rendering the full response instantly.

const FIRST_DELAY = 240; // "thinking" pause before the first word
const WORD_DELAY_MIN = 30;
const WORD_DELAY_MAX = 80;
const PUNCT_BONUS = 120;
const PUNCT = ['.', ',', '—', '?', ':', ';', '!'];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function useStreamedResponse() {
  const [text, setText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const cancel = useCallback(() => {
    clearTimers();
    setIsStreaming(false);
  }, [clearTimers]);

  const stream = useCallback(
    (fullText, onComplete) => {
      clearTimers();
      setText('');

      // Reduced motion (or empty input): skip the animation entirely.
      if (prefersReducedMotion() || !fullText) {
        setText(fullText || '');
        setIsStreaming(false);
        onComplete?.();
        return;
      }

      setIsStreaming(true);
      const words = fullText.split(' ');
      let elapsed = FIRST_DELAY;

      words.forEach((word, i) => {
        const t = setTimeout(() => {
          setText((prev) => (prev ? prev + ' ' : '') + word);
          if (i === words.length - 1) {
            setIsStreaming(false);
            onComplete?.();
          }
        }, elapsed);
        timersRef.current.push(t);

        const base = WORD_DELAY_MIN + Math.random() * (WORD_DELAY_MAX - WORD_DELAY_MIN);
        const punctBonus = PUNCT.some((p) => word.endsWith(p)) ? PUNCT_BONUS : 0;
        elapsed += base + punctBonus;
      });
    },
    [clearTimers],
  );

  // Clean up any in-flight timers if the component unmounts mid-stream.
  useEffect(() => clearTimers, [clearTimers]);

  return { text, isStreaming, stream, cancel };
}
