<template>
  <div>
    <header class="topbar">
      <div class="wrap topbar-inner">
        <div class="brand">
          <span class="brand-mark">JAYI</span>
          <span class="brand-text">
            ACRYLIC INDUSTRY LIMITED
            <span class="brand-sub">Acrylic games &amp; components since 2004</span>
          </span>
        </div>
        <BuildSwitch build="Vue 2" />
      </div>
    </header>

    <main>
      <section class="hero stack-hero wrap">
        <p class="eyebrow">Free tool for importers, distributors and game brands</p>
        <h1>Acrylic RFQ Builder</h1>
        <p class="lede">
          A rough idea, a photo or a drawing is enough to start - but a supplier can only quote accurately when the
          specification is complete. Fill the form and this tool writes a structured, factory-ready request for
          quotation: item, finishing, packaging, order terms, and the ten questions every acrylic supplier should
          be answering on the first reply.
        </p>
        <p class="app-note">
          This build runs on Vue 2. The same enquiry logic also ships as vanilla JavaScript, React, Vue 3, a Flutter
          app and a Windows desktop build.
        </p>
      </section>

      <section class="tool wrap">
        <SpecForm ref="specForm" :form="form" @reset="reset" />
        <EnquiryPreview :result="result" />
      </section>

      <ReceiverCard />
    </main>

    <footer class="footer">
      <div class="wrap footer-inner">
        <p>MIT licensed. Fork it, retitle it for your own product category, keep the attribution.</p>
        <p class="credit">Developed by the JayiAcrylicGames team.</p>
      </div>
    </footer>
  </div>
</template>

<script>
import { buildEnquiry, emptyForm } from '@jayi/rfq-core';

import BuildSwitch from './components/BuildSwitch.vue';
import SpecForm from './components/SpecForm.vue';
import EnquiryPreview from './components/EnquiryPreview.vue';
import ReceiverCard from './components/ReceiverCard.vue';

export default {
  name: 'App',
  components: { BuildSwitch, SpecForm, EnquiryPreview, ReceiverCard },
  data() {
    return {
      form: emptyForm()
    };
  },
  computed: {
    result() {
      return buildEnquiry(this.form);
    }
  },
  methods: {
    reset() {
      this.form = emptyForm();
    }
  }
};
</script>
