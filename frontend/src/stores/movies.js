import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { listMovies } from '../services/movies'

// Catálogo (carrega uma vez e reaproveita).
export const useMoviesStore = defineStore('movies', () => {
  const items = ref([])
  const loading = ref(false)
  const error = ref('')

  const byId = computed(() => new Map(items.value.map((m) => [m.id, m])))

  async function fetch() {
    if (items.value.length || loading.value) return
    loading.value = true
    error.value = ''
    try {
      items.value = await listMovies()
    } catch {
      error.value = 'Não deu para carregar o catálogo agora.'
    } finally {
      loading.value = false
    }
  }

  return { items, loading, error, byId, fetch }
})
