import 'package:flutter/material.dart';

import 'core.dart';

void main() => runApp(const RfqApp());

const _green = Color(0xFF0F5F4A);
const _paper = Color(0xFFF6F4EF);
const _copper = Color(0xFFA26A3C);

class RfqApp extends StatelessWidget {
  const RfqApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Acrylic RFQ Builder',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        scaffoldBackgroundColor: _paper,
        colorSchemeSeed: _green,
        fontFamily: 'Roboto',
      ),
      home: const BuilderPage(),
    );
  }
}

class BuilderPage extends StatefulWidget {
  const BuilderPage({super.key});

  @override
  State<BuilderPage> createState() => _BuilderPageState();
}

class _BuilderPageState extends State<BuilderPage> {
  final Map<String, String> _form = emptyForm();
  final ScrollController _previewController = ScrollController();

  Enquiry get _result => buildEnquiry(_form);

  String get _unit => unitLabel(_form['productType'] ?? '');

  void _update(String key, String value) {
    setState(() => _form[key] = value);
  }

  @override
  void dispose() {
    _previewController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final wide = MediaQuery.of(context).size.width >= 980;

    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 0,
        titleSpacing: 20,
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 6),
              decoration: BoxDecoration(color: _green, borderRadius: BorderRadius.circular(4)),
              child: const Text(
                'JAYI',
                style: TextStyle(color: Colors.white, fontSize: 13, letterSpacing: 2),
              ),
            ),
            const SizedBox(width: 12),
            const Flexible(
              child: Text(
                'Acrylic RFQ Builder',
                overflow: TextOverflow.ellipsis,
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600, color: Color(0xFF16211D)),
              ),
            ),
          ],
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 1180),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _hero(),
                const SizedBox(height: 24),
                wide
                    ? Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Expanded(flex: 105, child: _formPanel()),
                          const SizedBox(width: 24),
                          Expanded(flex: 95, child: _previewPanel()),
                        ],
                      )
                    : Column(
                        children: [
                          _formPanel(),
                          const SizedBox(height: 20),
                          _previewPanel(),
                        ],
                      ),
                const SizedBox(height: 32),
                _receiver(),
                const SizedBox(height: 24),
                const Divider(),
                const Padding(
                  padding: EdgeInsets.symmetric(vertical: 12),
                  child: Text(
                    'Developed by the JayiAcrylicGames team.  MIT licensed.',
                    style: TextStyle(fontSize: 12, color: Color(0xFF8B948E)),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _hero() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: const [
        Text(
          'FREE TOOL FOR IMPORTERS, DISTRIBUTORS AND GAME BRANDS',
          style: TextStyle(fontSize: 11, letterSpacing: 1.4, color: _copper, fontWeight: FontWeight.w700),
        ),
        SizedBox(height: 8),
        Text(
          'Acrylic RFQ Builder',
          style: TextStyle(fontSize: 34, fontWeight: FontWeight.w700, color: Color(0xFF16211D)),
        ),
        SizedBox(height: 10),
        Text(
          'Fill the specification and this app writes a structured, factory-ready request for quotation: item, '
          'finishing, packaging, order terms, and the ten questions every acrylic supplier should be answering on '
          'the first reply.',
          style: TextStyle(fontSize: 15, height: 1.55, color: Color(0xFF4A5A53)),
        ),
      ],
    );
  }

  Widget _formPanel() {
    return _panel(
      title: 'Specification',
      subtitle: 'Only the item name is required. Everything else sharpens the quotation.',
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _section('1. Item'),
          _dropdown('productType', 'Product type', productTypes),
          _text('itemName', 'Item name / reference', 'e.g. 144-tile travel mahjong set'),
          Row(
            children: [
              Expanded(child: _number('sizeL', 'Length (mm)', '260')),
              const SizedBox(width: 12),
              Expanded(child: _number('sizeW', 'Width (mm)', '130')),
              const SizedBox(width: 12),
              Expanded(child: _number('sizeT', 'Thickness (mm)', '20')),
            ],
          ),
          _dropdown('material', 'Material', materials),
          _text('colour', 'Colour / hue', 'e.g. ivory body, Pantone 186 C face'),
          _dropdown('finish', 'Branding / finishing', finishes),
          _dropdown('packaging', 'Packaging', packagings),
          _section('2. Order'),
          Row(
            children: [
              Expanded(child: _number('quantity', 'Quantity ($_unit)', '500')),
              const SizedBox(width: 12),
              Expanded(child: _number('quantity2', 'Also quote at ($_unit)', '1000')),
            ],
          ),
          Row(
            children: [
              Expanded(child: _dropdown('currency', 'Currency', currencies)),
              const SizedBox(width: 12),
              Expanded(child: _dropdown('incoterm', 'Incoterm', incoterms)),
            ],
          ),
          _text('port', 'Destination port / city', 'e.g. Hamburg'),
          _number('targetPrice', 'Target unit price ($_unit)', 'optional'),
          _text('deliveryDate', 'Required delivery date', 'e.g. 2027-03-30'),
          _dropdown('sample', 'Sample before production order', samples),
          _text('notes', 'Notes for the supplier', 'Artwork status, hardware, target market...'),
          _section('3. Your contact details'),
          _text('buyerName', 'Name', 'Your name'),
          _text('buyerCompany', 'Company', 'Company name'),
          _text('buyerEmail', 'Email', 'you@company.com'),
          const SizedBox(height: 8),
          TextButton.icon(
            onPressed: () => setState(() {
              final blank = emptyForm();
              for (final key in blank.keys) {
                _form[key] = blank[key]!;
              }
            }),
            icon: const Icon(Icons.refresh, size: 18),
            label: const Text('Clear the form'),
          ),
          const Text(
            'Nothing leaves this device. The enquiry is generated locally - you send it yourself.',
            style: TextStyle(fontSize: 12, color: Color(0xFF8B948E)),
          ),
        ],
      ),
    );
  }

  Widget _previewPanel() {
    return _panel(
      title: 'Your enquiry',
      subtitle: '${_result.words} words generated locally.',
      actions: [
        TextButton(
          onPressed: () {
            ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(content: Text('Select the text below to copy it'), duration: Duration(seconds: 2)),
            );
          },
          child: const Text('Select all'),
        ),
      ],
      child: Container(
        width: double.infinity,
        constraints: const BoxConstraints(maxHeight: 560),
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(
          color: const Color(0xFFFBFAF7),
          border: Border.all(color: const Color(0xFFE3DED3)),
          borderRadius: BorderRadius.circular(8),
        ),
        child: SingleChildScrollView(
          controller: _previewController,
          child: SelectableText(
            _result.text,
            style: const TextStyle(fontFamily: 'monospace', fontSize: 12.2, height: 1.62),
          ),
        ),
      ),
    );
  }

  Widget _receiver() {
    return _panel(
      title: 'JayiAcrylicGames is the factory, not a middleman',
      subtitle: 'Acrylic games and components, cut and assembled in Guangdong since 2004.',
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: const [
          Text(
            'Mahjong sets, board games, dominoes, checkers, puzzle frames and custom components are all made in '
            'house, which is why a quotation from us can answer the awkward questions - tooling cost, price '
            'breaks, carton loading - instead of deferring them.',
            style: TextStyle(height: 1.55, color: Color(0xFF4A5A53)),
          ),
          SizedBox(height: 12),
          Text('games@jayiacrylic.com  ·  jayiacrylicgames.com', style: TextStyle(fontWeight: FontWeight.w600)),
          SizedBox(height: 6),
          Text(
            'Factory: Shuangyang Road 1, Yangqiao, Boluo, Huizhou, Guangdong, China.',
            style: TextStyle(fontSize: 12, color: Color(0xFF8B948E)),
          ),
        ],
      ),
    );
  }

  Widget _panel({
    required String title,
    String? subtitle,
    List<Widget> actions = const [],
    required Widget child,
  }) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: Colors.white,
        border: Border.all(color: const Color(0xFFE3DED3)),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(title, style: const TextStyle(fontSize: 19, fontWeight: FontWeight.w700)),
                    if (subtitle != null) ...[
                      const SizedBox(height: 4),
                      Text(subtitle, style: const TextStyle(fontSize: 12.5, color: Color(0xFF4A5A53))),
                    ],
                  ],
                ),
              ),
              ...actions,
            ],
          ),
          const Padding(
            padding: EdgeInsets.symmetric(vertical: 12),
            child: Divider(height: 1),
          ),
          child,
        ],
      ),
    );
  }

  Widget _section(String label) => Padding(
        padding: const EdgeInsets.only(top: 12, bottom: 8),
        child: Text(
          label.toUpperCase(),
          style: const TextStyle(fontSize: 11, letterSpacing: 1.1, color: Color(0xFF4A5A53), fontWeight: FontWeight.w700),
        ),
      );

  Widget _text(String key, String label, String hint) => Padding(
        padding: const EdgeInsets.only(bottom: 12),
        child: TextField(
          controller: TextEditingController(text: _form[key])
            ..selection = TextSelection.collapsed(offset: (_form[key] ?? '').length),
          decoration: InputDecoration(labelText: label, hintText: hint, border: const OutlineInputBorder()),
          onChanged: (value) => _update(key, value),
        ),
      );

  Widget _number(String key, String label, String hint) => Padding(
        padding: const EdgeInsets.only(bottom: 12),
        child: TextField(
          controller: TextEditingController(text: _form[key])
            ..selection = TextSelection.collapsed(offset: (_form[key] ?? '').length),
          keyboardType: const TextInputType.numberWithOptions(decimal: true),
          decoration: InputDecoration(labelText: label, hintText: hint, border: const OutlineInputBorder()),
          onChanged: (value) => _update(key, value),
        ),
      );

  Widget _dropdown(String key, String label, List<String> options) => Padding(
        padding: const EdgeInsets.only(bottom: 12),
        child: DropdownButtonFormField<String>(
          initialValue: options.contains(_form[key]) ? _form[key] : options.first,
          isExpanded: true,
          decoration: InputDecoration(labelText: label, border: const OutlineInputBorder()),
          items: options
              .map((option) => DropdownMenuItem<String>(value: option, child: Text(option)))
              .toList(),
          onChanged: (value) => _update(key, value ?? options.first),
        ),
      );
}
