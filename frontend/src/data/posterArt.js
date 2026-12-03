// Filmes sem imagem enviada pelo Admin ganham uma arte impressa gerada em CSS.
// A paleta é escolhida pelo id, então o mesmo filme sempre tem a mesma cara.
const palettes = [
  { art: 'sun', a: '#e2553b', b: '#f5c453', fg: '#1d1512' },
  { art: 'horizon', a: '#f1c24b', b: '#d9482b', fg: '#1a1410' },
  { art: 'grid', a: '#e9e3d2', b: '#1b1b1b', fg: '#1b1b1b' },
  { art: 'horizon', a: '#c9763a', b: '#4a2411', fg: '#fbeedb' },
  { art: 'grid', a: '#f0b8c4', b: '#c0344e', fg: '#3a0f1a' },
  { art: 'sun', a: '#f26b3a', b: '#1c1c1c', fg: '#fff1e4' },
  { art: 'horizon', a: '#8fb8d8', b: '#1f4468', fg: '#0d1c2b' },
  { art: 'stripes', a: '#4a4f57', b: '#9aa1ab', fg: '#f1f1ee' },
  { art: 'stripes', a: '#2f8f7b', b: '#f2e3a1', fg: '#f6f0dc' },
  { art: 'sun', a: '#1d2a54', b: '#f3d36b', fg: '#f0ecdf' },
  { art: 'grid', a: '#20262e', b: '#4f6bd8', fg: '#e6e9ee' },
  { art: 'stripes', a: '#2f4b9a', b: '#7aa0e6', fg: '#f4efe2' },
]

export const posterArtFor = (id) => palettes[(Number(id) - 1 + palettes.length * 100) % palettes.length]
