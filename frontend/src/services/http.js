import axios from 'axios'

// Cliente único da API. Em desenvolvimento o Vite repassa /api para o Django (ver vite.config.js).
// Para apontar para outro endereço, defina VITE_API_URL (ex.: http://127.0.0.1:8000/api).
export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
})

const TOKEN_KEY = 'mangeflix:token'

export const getToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}
export const setToken = (token) => {
  try {
    token ? localStorage.setItem(TOKEN_KEY, token) : localStorage.removeItem(TOKEN_KEY)
  } catch {
    /* sem storage: a sessão dura só até fechar a aba */
  }
}

// Todo pedido leva o token JWT (se houver). O servidor descobre o usuário por ele.
http.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Token vencido ou inválido em rota protegida → avisa o app para encerrar a sessão.
http.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err.config?.url || ''
    const isAuthCall = url.includes('/login/') || url.includes('/cadastro/')
    if (err.response?.status === 401 && !isAuthCall && getToken()) {
      window.dispatchEvent(new Event('auth:expired'))
    }
    return Promise.reject(err)
  },
)

// Converte o erro do DRF em Error com mensagem em português.
// Erros de campo ficam em err.fields = { username, email, password, confirm }.
const FIELD_MAP = { password_confirm: 'confirm', confirmar_senha: 'confirm' }

export function toFriendlyError(err, fallback) {
  if (!err.response) return Object.assign(new Error('Sem conexão com o servidor. Tente de novo.'), { network: true })

  const data = err.response.data
  const out = new Error(fallback)
  const first = (v) => (Array.isArray(v) ? v[0] : v)

  if (data && typeof data === 'object' && !Array.isArray(data)) {
    if (typeof data.detail === 'string') out.message = data.detail
    const fields = {}
    for (const [key, value] of Object.entries(data)) {
      if (key === 'detail') continue
      const msg = first(value)
      if (typeof msg === 'string') fields[FIELD_MAP[key] || key] = msg
    }
    if (Object.keys(fields).length) {
      out.fields = fields
      out.message = Object.values(fields)[0]
    }
  }
  return out
}
