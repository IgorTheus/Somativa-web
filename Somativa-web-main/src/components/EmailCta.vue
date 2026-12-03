<script setup>
import { ref, useId } from 'vue'
import { useRouter } from 'vue-router'

defineProps({
  // "brand" = fundo escuro | "light" = sobre o azul do ingresso
  variant: { type: String, default: 'brand' },
})

const router = useRouter()
const email = ref('')
const id = useId()

function submit() {
  router.push({ path: '/cadastro', query: email.value ? { email: email.value } : {} })
}
</script>

<template>
  <form @submit.prevent="submit">
    <label :for="id" class="sr-only">Seu e-mail</label>

    <div class="flex items-end gap-3">
      <input
        :id="id"
        v-model="email"
        type="email"
        required
        autocomplete="email"
        placeholder="nome@exemplo.com"
        class="min-w-0 flex-1 border-b-2 bg-transparent px-1 pb-3 pt-3 text-[1.05rem] outline-none transition-colors"
        :class="
          variant === 'light'
            ? 'border-paper/60 text-paper placeholder:text-paper/65 focus:border-paper'
            : 'border-paper/30 text-paper placeholder:text-muted focus:border-brand'
        "
      />
      <button
        type="submit"
        class="shrink-0 rounded-[4px] px-5 py-3 text-[0.9rem] font-semibold transition active:translate-y-px"
        :class="variant === 'light' ? 'bg-paper text-ink hover:bg-white' : 'bg-brand text-paper hover:brightness-110'"
      >
        Criar conta
      </button>
    </div>
  </form>
</template>
