import { http, toFriendlyError } from './http'
import { fromApi } from './movies'

// O usuário é identificado pelo token JWT; o front nunca envia id de usuário.
// Cada item: { favoriteId, movieId, movie }.
const fromFav = (f) => ({ favoriteId: f.id, movieId: f.filme.id, movie: fromApi(f.filme) })

export async function listFavorites() {
  try {
    const { data } = await http.get('/favoritos/')
    return (Array.isArray(data) ? data : data.results).map(fromFav)
  } catch (err) {
    throw toFriendlyError(err, 'Não deu para carregar seus favoritos agora.')
  }
}

export async function addFavorite(movieId) {
  try {
    const { data } = await http.post('/favoritos/', { filme: movieId })
    return fromFav(data)
  } catch (err) {
    throw toFriendlyError(err, 'Não deu para atualizar seus favoritos. Tente de novo.')
  }
}

export async function removeFavorite(favoriteId) {
  try {
    await http.delete(`/favoritos/${favoriteId}/`)
  } catch (err) {
    if (err.response?.status === 404) return // já tinha sido removido
    throw toFriendlyError(err, 'Não deu para atualizar seus favoritos. Tente de novo.')
  }
}
