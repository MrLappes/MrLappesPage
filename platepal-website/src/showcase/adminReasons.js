// The fixed reason codes of the backend (admin.py REASON_CODES).
export const REASONS = [
  'prank_or_nonsense', 'not_food', 'spam_or_ads', 'people_in_photo', 'not_own_photo', 'misleading_nutrition',
  'dangerous_advice', 'hate_or_harassment', 'sexual_content', 'illegal_content', 'personal_data', 'duplicate', 'other',
]
export const FACTS_MAX = 1000
export const UNDO_MS = 10000

// What a held post starts a rejection with. `possible_injection` is a pre-screen
// category, not a reason code: it becomes reason "other" with a note, and is never
// sent as a code.
export function prefill(post) {
  if (post?.scan !== 'held') return { reason: '', facts: '' }
  const categories = Array.isArray(post.scan_categories) ? post.scan_categories : []
  if (categories.includes('possible_injection')) return { reason: 'other', facts: 'possible injection' }
  const code = categories.find((c) => REASONS.includes(c))
  return { reason: code || '', facts: '' }
}
