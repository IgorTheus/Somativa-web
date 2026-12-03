<script setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AuthLayout from '../components/AuthLayout.vue'
import AuthField from '../components/AuthField.vue'
import Doodle from '../components/Doodle.vue'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const MIN_PASSWORD = 8
const USERNAME_RE = /^[A-Za-z0-9._-]{3,20}$/

const form = ref(null)
const username = ref('')
// vem da home (se existir): /cadastro?email=...
const email = ref(typeof route.query.email === 'string' ? route.query.email : '')
const password = ref('')
const confirm = ref('')
const showPassword = ref(false)
const loading = ref(false)
const formError = ref('')
const done = ref(false)
const errors = reactive({ username: '', email: '', password: '', confirm: '' })

const passwordOk = computed(() => password.value.length >= MIN_PASSWORD)

function validate() {
  const name = username.value.trim()
  errors.username = !name
    ? 'Escolha um nome de usuário.'
    : !USERNAME_RE.test(name)
      ? 'Use de 3 a 20 caracteres: letras, números, ponto, hífen ou sublinhado (sem espaços).'
      : ''

  errors.email = !email.value.trim()
    ? 'Digite seu e-mail.'
    : !/^\S+@\S+\.\S+$/.test(email.value.trim())
      ? 'Esse e-mail não parece certo.'
      : ''

  errors.password = !password.value
    ? 'Crie uma senha.'
    : !passwordOk.value
      ? `A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`
      : ''

  errors.confirm = !confirm.value
    ? 'Confirme a senha.'
    : confirm.value !== password.value
      ? 'As senhas não são iguais.'
      : ''

  return !errors.username && !errors.email && !errors.password && !errors.confirm
}

let timer
onBeforeUnmount(() => clearTimeout(timer))

async function submit() {
  formError.value = ''
  if (!validate()) {
    await nextTick()
    form.value?.querySelector('[aria-invalid="true"]')?.focus()
    return
  }

  loading.value = true
  try {
    // cria a conta e já entra nela
    await auth.register({
      username: username.value.trim(),
      email: email.value.trim(),
      password: password.value,
      confirm: confirm.value,
    })
    done.value = true
    timer = setTimeout(() => router.push({ name: 'catalogo' }), 2200)
  } catch (err) {
    // erro de um campo (e-mail/usuário já usado) aparece embaixo dele; os demais, no topo do botão
    const fieldErrors = Object.entries(err?.fields || {}).filter(([k]) => k in errors)
    if (fieldErrors.length) {
      fieldErrors.forEach(([k, msg]) => (errors[k] = msg))
      await nextTick()
      form.value?.querySelector('[aria-invalid="true"]')?.focus()
    } else {
      formError.value = err?.message || 'Não deu para criar a conta agora. Tente de novo.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <AuthLayout note="a pipoca é por sua conta" :picks="[7, 3, 8]">
    <!-- SUCESSO: mensagem, e segue sozinho para o catálogo -->
    <div v-if="done" role="status" aria-live="polite">
      <Doodle name="check" class="auto h-16 w-16 -rotate-6 text-brand" style="--draw-delay: 0.2s" />
      <h1 class="headline mt-6 text-[clamp(2.5rem,5vw,3.5rem)]">Conta criada com sucesso!</h1>
      <p class="mt-4 text-[1rem] leading-relaxed text-muted">
        Bem-vindo(a), <strong class="break-words font-semibold text-paper">{{ username.trim() }}</strong>.
        Estamos te levando ao catálogo…
      </p>
      <RouterLink
        to="/catalogo"
        class="mt-8 inline-block rounded-[4px] bg-brand px-5 py-3 text-[0.9rem] font-semibold transition hover:brightness-110 active:translate-y-px"
      >
        Ir agora
      </RouterLink>
    </div>

    <!-- FORMULÁRIO -->
    <template v-else>
      <h1 class="headline text-[clamp(2.5rem,5vw,3.5rem)]">
        <span class="line-mask"><span style="--i: 0">Crie sua conta</span></span>
      </h1>
      <p class="mt-4 text-[1rem] leading-relaxed text-muted">
        Escolha um nome de usuário, informe e-mail e senha. Leva um minuto.
      </p>

      <form ref="form" class="mt-10 flex flex-col gap-6" novalidate @submit.prevent="submit">
        <AuthField
          v-model="username"
          label="Nome de usuário"
          autocomplete="username"
          placeholder="ana.silva"
          :error="errors.username"
        />

        <AuthField
          v-model="email"
          label="E-mail"
          type="email"
          autocomplete="email"
          placeholder="nome@exemplo.com"
          :error="errors.email"
        />

        <AuthField
          v-model="password"
          label="Senha"
          :type="showPassword ? 'text' : 'password'"
          autocomplete="new-password"
          :error="errors.password"
          :hint="passwordOk ? '' : `Pelo menos ${MIN_PASSWORD} caracteres.`"
        >
          <template #end>
            <span v-if="passwordOk" class="mr-2 inline-block h-4 w-4 align-middle text-brand" aria-label="Senha ok">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5" /></svg>
            </span>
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

        <AuthField
          v-model="confirm"
          label="Confirmar senha"
          :type="showPassword ? 'text' : 'password'"
          autocomplete="new-password"
          :error="errors.confirm"
        />

        <p v-if="formError" role="alert" class="-mb-2 text-[0.9rem] text-danger">{{ formError }}</p>

        <button
          type="submit"
          :disabled="loading"
          class="mt-1 w-full rounded-[4px] bg-brand px-5 py-3.5 text-[0.95rem] font-semibold transition hover:brightness-110 active:translate-y-px disabled:cursor-wait disabled:opacity-70"
        >
          {{ loading ? 'Criando conta…' : 'Criar conta' }}
        </button>
      </form>

      <p class="mt-8 text-[0.95rem] text-muted">
        Já tem conta?
        <RouterLink to="/login" class="font-semibold text-paper underline decoration-brand decoration-2 underline-offset-4 transition-colors hover:text-brand">
          Entrar
        </RouterLink>
      </p>
    </template>
  </AuthLayout>
</template>
