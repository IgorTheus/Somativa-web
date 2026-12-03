<script setup>
import { useId } from 'vue'

// Campo de formulário no estilo da casa: rótulo visível, linha embaixo, erro em texto.
// Uso: <AuthField v-model="email" label="E-mail" type="email" :error="errors.email" />
// Slot "end": conteúdo à direita do campo (ex.: botão mostrar/ocultar senha).
defineProps({
  label: { type: String, required: true },
  type: { type: String, default: 'text' },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
  autocomplete: { type: String, default: 'off' },
  placeholder: { type: String, default: '' },
})

const model = defineModel({ type: String, default: '' })
const id = useId()
</script>

<template>
  <div>
    <label :for="id" class="text-[0.8rem] font-semibold text-paper/80">{{ label }}</label>

    <div class="relative mt-1">
      <input
        :id="id"
        v-model="model"
        :type="type"
        :autocomplete="autocomplete"
        :placeholder="placeholder"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="error || hint ? `${id}-msg` : undefined"
        class="w-full border-b-2 bg-transparent px-1 pb-3 pt-3 text-[1.05rem] text-paper outline-none transition-colors placeholder:text-muted"
        :class="[
          error ? 'border-danger' : 'border-paper/30 focus:border-brand',
          $slots.end ? 'pr-20' : '',
        ]"
      />
      <div v-if="$slots.end" class="absolute right-0 top-1/2 -translate-y-1/2">
        <slot name="end" />
      </div>
    </div>

    <p v-if="error" :id="`${id}-msg`" class="mt-2 text-[0.85rem] text-danger">{{ error }}</p>
    <p v-else-if="hint" :id="`${id}-msg`" class="mt-2 text-[0.85rem] text-muted">{{ hint }}</p>
  </div>
</template>
