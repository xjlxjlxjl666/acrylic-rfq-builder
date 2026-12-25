/*!
 * @jayi/rfq-core - Acrylic RFQ Builder enquiry generator
 * One calculation core, six front ends (vanilla web, React, Vue 2, Vue 3, Flutter, Windows desktop).
 * MIT licensed. Developed by the JayiAcrylicGames team.
 */

/** Every field the builder understands, in form order. */
export const FIELDS = [
  'productType', 'itemName', 'sizeL', 'sizeW', 'sizeT', 'material', 'colour', 'finish',
  'packaging', 'quantity', 'quantity2', 'currency', 'incoterm', 'port', 'targetPrice',
  'deliveryDate', 'sample', 'notes', 'buyerName', 'buyerCompany', 'buyerEmail'
];

/** Label column width inside the generated text block. */
export const LABEL_WIDTH = 19;

/** Body wrap width, in characters. */
export const WRAP_WIDTH = 84;

/** The ten answers every supplier should send back on the first reply. */
export const QUESTIONS = [
  'Unit price at the quantities above, and the price break between them',
  'Tooling, plate or setup cost, if any, and whether it is a one-off charge',
  'MOQ for exactly this specification',
  'Sample cost and sample lead time',
  'Production lead time after sample approval, in working days',
  'Carton size, units per carton, gross weight and CBM per carton',
  'Loading quantity for a 20GP and for a 40HQ container',
  'Packaging options, and the print setup cost for each option',
  'Payment terms, and the documents supplied with the shipment',
  'Material certificates or test reports available for this specification'
];

/** Select options, kept in the core so every front end renders the same list. */
export const OPTIONS = {
  productType: [
    'Acrylic mahjong set',
    'Acrylic board game',
    'Acrylic game pieces / tokens',
    'Acrylic puzzle frame',
    'Acrylic display stand',
    'Custom acrylic component'
  ],
  material: [
    'Cast acrylic (PMMA)',
    'Extruded acrylic (PMMA)',
    'Cast acrylic, clear body with colour core',
    'Acrylic with PETG parts',
    'Not decided - please advise'
  ],
  finish: [
    'Laser engraved logo',
    'Laser engraved + polished edges',
    'UV full-colour print',
    'Screen print, solid colour',
    'Engraving plus UV print',
    'Inlay / foil accent',
    'Plain, no branding'
  ],
  packaging: [
    'Poly bag, bulk carton',
    'Printed retail box',
    'Printed retail box + sleeve',
    'Rigid gift box with foam insert',
    'Marketplace-ready packaging with barcode',
    'Not decided - please advise'
  ],
  currency: ['USD', 'EUR', 'GBP', 'AUD'],
  incoterm: ['FOB', 'EXW', 'CIF', 'CFR', 'DAP', 'DDP'],
  sample: [
    'Yes - physical pre-production sample',
    'Yes - 3D render first, then sample',
    'No - proceed against the drawing'
  ]
};

/** A blank form, with the same defaults the web build ships with. */
export function emptyForm() {
  return {
    productType: OPTIONS.productType[0],
    itemName: '',
    sizeL: '',
    sizeW: '',
    sizeT: '',
    material: OPTIONS.material[0],
    colour: '',
    finish: OPTIONS.finish[0],
    packaging: OPTIONS.packaging[0],
    quantity: '',
    quantity2: '',
    currency: OPTIONS.currency[0],
    incoterm: OPTIONS.incoterm[0],
    port: '',
    targetPrice: '',
    deliveryDate: '',
    sample: OPTIONS.sample[0],
    notes: '',
    buyerName: '',
    buyerCompany: '',
    buyerEmail: ''
  };
}

export function clean(value) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
}

export function positiveNumber(value) {
  const n = parseFloat(clean(value));
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function formatNumber(n, decimals) {
  if (n == null) return '';
  const fixed = decimals ? Number(n).toFixed(decimals) : String(Number(n));
  const parts = fixed.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

/** Prices per piece, sets per set - the unit follows the product type. */
export function unitLabel(productType) {
  const t = clean(productType).toLowerCase();
  if (/piece|token|component|stand|frame|domino|checker/.test(t)) return 'pcs';
  return 'sets';
}

export function sizeLine(data) {
  const l = positiveNumber(data.sizeL);
  const w = positiveNumber(data.sizeW);
  const t = positiveNumber(data.sizeT);
  const parts = [];
  if (l) parts.push(formatNumber(l, l % 1 ? 1 : 0));
  if (w) parts.push(formatNumber(w, w % 1 ? 1 : 0));
  if (t) parts.push(formatNumber(t, t % 1 ? 1 : 0));
  if (!parts.length) return '';
  return parts.join(' x ') + ' mm' + (parts.length === 3 ? ' (L x W x T)' : '');
}

export function row(label, value) {
  if (!clean(value)) return null;
  const spaces = Math.max(1, LABEL_WIDTH - label.length + 1);
  return label + ' '.repeat(spaces) + ': ' + clean(value);
}

/** Greedy word wrap, used for the long lines. */
export function wrap(text, width = WRAP_WIDTH) {
  const words = clean(text).split(' ').filter(Boolean);
  const output = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? current + ' ' + word : word;
    if (candidate.length > width && current) {
      output.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) output.push(current);
  return output.length ? output : [''];
}

/** File friendly name for the downloaded enquiry. */
export function slugify(value) {
  const base = clean(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base ? base + '-rfq' : 'acrylic-rfq';
}

/**
 * Turn a partly filled specification into a structured, factory-ready enquiry.
 * @param {object} data form values keyed by the names in FIELDS
 * @returns {{subject: string, body: string, text: string, words: number, filename: string}}
 */
export function buildEnquiry(data) {
  const d = data || {};
  const unit = unitLabel(d.productType);
  const itemName = clean(d.itemName);
  const productType = clean(d.productType);
  const heading = itemName || productType || 'acrylic item';
  const qtyMain = positiveNumber(d.quantity);
  const qtySecond = positiveNumber(d.quantity2);
  const currency = clean(d.currency) || 'USD';
  const price = positiveNumber(d.targetPrice);
  const incoterm = clean(d.incoterm);
  const port = clean(d.port);

  /* --------------------------------------------------------------- subject */

  const subjectParts = ['RFQ - ' + heading];
  if (qtyMain) subjectParts.push(formatNumber(qtyMain) + ' ' + unit);
  if (incoterm) subjectParts.push(incoterm + (port ? ' ' + port : ''));
  const subject = subjectParts.join(' - ');

  /* ------------------------------------------------------------------ body */

  const lines = [];
  lines.push('Dear JayiAcrylicGames team,');
  lines.push('');
  lines.push('We would like to request a quotation for the item below. Please treat this as a formal');
  lines.push('enquiry, and ask about anything that is unclear before costing.');
  lines.push('');

  const spec = [
    row('Product type', productType),
    row('Item', itemName),
    row('Size', sizeLine(d)),
    row('Material', clean(d.material)),
    row('Colour', clean(d.colour)),
    row('Decoration', clean(d.finish)),
    row('Packaging', clean(d.packaging))
  ].filter(Boolean);

  if (spec.length) {
    lines.push('SPECIFICATION');
    lines.push('-'.repeat(13));
    lines.push(...spec);
    lines.push('');
  }

  const order = [
    row('Quantity', qtyMain ? formatNumber(qtyMain) + ' ' + unit : ''),
    row('Also quote at', qtySecond ? formatNumber(qtySecond) + ' ' + unit : ''),
    row('Incoterm', incoterm),
    row('Destination', port),
    row('Target unit price', price ? currency + ' ' + formatNumber(price, 2) + ' per ' + unit.replace(/s$/, '') : ''),
    row('Required delivery', clean(d.deliveryDate)),
    row('Sample', clean(d.sample))
  ].filter(Boolean);

  if (order.length) {
    lines.push('ORDER');
    lines.push('-'.repeat(5));
    lines.push(...order);
    lines.push('');
  }

  if (clean(d.notes)) {
    lines.push('NOTES');
    lines.push('-'.repeat(5));
    lines.push(...wrap(d.notes));
    lines.push('');
  }

  lines.push('PLEASE INCLUDE IN YOUR OFFER');
  lines.push('-'.repeat(27));
  QUESTIONS.forEach((question, i) => {
    const index = (i + 1 < 10 ? ' ' : '') + (i + 1) + '. ';
    const wrapped = wrap(question, WRAP_WIDTH - index.length);
    lines.push(index + wrapped[0]);
    for (let k = 1; k < wrapped.length; k += 1) {
      lines.push(' '.repeat(index.length) + wrapped[k]);
    }
  });
  lines.push('');
  lines.push('We are happy to sign an NDA before drawings are exchanged.');
  lines.push('');

  const contact = [
    row('Name', clean(d.buyerName)),
    row('Company', clean(d.buyerCompany)),
    row('Email', clean(d.buyerEmail))
  ].filter(Boolean);

  if (contact.length) {
    lines.push('CONTACT');
    lines.push('-'.repeat(7));
    lines.push(...contact);
    lines.push('');
  }

  lines.push('Please reply to the contact above.');
  lines.push('');
  lines.push('Best regards,' + (clean(d.buyerName) ? ' ' + clean(d.buyerName) : ''));

  const body = lines.join('\n');
  return {
    subject,
    body,
    text: 'Subject: ' + subject + '\n\n' + body,
    words: ('Subject: ' + subject + ' ' + body).split(/\s+/).filter(Boolean).length,
    filename: slugify(itemName) + '.txt'
  };
}

export default {
  FIELDS,
  LABEL_WIDTH,
  WRAP_WIDTH,
  QUESTIONS,
  OPTIONS,
  emptyForm,
  clean,
  positiveNumber,
  formatNumber,
  unitLabel,
  sizeLine,
  row,
  wrap,
  slugify,
  buildEnquiry
};
