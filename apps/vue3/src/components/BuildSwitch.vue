<script setup>
defineProps({
  build: { type: String, required: true }
});
</script>

<template>
  <nav class="version-switch" aria-label="Build">
    <a href="../../index.html">Vanilla</a>
    <a href="../react/index.html">React</a>
    <span v-if="build === 'Vue 3'" class="current">Vue 3</span>
    <a v-else href="../vue3/index.html">Vue 3</a>
    <span v-if="build === 'Vue 2'" class="current">Vue 2</span>
    <a v-else href="../vue2/index.html">Vue 2</a>
    <a href="https://github.com/xjlxjlxjl666/acrylic-rfq-builder" target="_blank" rel="noopener noreferrer">Source</a>
  </nav>
</template>
