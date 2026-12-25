/*!
 * Acrylic RFQ Builder - enquiry generator
 * Turns a partly filled specification into a structured, factory-ready RFQ.
 * MIT licensed. Developed by the JayiAcrylicGames team.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.RfqBuilder = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var FIELDS = [
    'productType', 'itemName', 'sizeL', 'sizeW', 'sizeT', 'material', 'colour', 'finish',
    'packaging', 'quantity', 'quantity2', 'currency', 'incoterm', 'port', 'targetPrice',
    'deliveryDate', 'sample', 'notes', 'buyerName', 'buyerCompany', 'buyerEmail'
  ];

  var LABEL_WIDTH = 19;

  var QUESTIONS = [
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

  function clean(value) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  }

  function positiveNumber(value) {
    var n = parseFloat(clean(value));
    return isFinite(n) && n > 0 ? n : null;
  }

  function formatNumber(n, decimals) {
    if (n == null) return '';
    var fixed = decimals ? Number(n).toFixed(decimals) : String(Number(n));
    var parts = fixed.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function unitLabel(productType) {
    var t = clean(productType).toLowerCase();
    if (/piece|token|component|stand|frame|domino|checker/.test(t)) return 'pcs';
    return 'sets';
  }

  function sizeLine(d) {
    var l = positiveNumber(d.sizeL);
    var w = positiveNumber(d.sizeW);
    var t = positiveNumber(d.sizeT);
    var parts = [];
    if (l) parts.push(formatNumber(l, l % 1 ? 1 : 0));
    if (w) parts.push(formatNumber(w, w % 1 ? 1 : 0));
    if (t) parts.push(formatNumber(t, t % 1 ? 1 : 0));
    if (!parts.length) return '';
    return parts.join(' x ') + ' mm' + (parts.length === 3 ? ' (L x W x T)' : '');
  }

  function row(label, value) {
    if (!clean(value)) return null;
    var spaces = Math.max(1, LABEL_WIDTH - label.length + 1);
    return label + new Array(spaces + 1).join(' ') + ': ' + clean(value);
  }

  function buildEnquiry(data) {
    var d = data || {};
    var unit = unitLabel(d.productType);
    var itemName = clean(d.itemName);
    var productType = clean(d.productType);
    var heading = itemName || productType || 'acrylic item';
    var qtyMain = positiveNumber(d.quantity);
    var qtySecond = positiveNumber(d.quantity2);
    var currency = clean(d.currency) || 'USD';
    var price = positiveNumber(d.targetPrice);
    var incoterm = clean(d.incoterm);
    var port = clean(d.port);

    /* ------------------------------------------------------------- subject */

    var subjectParts = ['RFQ - ' + heading];
    if (qtyMain) subjectParts.push(formatNumber(qtyMain) + ' ' + unit);
    if (incoterm) subjectParts.push(incoterm + (port ? ' ' + port : ''));
    var subject = subjectParts.join(' - ');

    /* ---------------------------------------------------------------- body */

    var lines = [];
    lines.push('Dear JayiAcrylicGames team,');
    lines.push('');
    lines.push('We would like to request a quotation for the item below. Please treat this as a formal');
    lines.push('enquiry, and ask about anything that is unclear before costing.');
    lines.push('');

    var spec = [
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
      lines.push.apply(lines, spec);
      lines.push('');
    }

    var order = [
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
      lines.push.apply(lines, order);
      lines.push('');
    }

    if (clean(d.notes)) {
      lines.push('NOTES');
      lines.push('-'.repeat(5));
      var notes = clean(d.notes);
      lines.push.apply(lines, wrap(notes, 84));
      lines.push('');
    }

    lines.push('PLEASE INCLUDE IN YOUR OFFER');
    lines.push('-'.repeat(27));
    QUESTIONS.forEach(function (q, i) {
      var index = (i + 1 < 10 ? ' ' : '') + (i + 1) + '. ';
      var wrapped = wrap(q, 84 - index.length);
      lines.push(index + wrapped[0]);
      for (var k = 1; k < wrapped.length; k += 1) {
        lines.push(new Array(index.length + 1).join(' ') + wrapped[k]);
      }
    });
    lines.push('');
    lines.push('We are happy to sign an NDA before drawings are exchanged.');
    lines.push('');

    var contact = [
      row('Name', clean(d.buyerName)),
      row('Company', clean(d.buyerCompany)),
      row('Email', clean(d.buyerEmail))
    ].filter(Boolean);

    if (contact.length) {
      lines.push('CONTACT');
      lines.push('-'.repeat(7));
      lines.push.apply(lines, contact);
      lines.push('');
    }

    lines.push('Please reply to the contact above.');
    lines.push('');
    lines.push('Best regards,' + (clean(d.buyerName) ? ' ' + clean(d.buyerName) : ''));

    var body = lines.join('\n');
    return {
      subject: subject,
      body: body,
      text: 'Subject: ' + subject + '\n\n' + body,
      words: ('Subject: ' + subject + ' ' + body).split(/\s+/).filter(Boolean).length
    };
  }

  /* greedy word wrap, used for the long lines */
  function wrap(text, width) {
    var words = clean(text).split(' ');
    var output = [];
    var current = '';
    for (var i = 0; i < words.length; i += 1) {
      var candidate = current ? current + ' ' + words[i] : words[i];
      if (candidate.length > width && current) {
        output.push(current);
        current = words[i];
      } else {
        current = candidate;
      }
    }
    if (current) output.push(current);
    return output.length ? output : [''];
  }

  /* ------------------------------------------------------------ DOM glue */

  function readForm(form) {
    var data = {};
    FIELDS.forEach(function (id) {
      var el = form.querySelector('#' + id);
      data[id] = el ? el.value : '';
    });
    return data;
  }

  function init() {
    if (typeof document === 'undefined') return;
    var form = document.getElementById('rfq-form');
    var output = document.getElementById('output');
    var note = document.getElementById('previewNote');
    var copyBtn = document.getElementById('copyBtn');
    var downloadBtn = document.getElementById('downloadBtn');
    var priceUnit = document.getElementById('priceUnit');
    var currencySelect = document.getElementById('currency');
    if (!form || !output) return;

    var state = { text: '' };

    function render() {
      var result = buildEnquiry(readForm(form));
      state.text = result.text;
      output.textContent = result.text;
      if (note) {
        note.textContent = result.words + ' words generated locally. Edit anything before you send it.';
      }
      if (priceUnit && currencySelect) priceUnit.textContent = currencySelect.value;
    }

    form.addEventListener('input', render);
    form.addEventListener('change', render);

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var done = function () {
          var original = copyBtn.textContent;
          copyBtn.textContent = 'Copied';
          window.setTimeout(function () { copyBtn.textContent = original; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(state.text).then(done, function () { fallbackCopy(state.text, done); });
        } else {
          fallbackCopy(state.text, done);
        }
      });
    }

    if (downloadBtn) {
      downloadBtn.addEventListener('click', function () {
        var blob = new Blob([state.text], { type: 'text/plain;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        var slug = clean(readForm(form).itemName) || 'acrylic-rfq';
        a.href = url;
        a.download = slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-rfq.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
      });
    }

    render();
  }

  function fallbackCopy(text, done) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', 'readonly');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); done(); } catch (err) { /* clipboard blocked */ }
    document.body.removeChild(area);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  return {
    FIELDS: FIELDS,
    QUESTIONS: QUESTIONS,
    buildEnquiry: buildEnquiry,
    unitLabel: unitLabel,
    sizeLine: sizeLine,
    formatNumber: formatNumber,
    wrap: wrap
  };
});
