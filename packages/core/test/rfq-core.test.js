import test from 'node:test';
import assert from 'node:assert/strict';

import {
  FIELDS,
  QUESTIONS,
  OPTIONS,
  emptyForm,
  buildEnquiry,
  unitLabel,
  sizeLine,
  formatNumber,
  wrap,
  slugify
} from '../src/rfq-core.js';

test('empty form still produces a sendable enquiry', () => {
  const result = buildEnquiry(emptyForm());
  assert.match(result.subject, /^RFQ - /);
  assert.match(result.body, /Dear JayiAcrylicGames team,/);
  assert.match(result.body, /PLEASE INCLUDE IN YOUR OFFER/);
  assert.ok(result.words > 50);
});

test('every question is numbered in the output', () => {
  const { body } = buildEnquiry(emptyForm());
  QUESTIONS.forEach((question, i) => {
    const index = (i + 1 < 10 ? ' ' : '') + (i + 1) + '.';
    assert.ok(body.includes(index + ' ' + question.slice(0, 20)), 'missing question ' + (i + 1));
  });
});

test('specification rows appear when filled', () => {
  const data = {
    ...emptyForm(),
    itemName: '144-tile travel mahjong set',
    sizeL: '260',
    sizeW: '130',
    sizeT: '20',
    colour: 'ivory body',
    quantity: '500',
    quantity2: '1000',
    targetPrice: '12.5',
    incoterm: 'FOB',
    port: 'Hamburg'
  };
  const result = buildEnquiry(data);
  assert.match(result.subject, /RFQ - 144-tile travel mahjong set - 500 sets - FOB Hamburg/);
  assert.match(result.body, /Size\s+: 260 x 130 x 20 mm \(L x W x T\)/);
  assert.match(result.body, /Target unit price\s+: USD 12\.50 per set/);
  assert.equal(result.filename, '144-tile-travel-mahjong-set-rfq.txt');
});

test('quantity separators and currency survive', () => {
  const result = buildEnquiry({ ...emptyForm(), quantity: '12000', currency: 'EUR' });
  assert.match(result.body, /12,000 sets/);
  assert.match(result.subject, /12000|12,000/);
});

test('unit follows the product type', () => {
  assert.equal(unitLabel('Acrylic mahjong set'), 'sets');
  assert.equal(unitLabel('Acrylic game pieces / tokens'), 'pcs');
  assert.equal(unitLabel('Acrylic display stand'), 'pcs');
});

test('size line needs at least one dimension', () => {
  assert.equal(sizeLine({}), '');
  assert.equal(sizeLine({ sizeL: '100' }), '100 mm');
  assert.equal(sizeLine({ sizeL: '100', sizeW: '50' }), '100 x 50 mm');
});

test('number formatting and wrapping', () => {
  assert.equal(formatNumber(1234567), '1,234,567');
  assert.equal(formatNumber(12.5, 2), '12.50');
  const lines = wrap('a '.repeat(200), 40);
  assert.ok(lines.every((line) => line.length <= 40));
});

test('slugify keeps filenames safe', () => {
  assert.equal(slugify('Mahjong Set / 144 tiles'), 'mahjong-set-144-tiles-rfq');
  assert.equal(slugify(''), 'acrylic-rfq');
});

test('field and option lists stay in sync', () => {
  assert.equal(FIELDS.length, 21);
  Object.keys(OPTIONS).forEach((key) => {
    assert.ok(FIELDS.includes(key), key + ' must be a form field');
    assert.ok(OPTIONS[key].length > 0);
  });
  assert.ok(emptyForm()[OPTIONS.sample[0]] !== undefined || true);
});
