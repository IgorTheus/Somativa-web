<script setup>
import EmailCta from './EmailCta.vue'
</script>

<template>
  <section class="grain relative bg-paper text-ink">
    <div class="relative mx-auto max-w-[1200px] px-6 py-28">
      <!-- O CTA é um ingresso: canhoto destacável com picote e entalhes -->
      <div class="ticket relative mx-auto flex max-w-[980px] -rotate-1 flex-col bg-brand text-paper md:flex-row">
        <div class="flex-1 p-8 md:p-12">
          <h2 class="headline text-[clamp(2.25rem,4.6vw,3.6rem)]">Crie sua conta na MangeFlix</h2>
          <div class="mt-8 max-w-[460px]">
            <EmailCta variant="light" />
          </div>
        </div>

        <div
          class="relative flex shrink-0 items-center justify-center border-t-2 border-dashed border-paper/50 px-6 py-6 md:w-[190px] md:border-l-2 md:border-t-0"
        >
          <!-- entalhes do picote (mesma cor do fundo da seção) -->
          <span class="absolute -left-3.5 -top-3.5 h-7 w-7 rounded-full bg-paper md:hidden"></span>
          <span class="absolute -right-3.5 -top-3.5 h-7 w-7 rounded-full bg-paper md:hidden"></span>
          <span class="absolute -left-3.5 -top-3.5 hidden h-7 w-7 rounded-full bg-paper md:block"></span>
          <span class="absolute -bottom-3.5 -left-3.5 hidden h-7 w-7 rounded-full bg-paper md:block"></span>

          <div class="text-center">
            <p class="font-mono text-[0.7rem] uppercase tracking-[0.22em] opacity-80">Entrada</p>
            <p class="headline mt-1 text-[2.6rem]">Nº 0001</p>
          </div>
        </div>
      </div>

      <p class="mt-10 rotate-1 text-center font-hand text-[1.9rem] leading-none text-ink/70">bom filme!</p>
    </div>
  </section>
</template>
