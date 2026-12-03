<script setup>
// poster = { title, kind, meta, art, a, b, fg, image? }
// Se `image` existir (URL), mostra a imagem; senão, a arte impressa gerada em CSS.
defineProps({
  poster: { type: Object, required: true },
})
</script>

<template>
  <div class="poster">
    <div
      class="poster-art"
      :data-art="poster.art"
      :style="{ '--a': poster.a, '--b': poster.b, '--fg': poster.fg }"
    >
      <img
        v-if="poster.image"
        :src="poster.image"
        :alt="`Pôster de ${poster.title}`"
        loading="lazy"
        class="absolute inset-0 z-[2] h-full w-full object-cover"
      />
      <div v-else class="poster-body">
        <span class="poster-kind">{{ poster.kind }}</span>
        <div>
          <div class="poster-title">{{ poster.title }}</div>
          <span class="poster-meta">{{ poster.meta }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
