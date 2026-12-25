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

<script>
export default {
  name: 'EnquiryPreview',
  props: {
    result: { type: Object, required: true }
  },
  data() {
    return { copied: false };
  },
  methods: {
    copy() {
      const write = () => {
        this.copied = true;
        window.setTimeout(() => {
          this.copied = false;
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(this.result.text).then(write).catch(() => this.legacyCopy(write));
      } else {
        this.legacyCopy(write);
      }
    },
    legacyCopy(done) {
      const area = document.createElement('textarea');
      area.value = this.result.text;
      area.setAttribute('readonly', 'readonly');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      done();
    },
    download() {
      const blob = new Blob([this.result.text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = this.result.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1200);
    }
  }
};
</script>
