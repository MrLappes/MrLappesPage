import { onMounted, ref, watch } from 'vue'
import { ApiError } from './api.js'

// Loads one thing from the showcase API and names the outcome, so every page shows
// the same distinct states: 404 not found, 410 removed, anything else a retry.
// `invalid()` runs first; when it is true nothing is fetched at all.
export function useLoad(source, loader, invalid = () => false) {
  const data = ref(null)
  const state = ref('loading') // loading | ok | notfound | gone | retry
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
      if (error instanceof ApiError && error.status === 404) state.value = 'notfound'
      else if (error instanceof ApiError && error.status === 410) state.value = 'gone'
      else state.value = 'retry'
    }
  }

  onMounted(load)
  watch(source, load)
  return { data, state, reload: load }
}
