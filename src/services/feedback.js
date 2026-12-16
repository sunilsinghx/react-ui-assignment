const FEEDBACK_KEY = 'HINTIQ_feedback';
export const FEEDBACK_EVENT = 'hintiq:feedback';

export function getFeedback() {
  try {
    const list = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function saveFeedback(rating, text) {
  const entry = { id: Date.now(), rating, text: text.trim(), date: new Date().toISOString() };
  try {
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify([...getFeedback(), entry]));
  } catch (e) {
    console.error('Could not save feedback', e);
  }
  window.dispatchEvent(new Event(FEEDBACK_EVENT));
}
