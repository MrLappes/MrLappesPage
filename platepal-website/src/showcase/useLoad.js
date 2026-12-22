import { onMounted, ref, watch } from 'vue'
import { ApiError, isNotOpenYet } from './api.js'
import { token } from './adminSession.js'
import { showcaseConfig } from '../config/showcase.js'

// Loads one thing from the showcase API and names the outcome, so every page shows
// the same distinct states: 404 not found, 410 removed, anything else a retry.
// While the showcase is in preview, a visitor without an admin session sees "soon"
// for any 404 and for the showcase-off 503; an admin keeps the real states.
// `invalid()` runs first; when it is true nothing is fetched at all.
export function useLoad(source, loader, invalid = () => false) {
  const data = ref(null)
  const state = ref('loading') // loading | ok | notfound | gone | soon | expired | retry
  let run = 0

  async function load() {
    const id = ++run
    data.value = null
    if (invalid()) {
      state.value = 'notfound'
      return
    }
    state.value = 'loading'
    try {
      const result = await loader()
      if (id !== run) return
      data.value = result
      state.value = 'ok'
    } catch (error) {
      if (id !== run) return
      const preview = showcaseConfig.showcasePreview
      const admin = !!token.value
      if (preview && admin && error instanceof ApiError && error.status === 401) {
        token.value = '' // an expired admin token: back to what a visitor sees
        state.value = 'expired'
      } else if (preview && isNotOpenYet(error) && !(admin && error.status === 404)) state.value = 'soon'
      else if (preview && !admin && error instanceof ApiError && error.status === 404) state.value = 'soon'
      else if (error instanceof ApiError && error.status === 404) state.value = 'notfound'
      else if (error instanceof ApiError && error.status === 410) state.value = 'gone'
      else state.value = 'retry'
    }
  }

  onMounted(load)
  watch(source, load)
  return { data, state, reload: load }
}
