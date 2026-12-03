// Catálogo de exemplo: filmes FICTÍCIOS (títulos e sinopses inventados).
// Campos exigidos pela tela de catálogo: título, sinopse, gênero, ano e pôster.
//
// Pôster: por padrão é uma arte impressa gerada em CSS (art/a/b/fg, ver style.css).
// Para usar uma imagem real, preencha `image` com a URL:  image: 'https://.../capa.jpg'
// (o PosterCard mostra a imagem no lugar da arte).
//
// Quando houver API/banco, estes dados passam a vir de services/movies.js.
export const movies = [
  {
    id: 'mare-baixa',
    title: 'Maré Baixa',
    genre: 'Drama',
    year: 2024,
    synopsis:
      'Depois de dez anos fora, uma pescadora volta à vila onde nasceu para vender o barco do pai e descobre que a maré levou mais do que ela imaginava.',
    art: 'sun', a: '#e2553b', b: '#f5c453', fg: '#1d1512',
  },
  {
    id: 'cidade-sem-sono',
    title: 'Cidade sem sono',
    genre: 'Suspense',
    year: 2023,
    synopsis:
      'Um motorista de aplicativo percebe que o mesmo passageiro entra no carro toda madrugada, sempre indo para um endereço que não existe.',
    art: 'horizon', a: '#f1c24b', b: '#d9482b', fg: '#1a1410',
  },
  {
    id: 'ruido',
    title: 'Ruído',
    genre: 'Ficção científica',
    year: 2025,
    synopsis:
      'Numa cidade onde ninguém mais escuta o silêncio, uma engenheira de som encontra uma frequência que só ela ouve, e que parece responder.',
    art: 'grid', a: '#e9e3d2', b: '#1b1b1b', fg: '#1b1b1b',
  },
  {
    id: 'terra-seca',
    title: 'Terra Seca',
    genre: 'Aventura',
    year: 2022,
    synopsis:
      'Quatro irmãos cruzam o sertão num caminhão emprestado para chegar a tempo do enterro da avó e ainda precisam decidir o que fazer com a herança.',
    art: 'horizon', a: '#c9763a', b: '#4a2411', fg: '#fbeedb',
  },
  {
    id: 'agulha',
    title: 'Agulha',
    genre: 'Romance',
    year: 2024,
    synopsis:
      'Uma costureira e um alfaiate rivais dividem a mesma calçada há trinta anos. Quando a rua é condenada, eles têm uma semana para decidir o que levar.',
    art: 'grid', a: '#f0b8c4', b: '#c0344e', fg: '#3a0f1a',
  },
  {
    id: 'faisca',
    title: 'Faísca',
    genre: 'Terror',
    year: 2025,
    synopsis:
      'Numa usina desativada, uma equipe de reparos religa a energia e descobre que o prédio estava desligado por um motivo.',
    art: 'sun', a: '#f26b3a', b: '#1c1c1c', fg: '#fff1e4',
  },
  {
    id: 'cabo',
    title: 'Cabo',
    genre: 'Comédia',
    year: 2023,
    synopsis:
      'Dois técnicos de internet ficam presos num condomínio de luxo onde ninguém sabe dizer qual apartamento chamou o serviço.',
    art: 'horizon', a: '#8fb8d8', b: '#1f4468', fg: '#0d1c2b',
  },
  {
    id: 'linha-de-fuga',
    title: 'Linha de Fuga',
    genre: 'Documentário',
    year: 2021,
    synopsis:
      'Seis anos de filmagem acompanham ciclistas mensageiros em São Paulo, entre prazos impossíveis e atalhos que só eles conhecem.',
    art: 'stripes', a: '#4a4f57', b: '#9aa1ab', fg: '#f1f1ee',
  },
  {
    id: 'papel-de-parede',
    title: 'Papel de Parede',
    genre: 'Animação',
    year: 2024,
    synopsis:
      'Quando uma menina cola uma folha de papel de parede no quarto, os desenhos do padrão começam a se mexer durante a noite.',
    art: 'stripes', a: '#2f8f7b', b: '#f2e3a1', fg: '#f6f0dc',
  },
  {
    id: 'ultima-sessao',
    title: 'Última Sessão',
    genre: 'Drama',
    year: 2022,
    synopsis:
      'O projecionista de um cinema de rua guarda a única cópia de um filme que ninguém lembra de ter visto. Hoje é o último dia.',
    art: 'sun', a: '#1d2a54', b: '#f3d36b', fg: '#f0ecdf',
  },
  {
    id: 'quarto-12',
    title: 'Quarto 12',
    genre: 'Suspense',
    year: 2025,
    synopsis:
      'Uma hóspede pede para trocar de quarto três vezes na mesma noite, e a recepção jura que o hotel está vazio.',
    art: 'grid', a: '#20262e', b: '#4f6bd8', fg: '#e6e9ee',
  },
  {
    id: 'brisa',
    title: 'Brisa',
    genre: 'Romance',
    year: 2023,
    synopsis:
      'Dois desconhecidos se encontram toda terça numa praça para devolver um guarda-chuva que nenhum dos dois lembra de ter emprestado.',
    art: 'stripes', a: '#2f4b9a', b: '#7aa0e6', fg: '#f4efe2',
  },
].map((m) => ({ ...m, kind: 'Filme', meta: String(m.year) }))