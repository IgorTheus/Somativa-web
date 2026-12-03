import { http, toFriendlyError } from './http'
import { posterArtFor } from '../data/posterArt'

// A API fala português (titulo, sinopse...). O resto do front usa estes nomes:
// title, synopsis, genre, year, image.
export function fromApi(f) {
  return {
    id: f.id,
    title: f.titulo,
    synopsis: f.sinopse,
    genre: f.genero,
    year: f.ano_lancamento,
    image: f.imagem || null,
    kind: 'Filme',
    meta: String(f.ano_lancamento),
    ...posterArtFor(f.id),
  }
}

export async function listMovies() {
  try {
    const { data } = await http.get('/filmes/')
    return (Array.isArray(data) ? data : data.results).map(fromApi)
  } catch (err) {
    throw toFriendlyError(err, 'Não deu para carregar o catálogo agora.')
  }
}
