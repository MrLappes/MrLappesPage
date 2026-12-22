import calm from '../assets/tracker/tilli-calm.svg'
import search from '../assets/tracker/tilli-search.svg'
import think from '../assets/tracker/tilli-think.svg'
import wave from '../assets/tracker/tilli-wave.svg'

// The backend accepts exactly these keys (AVATARS in social.py). An unknown key shows the default.
const PRESETS = { 'tilli-1': calm, 'tilli-2': search, 'tilli-3': think, 'tilli-4': wave }

export function avatarSrc(key) {
  return Object.hasOwn(PRESETS, key) ? PRESETS[key] : calm
}
