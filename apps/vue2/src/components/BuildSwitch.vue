<template>
  <nav class="version-switch" aria-label="Build">
    <a href="../../index.html">Vanilla</a>
    <a href="../react/index.html">React</a>
    <a href="../vue3/index.html">Vue 3</a>
    <span class="current">Vue 2</span>
    <a href="https://github.com/xjlxjlxjl666/acrylic-rfq-builder" target="_blank" rel="noopener noreferrer">Source</a>
  </nav>
</template>

<script>
export default {
  name: 'BuildSwitch',
  props: {
    build: { type: String, default: 'Vue 2' }
  }
};
</script>
