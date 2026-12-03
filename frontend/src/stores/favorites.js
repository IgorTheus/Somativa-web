import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useAuthStore } from './auth'
import * as api from '../services/favorites'

// Favoritos do usuário logado. Guardamos { favoriteId, movieId }:
// o DELETE da API usa o id do favorito, não o do filme.
export const useFavoritesStore = defineStore('favorites', () => {
  const auth = useAuthStore()

  const entries = ref([])
  const loaded = ref(false)
  const error = ref('')
  const ids = computed(() => entries.value.map((e) => e.movieId))
  const count = computed(() => entries.value.length)
  const inflight = new Set() // evita duplo clique disparar duas vezes

  const has = (movieId) => entries.value.some((e) => e.movieId === movieId)

  async function load() {
    if (!auth.user) return reset()
    try {
      const list = await api.listFavorites()
      entries.value = list.map(({ favoriteId, movieId }) => ({ favoriteId, movieId }))
      error.value = ''
    } catch (err) {
      error.value = err.message || 'Não deu para carregar seus favoritos agora.'
    } finally {
      loaded.value = true
    }
  }

  // Adiciona se não é favorito, remove se é. Atualiza a tela na hora e volta atrás se falhar.
  async function toggle(movieId) {
    if (!auth.user || inflight.has(movieId)) return
    inflight.add(movieId)
    error.value = ''

    const before = entries.value
    const current = before.find((e) => e.movieId === movieId)

    try {
      if (current) {
        entries.value = before.filter((e) => e.movieId !== movieId)
        await api.removeFavorite(current.favoriteId)
      } else {
        entries.value = [...before, { favoriteId: null, movieId }]
        const created = await api.addFavorite(movieId)
        entries.value = entries.value.map((e) =>
          e.movieId === movieId ? { favoriteId: created.favoriteId, movieId } : e,
        )
      }
    } catch (err) {
      entries.value = before
      error.value = err.message || 'Não deu para atualizar seus favoritos. Tente de novo.'
      load() // ressincroniza com o servidor
    } finally {
      inflight.delete(movieId)
    }
  }

  // Chamado no logout: nada do usuário anterior fica na memória.
  function reset() {
    entries.value = []
    loaded.value = false
    error.value = ''
  }

  return { entries, ids, loaded, error, count, has, load, toggle, reset }
})
