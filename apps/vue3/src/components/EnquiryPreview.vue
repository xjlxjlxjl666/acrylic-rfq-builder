<script setup>
import { ref } from 'vue';

const props = defineProps({
  result: { type: Object, required: true }
});

const copied = ref(false);

async function copy() {
  try {
    await navigator.clipboard.writeText(props.result.text);
  } catch (error) {
    const area = document.createElement('textarea');
    area.value = props.result.text;
    area.setAttribute('readonly', 'readonly');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    document.body.removeChild(area);
  }
  copied.value = true;
  window.setTimeout(() => {
    copied.value = false;
  }, 1600);
}

function download() {
  const blob = new Blob([props.result.text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = props.result.filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1200);
}
</script>

<template>
  <aside class="panel preview">
    <div class="panel-head preview-head">
      <h2>Your enquiry</h2>
      <div class="preview-actions">
        <button type="button" class="btn" @click="copy">{{ copied ? 'Copied' : 'Copy text' }}</button>
        <button type="button" class="btn ghost" @click="download">Download .txt</button>
      </div>
    </div>
    <pre class="output" aria-live="polite">{{ result.text }}</pre>
    <p class="preview-note">{{ result.words }} words generated locally. Edit anything before you send it.</p>
  </aside>
</template>
