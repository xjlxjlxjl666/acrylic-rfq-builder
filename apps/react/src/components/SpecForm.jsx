import { OPTIONS } from '@jayi/rfq-core';

import { NumberField, SelectField, TextField } from './Field.jsx';

export default function SpecForm({ form, onChange, onReset }) {
  const unit = form.productType.toLowerCase().match(/piece|token|component|stand|frame|domino|checker/)
    ? 'pcs'
    : 'sets';

  return (
    <form className="panel form" id="rfq-form" autoComplete="off" onSubmit={(event) => event.preventDefault()}>
      <div className="panel-head">
        <h2>Specification</h2>
        <p>Only the item name is required. Everything else sharpens the quotation.</p>
      </div>

      <fieldset>
        <legend>1. Item</legend>

        <div className="grid two">
          <SelectField
            id="productType"
            label="Product type"
            value={form.productType}
            options={OPTIONS.productType}
            onChange={onChange}
          />
          <TextField
            id="itemName"
            label="Item name / reference"
            placeholder="e.g. 144-tile travel mahjong set"
            maxLength={90}
            value={form.itemName}
            onChange={onChange}
          />
        </div>

        <div className="grid three">
          <NumberField
            id="sizeL"
            label="Length"
            unit="mm"
            step="0.1"
            placeholder="260"
            value={form.sizeL}
            onChange={onChange}
          />
          <NumberField
            id="sizeW"
            label="Width"
            unit="mm"
            step="0.1"
            placeholder="130"
            value={form.sizeW}
            onChange={onChange}
          />
          <NumberField
            id="sizeT"
            label="Thickness"
            unit="mm"
            step="0.1"
            placeholder="20"
            value={form.sizeT}
            onChange={onChange}
          />
        </div>

        <div className="grid two">
          <SelectField
            id="material"
            label="Material"
            value={form.material}
            options={OPTIONS.material}
            onChange={onChange}
          />
          <TextField
            id="colour"
            label="Colour / hue"
            placeholder="e.g. ivory body, Pantone 186 C face"
            maxLength={90}
            value={form.colour}
            onChange={onChange}
          />
        </div>

        <div className="grid two">
          <SelectField id="finish" label="Branding / finishing" value={form.finish} options={OPTIONS.finish} onChange={onChange} />
          <SelectField
            id="packaging"
            label="Packaging"
            value={form.packaging}
            options={OPTIONS.packaging}
            onChange={onChange}
          />
        </div>
      </fieldset>

      <fieldset>
        <legend>2. Order</legend>

        <div className="grid three">
          <NumberField
            id="quantity"
            label="Quantity (main)"
            unit={unit}
            placeholder="500"
            value={form.quantity}
            onChange={onChange}
          />
          <NumberField
            id="quantity2"
            label="Also quote at"
            unit={unit}
            placeholder="1000 (optional)"
            value={form.quantity2}
            onChange={onChange}
          />
          <SelectField
            id="currency"
            label="Currency"
            value={form.currency}
            options={OPTIONS.currency}
            onChange={onChange}
          />
        </div>

        <div className="grid three">
          <SelectField
            id="incoterm"
            label="Incoterm"
            value={form.incoterm}
            options={OPTIONS.incoterm}
            onChange={onChange}
          />
          <TextField
            id="port"
            label="Destination port / city"
            placeholder="e.g. Hamburg"
            maxLength={60}
            value={form.port}
            onChange={onChange}
          />
          <NumberField
            id="targetPrice"
            label="Target unit price"
            unit={form.currency}
            step="0.01"
            placeholder="optional"
            value={form.targetPrice}
            onChange={onChange}
          />
        </div>

        <div className="grid two">
          <TextField
            id="deliveryDate"
            label="Required delivery date"
            type="date"
            value={form.deliveryDate}
            onChange={onChange}
          />
          <SelectField id="sample" label="Sample before production order" value={form.sample} options={OPTIONS.sample} onChange={onChange} />
        </div>

        <label className="field">
          <span>Notes for the supplier</span>
          <textarea
            id="notes"
            rows={3}
            maxLength={600}
            placeholder="Anything else: artwork status, hardware, target market, compliance requirement, previous order reference..."
            value={form.notes}
            onChange={(event) => onChange('notes', event.target.value)}
          />
        </label>
      </fieldset>

      <fieldset>
        <legend>3. Your contact details</legend>

        <div className="grid three">
          <TextField
            id="buyerName"
            label="Name"
            placeholder="Your name"
            maxLength={60}
            value={form.buyerName}
            onChange={onChange}
          />
          <TextField
            id="buyerCompany"
            label="Company"
            placeholder="Company name"
            maxLength={80}
            value={form.buyerCompany}
            onChange={onChange}
          />
          <TextField
            id="buyerEmail"
            label="Email"
            type="email"
            placeholder="you@company.com"
            maxLength={90}
            value={form.buyerEmail}
            onChange={onChange}
          />
        </div>
      </fieldset>

      <p className="form-foot">
        Nothing leaves this page. The text beside the form is generated locally in your browser - you send it
        yourself, to whomever you choose. <a href="#reset" onClick={(event) => { event.preventDefault(); onReset(); }}>Clear the form</a>
      </p>
    </form>
  );
}
