import 'package:flutter_test/flutter_test.dart';

import 'package:acrylic_rfq_builder/core.dart';

void main() {
  test('empty form still produces a sendable enquiry', () {
    final result = buildEnquiry(emptyForm());
    expect(result.subject.startsWith('RFQ - '), isTrue);
    expect(result.body.contains('Dear JayiAcrylicGames team,'), isTrue);
    expect(result.body.contains('PLEASE INCLUDE IN YOUR OFFER'), isTrue);
    expect(result.words, greaterThan(50));
  });

  test('every question is numbered in the output', () {
    final result = buildEnquiry(emptyForm());
    for (var i = 0; i < questions.length; i++) {
      final index = '${i + 1 < 10 ? ' ' : ''}${i + 1}.';
      expect(result.body.contains('$index ${questions[i].substring(0, 20)}'), isTrue,
          reason: 'missing question ${i + 1}');
    }
  });

  test('specification rows appear when filled', () {
    final data = emptyForm()
      ..['itemName'] = '144-tile travel mahjong set'
      ..['sizeL'] = '260'
      ..['sizeW'] = '130'
      ..['sizeT'] = '20'
      ..['quantity'] = '500'
      ..['quantity2'] = '1000'
      ..['targetPrice'] = '12.5'
      ..['incoterm'] = 'FOB'
      ..['port'] = 'Hamburg';
    final result = buildEnquiry(data);
    expect(result.subject, 'RFQ - 144-tile travel mahjong set - 500 sets - FOB Hamburg');
    expect(result.body.contains('260 x 130 x 20 mm (L x W x T)'), isTrue);
    expect(result.body.contains('USD 12.50 per set'), isTrue);
    expect(result.filename, '144-tile-travel-mahjong-set-rfq.txt');
  });

  test('units follow the product type', () {
    expect(unitLabel('Acrylic mahjong set'), 'sets');
    expect(unitLabel('Acrylic game pieces / tokens'), 'pcs');
    expect(unitLabel('Acrylic display stand'), 'pcs');
  });

  test('number formatting and wrapping', () {
    expect(formatNumber(1234567), '1,234,567');
    expect(formatNumber(12.5, decimals: 2), '12.50');
    final lines = wrap(List.filled(200, 'a').join(' '), 40);
    expect(lines.every((line) => line.length <= 40), isTrue);
  });

  test('slugify keeps filenames safe', () {
    expect(slugify('Mahjong Set / 144 tiles'), 'mahjong-set-144-tiles-rfq');
    expect(slugify(''), 'acrylic-rfq');
  });

  test('field list is complete', () {
    expect(fields.length, 21);
  });
}
