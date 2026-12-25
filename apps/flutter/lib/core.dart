/// Enquiry core for the Flutter build of the Acrylic RFQ Builder.
///
/// This is a line-for-line port of packages/core/src/rfq-core.js, so every
/// front end in this repository produces the same document for the same input.
library;

const int labelWidth = 19;
const int wrapWidth = 84;

const List<String> questions = [
  'Unit price at the quantities above, and the price break between them',
  'Tooling, plate or setup cost, if any, and whether it is a one-off charge',
  'MOQ for exactly this specification',
  'Sample cost and sample lead time',
  'Production lead time after sample approval, in working days',
  'Carton size, units per carton, gross weight and CBM per carton',
  'Loading quantity for a 20GP and for a 40HQ container',
  'Packaging options, and the print setup cost for each option',
  'Payment terms, and the documents supplied with the shipment',
  'Material certificates or test reports available for this specification',
];

const List<String> productTypes = [
  'Acrylic mahjong set',
  'Acrylic board game',
  'Acrylic game pieces / tokens',
  'Acrylic puzzle frame',
  'Acrylic display stand',
  'Custom acrylic component',
];

const List<String> materials = [
  'Cast acrylic (PMMA)',
  'Extruded acrylic (PMMA)',
  'Cast acrylic, clear body with colour core',
  'Acrylic with PETG parts',
  'Not decided - please advise',
];

const List<String> finishes = [
  'Laser engraved logo',
  'Laser engraved + polished edges',
  'UV full-colour print',
  'Screen print, solid colour',
  'Engraving plus UV print',
  'Inlay / foil accent',
  'Plain, no branding',
];

const List<String> packagings = [
  'Poly bag, bulk carton',
  'Printed retail box',
  'Printed retail box + sleeve',
  'Rigid gift box with foam insert',
  'Marketplace-ready packaging with barcode',
  'Not decided - please advise',
];

const List<String> currencies = ['USD', 'EUR', 'GBP', 'AUD'];
const List<String> incoterms = ['FOB', 'EXW', 'CIF', 'CFR', 'DAP', 'DDP'];
const List<String> samples = [
  'Yes - physical pre-production sample',
  'Yes - 3D render first, then sample',
  'No - proceed against the drawing',
];

const List<String> fields = [
  'productType', 'itemName', 'sizeL', 'sizeW', 'sizeT', 'material', 'colour', 'finish',
  'packaging', 'quantity', 'quantity2', 'currency', 'incoterm', 'port', 'targetPrice',
  'deliveryDate', 'sample', 'notes', 'buyerName', 'buyerCompany', 'buyerEmail',
];

/// A generated enquiry, ready to copy or save.
class Enquiry {
  const Enquiry({
    required this.subject,
    required this.body,
    required this.text,
    required this.words,
    required this.filename,
  });

  final String subject;
  final String body;
  final String text;
  final int words;
  final String filename;
}

/// An empty form, matching the defaults of the web builds.
Map<String, String> emptyForm() => {
      'productType': productTypes.first,
      'itemName': '',
      'sizeL': '',
      'sizeW': '',
      'sizeT': '',
      'material': materials.first,
      'colour': '',
      'finish': finishes.first,
      'packaging': packagings.first,
      'quantity': '',
      'quantity2': '',
      'currency': currencies.first,
      'incoterm': incoterms.first,
      'port': '',
      'targetPrice': '',
      'deliveryDate': '',
      'sample': samples.first,
      'notes': '',
      'buyerName': '',
      'buyerCompany': '',
      'buyerEmail': '',
    };

String clean(Object? value) =>
    (value == null ? '' : value.toString()).replaceAll(RegExp(r'\s+'), ' ').trim();

double? positiveNumber(Object? value) {
  final n = double.tryParse(clean(value));
  return n != null && n > 0 ? n : null;
}

String formatNumber(num? n, {int? decimals}) {
  if (n == null) return '';
  String fixed;
  if (decimals != null) {
    fixed = n.toDouble().toStringAsFixed(decimals);
  } else if (n is int || n == n.roundToDouble()) {
    fixed = n.toInt().toString();
  } else {
    fixed = n.toString();
  }
  final parts = fixed.split('.');
  final buffer = StringBuffer();
  final digits = parts[0];
  for (var i = 0; i < digits.length; i++) {
    final remaining = digits.length - i;
    buffer.write(digits[i]);
    if (remaining > 1 && remaining % 3 == 1 && digits[i] != '-') buffer.write(',');
  }
  return parts.length > 1 ? '${buffer.toString()}.${parts[1]}' : buffer.toString();
}

String unitLabel(String productType) {
  final t = clean(productType).toLowerCase();
  final pieceLike = RegExp(r'piece|token|component|stand|frame|domino|checker').hasMatch(t);
  return pieceLike ? 'pcs' : 'sets';
}

String sizeLine(Map<String, String> data) {
  final l = positiveNumber(data['sizeL']);
  final w = positiveNumber(data['sizeW']);
  final t = positiveNumber(data['sizeT']);
  final parts = <String>[];
  if (l != null) parts.add(formatNumber(l, decimals: l == l.roundToDouble() ? 0 : 1));
  if (w != null) parts.add(formatNumber(w, decimals: w == w.roundToDouble() ? 0 : 1));
  if (t != null) parts.add(formatNumber(t, decimals: t == t.roundToDouble() ? 0 : 1));
  if (parts.isEmpty) return '';
  final suffix = parts.length == 3 ? ' (L x W x T)' : '';
  return '${parts.join(' x ')} mm$suffix';
}

String? row(String label, String value) {
  if (clean(value).isEmpty) return null;
  final spaces = (labelWidth - label.length + 1) < 1 ? 1 : labelWidth - label.length + 1;
  return '$label${' ' * spaces}: ${clean(value)}';
}

List<String> wrap(String text, [int width = wrapWidth]) {
  final words = clean(text).split(' ').where((w) => w.isNotEmpty).toList();
  final output = <String>[];
  var current = '';
  for (final word in words) {
    final candidate = current.isEmpty ? word : '$current $word';
    if (candidate.length > width && current.isNotEmpty) {
      output.add(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current.isNotEmpty) output.add(current);
  return output.isEmpty ? [''] : output;
}

String slugify(String value) {
  final base = clean(value)
      .toLowerCase()
      .replaceAll(RegExp(r'[^a-z0-9]+'), '-')
      .replaceAll(RegExp(r'^-+|-+$'), '');
  return base.isEmpty ? 'acrylic-rfq' : '$base-rfq';
}

/// Turn a partly filled specification into a structured, factory-ready enquiry.
Enquiry buildEnquiry(Map<String, String> data) {
  final unit = unitLabel(data['productType'] ?? '');
  final itemName = clean(data['itemName']);
  final productType = clean(data['productType']);
  final heading = itemName.isNotEmpty ? itemName : (productType.isNotEmpty ? productType : 'acrylic item');
  final qtyMain = positiveNumber(data['quantity']);
  final qtySecond = positiveNumber(data['quantity2']);
  final currency = clean(data['currency']).isEmpty ? 'USD' : clean(data['currency']);
  final price = positiveNumber(data['targetPrice']);
  final incoterm = clean(data['incoterm']);
  final port = clean(data['port']);

  final subjectParts = <String>['RFQ - $heading'];
  if (qtyMain != null) subjectParts.add('${formatNumber(qtyMain)} $unit');
  if (incoterm.isNotEmpty) subjectParts.add(port.isEmpty ? incoterm : '$incoterm $port');
  final subject = subjectParts.join(' - ');

  final lines = <String>[
    'Dear JayiAcrylicGames team,',
    '',
    'We would like to request a quotation for the item below. Please treat this as a formal',
    'enquiry, and ask about anything that is unclear before costing.',
    '',
  ];

  final spec = <String?>[
    row('Product type', productType),
    row('Item', itemName),
    row('Size', sizeLine(data)),
    row('Material', clean(data['material'])),
    row('Colour', clean(data['colour'])),
    row('Decoration', clean(data['finish'])),
    row('Packaging', clean(data['packaging'])),
  ].whereType<String>().toList();

  if (spec.isNotEmpty) {
    lines
      ..add('SPECIFICATION')
      ..add('-' * 13)
      ..addAll(spec)
      ..add('');
  }

  final order = <String?>[
    row('Quantity', qtyMain != null ? '${formatNumber(qtyMain)} $unit' : ''),
    row('Also quote at', qtySecond != null ? '${formatNumber(qtySecond)} $unit' : ''),
    row('Incoterm', incoterm),
    row('Destination', port),
    row(
      'Target unit price',
      price != null
          ? '$currency ${formatNumber(price, decimals: 2)} per ${unit.replaceAll(RegExp(r's$'), '')}'
          : '',
    ),
    row('Required delivery', clean(data['deliveryDate'])),
    row('Sample', clean(data['sample'])),
  ].whereType<String>().toList();

  if (order.isNotEmpty) {
    lines
      ..add('ORDER')
      ..add('-' * 5)
      ..addAll(order)
      ..add('');
  }

  if (clean(data['notes']).isNotEmpty) {
    lines
      ..add('NOTES')
      ..add('-' * 5)
      ..addAll(wrap(data['notes'] ?? ''))
      ..add('');
  }

  lines
    ..add('PLEASE INCLUDE IN YOUR OFFER')
    ..add('-' * 27);
  for (var i = 0; i < questions.length; i++) {
    final index = '${i + 1 < 10 ? ' ' : ''}${i + 1}. ';
    final wrapped = wrap(questions[i], wrapWidth - index.length);
    lines.add('$index${wrapped.first}');
    for (var k = 1; k < wrapped.length; k++) {
      lines.add('${' ' * index.length}${wrapped[k]}');
    }
  }
  lines
    ..add('')
    ..add('We are happy to sign an NDA before drawings are exchanged.')
    ..add('');

  final contact = <String?>[
    row('Name', clean(data['buyerName'])),
    row('Company', clean(data['buyerCompany'])),
    row('Email', clean(data['buyerEmail'])),
  ].whereType<String>().toList();

  if (contact.isNotEmpty) {
    lines
      ..add('CONTACT')
      ..add('-' * 7)
      ..addAll(contact)
      ..add('');
  }

  final buyer = clean(data['buyerName']);
  lines
    ..add('Please reply to the contact above.')
    ..add('')
    ..add(buyer.isEmpty ? 'Best regards,' : 'Best regards, $buyer');

  final body = lines.join('\n');
  final text = 'Subject: $subject\n\n$body';
  return Enquiry(
    subject: subject,
    body: body,
    text: text,
    words: text.split(RegExp(r'\s+')).where((w) => w.isNotEmpty).length,
    filename: '${slugify(itemName)}.txt',
  );
}
