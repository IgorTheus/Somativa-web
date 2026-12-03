<script setup>
import { nextTick, reactive, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AuthLayout from '../components/AuthLayout.vue'
import AuthField from '../components/AuthField.vue'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

// volta para a página que a pessoa queria (só endereços internos) ou vai ao catálogo
function destination() {
  const r = route.query.redirect
  return typeof r === 'string' && r.startsWith('/') && !r.startsWith('//') ? r : '/catalogo'
}

const form = ref(null)
const identifier = ref('') // nome de usuário ou e-mail
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const formError = ref('')
const errors = reactive({ identifier: '', password: '' })

function validate() {
  errors.identifier = identifier.value.trim() ? '' : 'Digite seu usuário ou e-mail.'
  errors.password = password.value ? '' : 'Digite sua senha.'
  return !errors.identifier && !errors.password
}

async function submit() {
  formError.value = ''
  if (!validate()) {
    await nextTick()
    form.value?.querySelector('[aria-invalid="true"]')?.focus()
    return
  }

  loading.value = true
  try {
    await auth.login({ identifier: identifier.value.trim(), password: password.value })
    router.push(destination())
  } catch (err) {
    formError.value = err?.message || 'Não deu para entrar agora. Tente de novo.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthLayout note="que bom te ver de novo" :picks="[3, 7, 8]">
    <h1 class="headline text-[clamp(2.75rem,5vw,3.75rem)]">
      <span class="line-mask"><span style="--i: 0">Entrar</span></span>
    </h1>
    <p class="mt-4 text-[1rem] leading-relaxed text-muted">Use seu usuário ou e-mail e a senha da sua conta.</p>

    <form ref="form" class="mt-10 flex flex-col gap-7" novalidate @submit.prevent="submit">
      <AuthField
        v-model="identifier"
        label="Usuário ou e-mail"
        autocomplete="username"
        placeholder="seu_usuario ou nome@exemplo.com"
        :error="errors.identifier"
      />

      <AuthField
        v-model="password"
        label="Senha"
        :type="showPassword ? 'text' : 'password'"
        autocomplete="current-password"
        :error="errors.password"
      >
        <template #end>
          <button
            type="button"
            class="px-2 py-1 text-[0.8rem] font-semibold text-muted transition-colors hover:text-paper"
            :aria-pressed="showPassword"
            @click="showPassword = !showPassword"
          >
            {{ showPassword ? 'ocultar' : 'mostrar' }}
          </button>
        </template>
      </AuthField>

      <p v-if="formError" role="alert" class="-mb-2 text-[0.9rem] text-danger">{{ formError }}</p>

      <button
        type="submit"
        :disabled="loading"
        class="mt-1 w-full rounded-[4px] bg-brand px-5 py-3.5 text-[0.95rem] font-semibold transition hover:brightness-110 active:translate-y-px disabled:cursor-wait disabled:opacity-70"
      >
        {{ loading ? 'Acessando…' : 'Acessar' }}
      </button>
    </form>

    <p class="mt-8 text-[0.95rem] text-muted">
      Ainda não tem conta?
      <RouterLink to="/cadastro" class="font-semibold text-paper underline decoration-brand decoration-2 underline-offset-4 transition-colors hover:text-brand">
        Criar conta
      </RouterLink>
    </p>
  </AuthLayout>
</template>
