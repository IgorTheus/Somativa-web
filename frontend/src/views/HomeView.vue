<script setup>
import AppHeader from '../components/AppHeader.vue'
import EmailCta from '../components/EmailCta.vue'
import Doodle from '../components/Doodle.vue'
import PosterCollage from '../components/PosterCollage.vue'
import HowItWorks from '../components/HowItWorks.vue'
import BrandTabs from '../components/BrandTabs.vue'
import TicketCta from '../components/TicketCta.vue'
</script>

<template>
  <div class="min-h-screen bg-ink text-paper">
    <AppHeader />

    <!-- HERO: título à esquerda, pôsteres jogados na mesa à direita -->
    <section
      class="grain grain-dark relative"
    >
      <div
        class="relative mx-auto grid max-w-[1200px] items-center gap-14 px-6 pb-20 pt-8 lg:min-h-[calc(100vh-72px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:pb-12"
      >
        <div>
          <h1
            class="headline text-[clamp(2.9rem,6vw,5.5rem)]"
            aria-label="Filmes e séries para assistir agora."
          >
            <span class="line-mask" aria-hidden="true"><span style="--i: 0">Filmes e séries</span></span>
            <span class="line-mask" aria-hidden="true"><span style="--i: 1">para assistir</span></span>
            <span class="line-mask line-mask-loose" aria-hidden="true">
              <span style="--i: 2">
                <span class="relative inline-block">
                  agora.
                  <Doodle
                    name="underline"
                    class="auto absolute -bottom-[0.1em] left-[-2%] h-[0.26em] w-[104%] text-brand"
                    style="--draw-delay: 1.1s"
                  />
                </span>
              </span>
            </span>
          </h1>

          <p class="mt-10 max-w-[44ch] text-[1.05rem] leading-relaxed text-muted">
            A MangeFlix é um serviço de streaming. Você cria sua conta, escolhe um título e
            assiste direto no navegador.
          </p>

          <div class="mt-9 max-w-[460px]">
            <EmailCta />
            <!-- anotação à mão apontando para o campo -->
            <div class="mt-2 flex items-start gap-2 pl-6 text-brand">
              <Doodle name="arrowUp" class="auto h-11 w-9 shrink-0 -rotate-6" style="--draw-delay: 1.6s" />
              <span class="-rotate-2 pt-3 font-hand text-[1.7rem] leading-none">comece por aqui</span>
            </div>
          </div>
        </div>

        <PosterCollage class="max-w-[560px]" />
      </div>
    </section>

    <HowItWorks />
    <BrandTabs />
    <TicketCta />

    <!-- FOOTER -->
    <footer class="mx-auto flex h-[88px] max-w-[1200px] items-center justify-between px-6 text-[0.8rem] text-muted">
      <div class="flex items-center gap-2">
        <span class="h-4 w-3 bg-brand"></span>
        <span class="display text-[1.15rem] leading-none text-paper/70">MangeFlix</span>
      </div>
      <span class="font-hand text-[1.5rem] leading-none">bom filme. © 2026</span>
    </footer>
  </div>
</template>
