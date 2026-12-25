<template>
  <form class="panel form" id="rfq-form" autocomplete="off" @submit.prevent>
    <div class="panel-head">
      <h2>Specification</h2>
      <p>Only the item name is required. Everything else sharpens the quotation.</p>
    </div>

    <fieldset>
      <legend>1. Item</legend>

      <div class="grid two">
        <label class="field">
          <span>Product type</span>
          <select v-model="form.productType">
            <option v-for="option in options.productType" :key="option" :value="option">{{ option }}</option>
          </select>
        </label>
        <label class="field">
          <span>Item name / reference</span>
          <input v-model="form.itemName" maxlength="90" placeholder="e.g. 144-tile travel mahjong set">
        </label>
      </div>

      <div class="grid three">
        <label class="field">
          <span>Length</span>
          <span class="unit-input">
            <input v-model="form.sizeL" type="number" min="0" step="0.1" placeholder="260">
            <em>mm</em>
          </span>
        </label>
        <label class="field">
          <span>Width</span>
          <span class="unit-input">
            <input v-model="form.sizeW" type="number" min="0" step="0.1" placeholder="130">
            <em>mm</em>
          </span>
        </label>
        <label class="field">
          <span>Thickness</span>
          <span class="unit-input">
            <input v-model="form.sizeT" type="number" min="0" step="0.1" placeholder="20">
            <em>mm</em>
          </span>
        </label>
      </div>

      <div class="grid two">
        <label class="field">
          <span>Material</span>
          <select v-model="form.material">
            <option v-for="option in options.material" :key="option" :value="option">{{ option }}</option>
          </select>
        </label>
        <label class="field">
          <span>Colour / hue</span>
          <input v-model="form.colour" maxlength="90" placeholder="e.g. ivory body, Pantone 186 C face">
        </label>
      </div>

      <div class="grid two">
        <label class="field">
          <span>Branding / finishing</span>
          <select v-model="form.finish">
            <option v-for="option in options.finish" :key="option" :value="option">{{ option }}</option>
          </select>
        </label>
        <label class="field">
          <span>Packaging</span>
          <select v-model="form.packaging">
            <option v-for="option in options.packaging" :key="option" :value="option">{{ option }}</option>
          </select>
        </label>
      </div>
    </fieldset>

    <fieldset>
      <legend>2. Order</legend>

      <div class="grid three">
        <label class="field">
          <span>Quantity (main)</span>
          <span class="unit-input">
            <input v-model="form.quantity" type="number" min="0" step="1" placeholder="500">
            <em>{{ unit }}</em>
          </span>
        </label>
        <label class="field">
          <span>Also quote at</span>
          <span class="unit-input">
            <input v-model="form.quantity2" type="number" min="0" step="1" placeholder="1000 (optional)">
            <em>{{ unit }}</em>
          </span>
        </label>
        <label class="field">
          <span>Currency</span>
          <select v-model="form.currency">
            <option v-for="option in options.currency" :key="option" :value="option">{{ option }}</option>
          </select>
        </label>
      </div>

      <div class="grid three">
        <label class="field">
          <span>Incoterm</span>
          <select v-model="form.incoterm">
            <option v-for="option in options.incoterm" :key="option" :value="option">{{ option }}</option>
          </select>
        </label>
        <label class="field">
          <span>Destination port / city</span>
          <input v-model="form.port" maxlength="60" placeholder="e.g. Hamburg">
        </label>
        <label class="field">
          <span>Target unit price</span>
          <span class="unit-input">
            <input v-model="form.targetPrice" type="number" min="0" step="0.01" placeholder="optional">
            <em>{{ form.currency }}</em>
          </span>
        </label>
      </div>

      <div class="grid two">
        <label class="field">
          <span>Required delivery date</span>
          <input v-model="form.deliveryDate" type="date">
        </label>
        <label class="field">
          <span>Sample before production order</span>
          <select v-model="form.sample">
            <option v-for="option in options.sample" :key="option" :value="option">{{ option }}</option>
          </select>
        </label>
      </div>

      <label class="field">
        <span>Notes for the supplier</span>
        <textarea
          v-model="form.notes"
          rows="3"
          maxlength="600"
          placeholder="Anything else: artwork status, hardware, target market, compliance requirement, previous order reference..."
        ></textarea>
      </label>
    </fieldset>

    <fieldset>
      <legend>3. Your contact details</legend>

      <div class="grid three">
        <label class="field">
          <span>Name</span>
          <input v-model="form.buyerName" maxlength="60" placeholder="Your name">
        </label>
        <label class="field">
          <span>Company</span>
          <input v-model="form.buyerCompany" maxlength="80" placeholder="Company name">
        </label>
        <label class="field">
          <span>Email</span>
          <input v-model="form.buyerEmail" type="email" maxlength="90" placeholder="you@company.com">
        </label>
      </div>
    </fieldset>

    <p class="form-foot">
      Nothing leaves this page. The text beside the form is generated locally in your browser - you send it
      yourself, to whomever you choose.
      <a href="#reset" @click.prevent="$emit('reset')">Clear the form</a>
    </p>
  </form>
</template>

<script>
import { OPTIONS } from '@jayi/rfq-core';

export default {
  name: 'SpecForm',
  props: {
    form: { type: Object, required: true }
  },
  data() {
    return { options: OPTIONS };
  },
  computed: {
    unit() {
      return /piece|token|component|stand|frame|domino|checker/.test(this.form.productType.toLowerCase())
        ? 'pcs'
        : 'sets';
    }
  }
};
</script>
