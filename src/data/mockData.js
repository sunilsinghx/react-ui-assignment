// Static data used instead of a backend. u1 = New Account, u2 = Active Account.
import sessions from './sessions.json';

export const PROFILES = {
  u1: {
    id: 'u1', email: 'shane@example.com', firstName: 'Shane', lastName: 'Holland',
    login_method: 'google', status: 'active',
  },
  u2: {
    id: 'u2', email: 'lilly@example.com', firstName: 'Lilly', lastName: 'Rozanov',
    login_method: 'email', status: 'active',
  },
};

export const DASHBOARDS = {
  u1: {
    subscription: null,
    usage: { kb_files: { used: 0, limit: 1000 }, vocab_terms: 0, notes: 0 },
  },
  u2: {
    subscription: { plan: 'professional', billing_cycle: 'monthly', status: 'active' },
    usage: { kb_files: { used: 493, limit: 1000 }, vocab_terms: 99, notes: 18 },
  },
};

export const SESSIONS = {
  u1: [],
  u2: sessions.callSessions,
};

// Made-up sample conversations, shown for calls that have save_transcript = true.
const SAMPLE_LINES = {
  'Follow-up': [
    ['user', 'Thanks for making time. I wanted to follow up on the open items from last week.'],
    ['client', 'Sure. The main one for us is the rollout timeline.'],
    ['user', 'We can start with a pilot team and expand after two weeks.'],
    ['client', 'That works. Please send the plan over.'],
  ],
  Onboarding: [
    ['user', 'Welcome aboard. Today we will set up your workspace.'],
    ['client', 'Great. How do we add our documents?'],
    ['user', 'Upload them to the knowledge base and they become context for your calls.'],
    ['client', 'Perfect, we will do that this week.'],
  ],
  'Quarterly review': [
    ['user', 'Let us look at how the last quarter went.'],
    ['client', 'Usage went up, but a few people still need training.'],
    ['user', 'I can schedule a session for them.'],
    ['client', 'Yes, early next month would be good.'],
  ],
  'Product demo': [
    ['user', 'I will walk you through the live assistant first.'],
    ['client', 'Does it work with both Meet and Zoom?'],
    ['user', 'Yes, it works with both.'],
    ['client', 'Good. Can we get a trial for the sales team?'],
  ],
  'Discovery call': [
    ['user', 'Could you tell me how your team handles meeting notes today?'],
    ['client', 'Mostly by hand, and things get missed.'],
    ['user', 'What would a good outcome look like for you?'],
    ['client', 'Clear action items right after each call.'],
  ],
  'Contract negotiation': [
    ['user', 'Shall we go through the proposed terms?'],
    ['client', 'We would prefer annual billing with a discount.'],
    ['user', 'I will check what we can offer and confirm in writing.'],
    ['client', 'Sounds fair.'],
  ],
  'Support call': [
    ['user', 'What problem are you seeing?'],
    ['client', 'One of our uploads is not showing up.'],
    ['user', 'Let us try uploading it again while we are on the call.'],
    ['client', 'It is there now. Thank you.'],
  ],
};

export function getSampleTranscript(session) {
  if (!session.save_transcript) return [];
  return (SAMPLE_LINES[session.description] ?? []).map(([who, text]) => ({
    speaker: session.participants.find((p) => p.isUser === (who === 'user'))?.name ?? 'Speaker',
    isUser: who === 'user',
    text,
  }));
}
