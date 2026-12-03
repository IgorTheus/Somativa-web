import { http, setToken, getToken, toFriendlyError } from './http'

// Sessão: o token JWT e os dados públicos do usuário ficam no navegador.
// A senha nunca é guardada; quem valida é o Django.
const USER_KEY = 'mangeflix:user'

function saveSession(access, usuario) {
  setToken(access)
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(usuario))
  } catch { /* ignora */ }
  return usuario
}

export async function signUp({ username, email, password, confirm }) {
  try {
    await http.post('/cadastro/', {
      username,
      email,
      password,
      confirmar_senha: confirm ?? password,
    })
  } catch (err) {
    throw toFriendlyError(err, 'Não deu para criar a conta agora. Tente de novo.')
  }
}

// identifier = nome de usuário OU e-mail
export async function signIn({ identifier, password }) {
  try {
    const { data } = await http.post('/login/', { identifier, password })
    return saveSession(data.access, data.usuario)
  } catch (err) {
    throw toFriendlyError(err, 'Não deu para entrar agora. Tente de novo.')
  }
}

export function signOut() {
  setToken(null)
  try {
    localStorage.removeItem(USER_KEY)
  } catch { /* ignora */ }
}

export function getSession() {
  if (!getToken()) return null
  try {
    return JSON.parse(localStorage.getItem(USER_KEY))
  } catch {
    return null
  }
}
