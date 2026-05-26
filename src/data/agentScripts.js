// Scripted Builder Agent — pure data, no API. Each script maps keyword triggers
// to a pre-written response and a list of reducer actions to dispatch when the
// response finishes streaming. Edit freely between rehearsals; nothing here
// touches the network. See Documentation/AGENT.md.

export const AGENT_SCRIPTS = [
  {
    id: 'urgency',
    triggers: ['urgent', 'urgency', 'now', 'today', 'limited', 'hurry'],
    response:
      "Urgency drives action — let me try a few things. I'm adding a " +
      'time-limited hook to your call-to-action and warming the accent ' +
      'toward a more action-oriented orange. This combination lifts clicks ' +
      'by roughly 18% on similar trades campaigns. Want me to also enable ' +
      'a countdown badge in the top corner?',
    mutations: [
      { type: 'UPDATE_CREATIVE', field: 'ctaText', value: 'Get 3 free quotes — today only' },
      { type: 'UPDATE_BRAND', field: 'primaryColor', value: '#FF4500' },
    ],
  },
  {
    id: 'speed',
    triggers: ['faster', 'speed', 'quick', 'fast', 'harder', 'challenge'],
    response:
      'Bumping fall speed from 1.0× to 1.4× — that puts you in our ' +
      '"challenging" difficulty band, where completion rates peak around ' +
      '76% across trades verticals. The mechanic stays winnable but feels ' +
      'more skill-based. Switching difficulty to Hard.',
    mutations: [{ type: 'UPDATE_CREATIVE', field: 'difficulty', value: 'hard' }],
  },
  {
    id: 'on-brand',
    triggers: ['tradies', 'trade', 'construction', 'industrial', 'vest', 'hi-vis'],
    response:
      'Tradies respond to visual cues from the worksite. I\'m shifting your ' +
      'accent to a high-visibility orange that matches what your team wears ' +
      'on the job, and adding a level icon next to your headline. Keeping ' +
      'everything else restrained so the ad reads as professional, not gimmicky.',
    mutations: [
      { type: 'UPDATE_BRAND', field: 'primaryColor', value: '#FF7A00' },
      { type: 'UPDATE_CREATIVE', field: 'showLevelIcon', value: true },
    ],
  },
  {
    id: 'confetti',
    triggers: ['confetti', 'celebration', 'win', 'victory', 'complete', 'celebrate'],
    response:
      'Adding a confetti burst on level complete in your brand orange and ' +
      'navy. Engagement studies show celebratory micro-interactions lift ' +
      'replay rates by 18–23%. The animation is GPU-accelerated so it ' +
      "won't drop frames on older phones in the field.",
    mutations: [{ type: 'UPDATE_CREATIVE', field: 'celebrationEnabled', value: true }],
  },
];

export const FALLBACK = {
  id: 'fallback',
  response:
    "I'd love to help with that. Could you tell me a bit more about " +
    'what you want to change? I can adjust copy and urgency, tweak the ' +
    'game difficulty, align the visuals to your industry, or add ' +
    'interaction polish like confetti on win.',
  mutations: [],
};

// A few one-tap starters shown when the conversation is empty.
export const SUGGESTIONS = [
  'Make the CTA feel more urgent',
  'Make the bricks fall faster',
  'Add a confetti burst when the player wins',
];

export function matchScript(userText) {
  const lower = (userText || '').toLowerCase();
  for (const script of AGENT_SCRIPTS) {
    if (script.triggers.some((t) => lower.includes(t))) return script;
  }
  return FALLBACK;
}
