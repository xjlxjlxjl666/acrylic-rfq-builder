<template>
  <section class="receiver wrap" id="receiver">
    <div class="receiver-card">
      <div class="receiver-copy">
        <h2>JayiAcrylicGames is the factory, not a middleman</h2>
        <p>
          We have been cutting, engraving and assembling acrylic games and components in Guangdong since 2004.
          Mahjong sets, board games, dominoes, checkers, puzzle frames and custom components are all made in house,
          which is why a quotation from us can answer the awkward questions - tooling cost, price breaks, carton
          loading - instead of deferring them.
        </p>
        <ul class="cap-list">
          <li v-for="item in capabilities" :key="item">{{ item }}</li>
        </ul>
        <p class="contact-line">
          <a href="mailto:games@jayiacrylic.com">games@jayiacrylic.com</a>
          <span class="dot">·</span>
          <a href="https://jayiacrylicgames.com" target="_blank" rel="noopener noreferrer">jayiacrylicgames.com</a>
        </p>
        <p class="addr">
          Factory: Shuangyang Road 1, Yangqiao, Boluo, Huizhou, Guangdong, China. Office: Zhonghui International
          Tower 910, Jiangbei, Huizhou.
        </p>
      </div>
      <div class="receiver-side">
        <p class="side-title">Who receives it</p>
        <p class="side-body">
          This tool does not send anything for you. It writes the enquiry, you send it to your chosen supplier - or
          to us, if you want a factory quote against the same document.
        </p>
        <a class="btn primary" href="mailto:games@jayiacrylic.com?subject=Acrylic%20RFQ">Open an enquiry email</a>
        <p class="side-foot">Quotes answered within one working day, mainland China time.</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ReceiverCard',
  data() {
    return {
      capabilities: [
        'Laser cutting and engraving',
        'Diamond polishing',
        'UV and screen printing',
        'Inlay and foil accents',
        'Bending and assembly',
        'Retail-ready packaging',
        'Export documentation',
        'Low MOQ trial runs'
      ]
    };
  }
};
</script>
