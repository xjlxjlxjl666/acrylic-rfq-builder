---
AIGC:
    Label: "1"
    ContentProducer: 001191440300708461136T1XGW3
    ProduceID: 6f1cd492ee60e1ee7cd9c395567b8227_daf1c097003b11f29b6352540072b1e8
    ReservedCode1: dd2FHPd+0FiLi+3gfpzCUmPHovIlPsPBO8WR+T8dIPBVFT6eGnMbecrwghfMeapOSB1981+Sa9HGm/E75TMFJBEJvNciCn/rDEf4Fr1NSHntN8KvDZYnlfBvFuKYLAGL4YDzREKiIdxi0bNLFOLUt9DIf/Fkd9pcgIFkUUq5gkH8ZupVg8LtDp0tu4A=
    ContentPropagator: 001191440300708461136T1XGW3
    PropagateID: 6f1cd492ee60e1ee7cd9c395567b8227_daf1c097003b11f29b6352540072b1e8
    ReservedCode2: dd2FHPd+0FiLi+3gfpzCUmPHovIlPsPBO8WR+T8dIPBVFT6eGnMbecrwghfMeapOSB1981+Sa9HGm/E75TMFJBEJvNciCn/rDEf4Fr1NSHntN8KvDZYnlfBvFuKYLAGL4YDzREKiIdxi0bNLFOLUt9DIf/Fkd9pcgIFkUUq5gkH8ZupVg8LtDp0tu4A=
---

# Acrylic RFQ Builder

A tool that turns a rough acrylic product idea into a **structured RFQ** (request for
quotation) that a factory can price without a second round of questions.

No install, no account, no upload. Run it in a browser, or run the Windows desktop build - the
generated enquiry is copied into an email or saved as a text file.

**Live page:** https://xjlxjlxjl666.github.io/acrylic-rfq-builder/

### One core, six front ends

The enquiry engine is written once, in `packages/core`, and every build calls it. The text that
comes out is identical whichever face you use - the web page, React, Vue 3, Vue 2, the Flutter app
or the Windows `.exe`.

| Build | Stack | Where to open it |
| --- | --- | --- |
| Vanilla | Plain HTML / CSS / JS, no build step | https://xjlxjlxjl666.github.io/acrylic-rfq-builder/ |
| React 18 | React + Vite | https://xjlxjlxjl666.github.io/acrylic-rfq-builder/site/react/ |
| Vue 3 | Vue 3 + Vite | https://xjlxjlxjl666.github.io/acrylic-rfq-builder/site/vue3/ |
| Vue 2 | Vue 2.7 + Vite | https://xjlxjlxjl666.github.io/acrylic-rfq-builder/site/vue2/ |
| Flutter | Flutter / Dart, desktop or mobile | Build locally from `apps/flutter` |
| Windows desktop | Python 3 + Tkinter, packaged with PyInstaller | [AcrylicRfqBuilder.exe](https://github.com/xjlxjlxjl666/acrylic-rfq-builder/releases/download/v2.0.0/AcrylicRfqBuilder.exe) |

Built and maintained by the team at **JayiAcrylicGames** - acrylic board game and game accessory
manufacturers in Huizhou, Guangdong, China.

---

## What the tool actually does

You fill in what you already know: product type, size, material, decoration, quantity, Incoterm,
destination, target price. The tool assembles a clean enquiry with four blocks:

| Block | Contents |
| --- | --- |
| Specification | Product type, item reference, size in mm, material, colour, decoration, packaging |
| Order | Quantity, a second break quantity, Incoterm, destination, target unit price, required date, sample request |
| Notes | Your own free text, wrapped and kept readable |
| Offer checklist | Ten items a supplier must answer before the quote is comparable |

That last block is the point of the tool. Most enquiries that arrive at a factory are missing the
same ten facts, so two quotes for "the same" product come back priced on different assumptions -
different MOQ, different tooling treatment, different carton counts, different payment terms.

The checklist forces those onto the table in one email:

1. Unit price at each quantity, and the price break between them
2. Tooling, plate or setup cost, and whether it is one-off
3. MOQ for exactly this specification
4. Sample cost and sample lead time
5. Production lead time after sample approval
6. Carton size, units per carton, gross weight, CBM per carton
7. Loading quantity for a 20GP and a 40HQ
8. Packaging options and print setup cost per option
9. Payment terms and shipping documents
10. Material certificates or test reports

Everything is editable before sending. The tool drafts, it does not send anything anywhere.

## How to use it

1. Fill the left hand column. Only the fields you care about - empty fields are simply skipped.
2. The right hand column regenerates as you type, in the currency you select (USD, EUR, GBP, AUD).
3. Press **Copy** and paste into your email, or **Download .txt** and attach it to your purchasing file.

Size is entered in millimetres, which is what most acrylic factories quote on.

## Why a factory would ship a tool like this

We have been producing acrylic games since 2004 and we have read a few thousand enquiries. The
well written ones get a firm price on the first reply. The rest cost both sides a week.

So we wrote the format we wish every buyer would use, and gave it away as a page that works
offline. It is not a lead capture form - there is no tracking script, no email gate, no
`mailto` trick that secretly copies us. If you want to send us the result, our address is at the
bottom.

## About JayiAcrylicGames

**JAYI ACRYLIC INDUSTRY LIMITED** is an acrylic manufacturing company, not a trading office. We
design, cut, polish, print and assemble acrylic games in our own plant.

- **Founded:** 2004
- **Product range:** acrylic mahjong sets (Chinese, American, travel and custom tile sizes),
  backgammon sets, dominoes, chess and checkers, jigsaw puzzle frames, and custom game components
- **Capabilities:** laser cutting, CNC routing, diamond polishing, flame polishing, UV and
  screen printing, laser engraving, edge painting, custom packaging and retail box assembly
- **Business model:** OEM and ODM, private label, and stock items
- **Quality:** first article approval, in-line checks, AQL-based final inspection, drop testing on
  request for retail packaging
- **Export experience:** 22 years of B2B export to distributors, game brands and retail chains

**Factory:** Building 7, Area C, Wanyang Zhongchuang City, No.1 Shuangyang Road, Yangqiao Town,
Boluo County, Huizhou, Guangdong, China
**Office:** Room 910, Zhonghui International Building, Jiangbei, Huicheng District, Huizhou
**Website:** https://jayiacrylicgames.com
**Email:** games@jayiacrylic.com

## FAQ for buyers

**Can you work from a drawing or a physical sample?**
Yes. Send a DXF, AI, PDF or a 3D file, or post a sample. For a sample we measure, model, and send
back a dimensional drawing for approval before cutting anything.

**What is your MOQ?**
It is set by the item, not by a blanket policy - a stock size and a fully custom printed set are
different jobs. Ask per specification and we quote the MOQ with the price, so you are not
guessing.

**Do you charge for tooling?**
Only where a real plate, mould or print screen has to be made. When there is a setup cost it is
stated as a separate one-off line in the quote, never hidden inside the unit price.

**Can we get a sample before ordering?**
Yes. Pre-production samples are made to the approved artwork so you can check weight, feel, print
registration and packaging. Sample cost and lead time are quoted with the bulk price.

**How long is production?**
It depends on the process mix - engraving, printing and hand assembly are all different queues.
We quote lead time in working days after sample approval, and confirm it again at order.

**How is the goods packed for export?**
Standard is individual poly bag, inner box, and a five-layer export carton, with carton size,
gross weight and CBM given in the quote. Printed retail boxes, sleeves, inserts and barcode
labels can be added.

**Can you handle inspection and documentation?**
Yes. Third party inspection can be arranged at our plant, and we supply the commercial invoice,
packing list, and certificates of origin as required. Material test reports are available for the
acrylic used.

**Do you sign an NDA?**
Yes, before drawings or artwork are exchanged.

## Repository layout

```
packages/core        the enquiry engine (ESM JavaScript) + node:test suite
packages/ui          one stylesheet shared by the web builds
apps/react           React 18 + Vite
apps/vue3            Vue 3 + Vite
apps/vue2            Vue 2.7 + Vite
apps/flutter         Flutter app (Dart port of the same core)
desktop/python       Windows desktop build (Tkinter) + PyInstaller script
site/                built output of the React / Vue 2 / Vue 3 apps, served by GitHub Pages
index.html           the vanilla build, served at the repository root
release/             built AcrylicRfqBuilder.exe (published as a release asset)
```

## Build and test

Requires Node 18 or newer.

```bash
npm install                 # installs the workspaces
npm test                    # core unit tests (node:test)
npm run build               # builds React, Vue 3 and Vue 2 into site/
npm run build:react         # or one at a time
npm run build:vue3
npm run build:vue2
```

The Flutter app:

```bash
cd apps/flutter
flutter pub get
flutter analyze
flutter test
flutter run -d windows     # or: flutter build apk / flutter build web
```

The Windows executable (Python 3.10+):

```powershell
cd desktop\python
powershell -ExecutionPolicy Bypass -File build_exe.ps1
```

PyInstaller writes `release\AcrylicRfqBuilder.exe` - a single file, no installer, no Python needed
on the target machine.

## Technical notes

- **The core is the product.** `packages/core/src/rfq-core.js` holds the field list, the option
  lists, the ten supplier questions, the number formatting, the wrapper and `buildEnquiry(data)`.
  Change it once and every build changes with it.
- **The Python and Dart ports are checked against the JavaScript.** The desktop build was validated
  by generating the same enquiry from both implementations and comparing the strings byte for
  byte, so a buyer cannot tell which face produced the text.
- **The vanilla build has no dependencies at all** - plain HTML, CSS and JavaScript, works from
  `file://`, no network calls, nothing stored or transmitted.
- **The framework builds are real framework builds**, not wrappers around the old page: React uses
  `useState` + `useMemo`, Vue 3 uses `<script setup>` + `computed`, Vue 2 uses the Options API.
  Vite emits relative asset paths (`base: './'`), so each build also works from a subfolder.
- **Nothing is tracked.** No analytics, no fonts from a CDN, no email gate.

## License

MIT. Use it, fork it, put your own logo on it.

Developed by the JayiAcrylicGames team.
*（内容由AI生成，仅供参考）*
