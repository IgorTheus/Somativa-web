// Marca o elemento com a classe "in-view" quando ele entra na tela.
// Não esconde nada: só dispara animações CSS filhas (ex.: .draw).
//
// Em <script setup>:  import vInview from '../directives/inview'
//                     <ol v-inview> ... </ol>

const observer =
  typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        },
        { threshold: 0.3 },
      )
    : null

export default {
  mounted(el) {
    if (!observer) {
      el.classList.add('in-view')
      return
    }
    observer.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
