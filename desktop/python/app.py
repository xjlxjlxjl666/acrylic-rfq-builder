"""Acrylic RFQ Builder - Windows desktop build.

Same enquiry core as packages/core/src/rfq-core.js, so the text this window
produces is byte-for-byte the text the web builds produce.

MIT licensed. Developed by the JayiAcrylicGames team.
"""

from __future__ import annotations

import re
import tkinter as tk
from tkinter import filedialog, messagebox, ttk

APP_TITLE = "Acrylic RFQ Builder"
APP_VERSION = "2.0.0"

LABEL_WIDTH = 19
WRAP_WIDTH = 84

FIELDS = [
    "productType", "itemName", "sizeL", "sizeW", "sizeT", "material", "colour", "finish",
    "packaging", "quantity", "quantity2", "currency", "incoterm", "port", "targetPrice",
    "deliveryDate", "sample", "notes", "buyerName", "buyerCompany", "buyerEmail",
]

QUESTIONS = [
    "Unit price at the quantities above, and the price break between them",
    "Tooling, plate or setup cost, if any, and whether it is a one-off charge",
    "MOQ for exactly this specification",
    "Sample cost and sample lead time",
    "Production lead time after sample approval, in working days",
    "Carton size, units per carton, gross weight and CBM per carton",
    "Loading quantity for a 20GP and for a 40HQ container",
    "Packaging options, and the print setup cost for each option",
    "Payment terms, and the documents supplied with the shipment",
    "Material certificates or test reports available for this specification",
]

OPTIONS = {
    "productType": [
        "Acrylic mahjong set",
        "Acrylic board game",
        "Acrylic game pieces / tokens",
        "Acrylic puzzle frame",
        "Acrylic display stand",
        "Custom acrylic component",
    ],
    "material": [
        "Cast acrylic (PMMA)",
        "Extruded acrylic (PMMA)",
        "Cast acrylic, clear body with colour core",
        "Acrylic with PETG parts",
        "Not decided - please advise",
    ],
    "finish": [
        "Laser engraved logo",
        "Laser engraved + polished edges",
        "UV full-colour print",
        "Screen print, solid colour",
        "Engraving plus UV print",
        "Inlay / foil accent",
        "Plain, no branding",
    ],
    "packaging": [
        "Poly bag, bulk carton",
        "Printed retail box",
        "Printed retail box + sleeve",
        "Rigid gift box with foam insert",
        "Marketplace-ready packaging with barcode",
        "Not decided - please advise",
    ],
    "currency": ["USD", "EUR", "GBP", "AUD"],
    "incoterm": ["FOB", "EXW", "CIF", "CFR", "DAP", "DDP"],
    "sample": [
        "Yes - physical pre-production sample",
        "Yes - 3D render first, then sample",
        "No - proceed against the drawing",
    ],
}


def empty_form() -> dict:
    return {
        "productType": OPTIONS["productType"][0],
        "itemName": "",
        "sizeL": "",
        "sizeW": "",
        "sizeT": "",
        "material": OPTIONS["material"][0],
        "colour": "",
        "finish": OPTIONS["finish"][0],
        "packaging": OPTIONS["packaging"][0],
        "quantity": "",
        "quantity2": "",
        "currency": OPTIONS["currency"][0],
        "incoterm": OPTIONS["incoterm"][0],
        "port": "",
        "targetPrice": "",
        "deliveryDate": "",
        "sample": OPTIONS["sample"][0],
        "notes": "",
        "buyerName": "",
        "buyerCompany": "",
        "buyerEmail": "",
    }


def clean(value) -> str:
    return re.sub(r"\s+", " ", "" if value is None else str(value)).strip()


def positive_number(value):
    text = clean(value)
    if not text:
        return None
    try:
        number = float(text)
    except ValueError:
        return None
    if number != number or number in (float("inf"), float("-inf")) or number <= 0:
        return None
    return number


def format_number(number, decimals=0) -> str:
    if number is None:
        return ""
    if decimals:
        fixed = f"{float(number):.{decimals}f}"
    else:
        value = float(number)
        fixed = str(int(value)) if abs(value - int(value)) < 1e-9 else repr(value)
    whole, _, fraction = fixed.partition(".")
    whole = f"{int(whole):,}" if re.fullmatch(r"-?\d+", whole) else whole
    return whole + ("." + fraction if fraction else "")


def unit_label(product_type) -> str:
    text = clean(product_type).lower()
    if re.search(r"piece|token|component|stand|frame|domino|checker", text):
        return "pcs"
    return "sets"


def size_line(data) -> str:
    parts = []
    for key in ("sizeL", "sizeW", "sizeT"):
        value = positive_number(data.get(key))
        if value:
            parts.append(format_number(value, 1 if value % 1 else 0))
    if not parts:
        return ""
    suffix = " (L x W x T)" if len(parts) == 3 else ""
    return " x ".join(parts) + " mm" + suffix


def row(label, value):
    if not clean(value):
        return None
    spaces = max(1, LABEL_WIDTH - len(label) + 1)
    return label + " " * spaces + ": " + clean(value)


def wrap(text, width=WRAP_WIDTH):
    words = [word for word in clean(text).split(" ") if word]
    output = []
    current = ""
    for word in words:
        candidate = current + " " + word if current else word
        if len(candidate) > width and current:
            output.append(current)
            current = word
        else:
            current = candidate
    if current:
        output.append(current)
    return output or [""]


def slugify(value) -> str:
    base = re.sub(r"[^a-z0-9]+", "-", clean(value).lower()).strip("-")
    return base + "-rfq" if base else "acrylic-rfq"


def build_enquiry(data) -> dict:
    d = data or {}
    unit = unit_label(d.get("productType"))
    item_name = clean(d.get("itemName"))
    product_type = clean(d.get("productType"))
    heading = item_name or product_type or "acrylic item"
    qty_main = positive_number(d.get("quantity"))
    qty_second = positive_number(d.get("quantity2"))
    currency = clean(d.get("currency")) or "USD"
    price = positive_number(d.get("targetPrice"))
    incoterm = clean(d.get("incoterm"))
    port = clean(d.get("port"))

    subject_parts = ["RFQ - " + heading]
    if qty_main:
        subject_parts.append(format_number(qty_main) + " " + unit)
    if incoterm:
        subject_parts.append(incoterm + (" " + port if port else ""))
    subject = " - ".join(subject_parts)

    lines = [
        "Dear JayiAcrylicGames team,",
        "",
        "We would like to request a quotation for the item below. Please treat this as a formal",
        "enquiry, and ask about anything that is unclear before costing.",
        "",
    ]

    spec = [
        row("Product type", product_type),
        row("Item", item_name),
        row("Size", size_line(d)),
        row("Material", clean(d.get("material"))),
        row("Colour", clean(d.get("colour"))),
        row("Decoration", clean(d.get("finish"))),
        row("Packaging", clean(d.get("packaging"))),
    ]
    spec = [line for line in spec if line]
    if spec:
        lines += ["SPECIFICATION", "-" * 13] + spec + [""]

    order = [
        row("Quantity", format_number(qty_main) + " " + unit if qty_main else ""),
        row("Also quote at", format_number(qty_second) + " " + unit if qty_second else ""),
        row("Incoterm", incoterm),
        row("Destination", port),
        row(
            "Target unit price",
            currency + " " + format_number(price, 2) + " per " + re.sub(r"s$", "", unit)
            if price
            else "",
        ),
        row("Required delivery", clean(d.get("deliveryDate"))),
        row("Sample", clean(d.get("sample"))),
    ]
    order = [line for line in order if line]
    if order:
        lines += ["ORDER", "-" * 5] + order + [""]

    if clean(d.get("notes")):
        lines += ["NOTES", "-" * 5] + wrap(d.get("notes")) + [""]

    lines += ["PLEASE INCLUDE IN YOUR OFFER", "-" * 27]
    for i, question in enumerate(QUESTIONS):
        index = (" " if i + 1 < 10 else "") + str(i + 1) + ". "
        wrapped = wrap(question, WRAP_WIDTH - len(index))
        lines.append(index + wrapped[0])
        for extra in wrapped[1:]:
            lines.append(" " * len(index) + extra)
    lines += ["", "We are happy to sign an NDA before drawings are exchanged.", ""]

    contact = [
        row("Name", clean(d.get("buyerName"))),
        row("Company", clean(d.get("buyerCompany"))),
        row("Email", clean(d.get("buyerEmail"))),
    ]
    contact = [line for line in contact if line]
    if contact:
        lines += ["CONTACT", "-" * 7] + contact + [""]

    lines += [
        "Please reply to the contact above.",
        "",
        "Best regards,"
        + (" " + clean(d.get("buyerName")) if clean(d.get("buyerName")) else ""),
    ]

    body = "\n".join(lines)
    return {
        "subject": subject,
        "body": body,
        "text": "Subject: " + subject + "\n\n" + body,
        "words": len([word for word in re.split(r"\s+", "Subject: " + subject + " " + body) if word]),
        "filename": slugify(item_name) + ".txt",
    }


TEXT_FIELDS = [
    ("productType", "Product type"),
    ("itemName", "Item name"),
    ("sizeL", "Length (mm)"),
    ("sizeW", "Width (mm)"),
    ("sizeT", "Thickness (mm)"),
    ("material", "Material"),
    ("colour", "Colour"),
    ("finish", "Decoration"),
    ("packaging", "Packaging"),
    ("quantity", "Quantity"),
    ("quantity2", "Second quantity"),
    ("currency", "Currency"),
    ("incoterm", "Incoterm"),
    ("port", "Destination port"),
    ("targetPrice", "Target unit price"),
    ("deliveryDate", "Required delivery"),
    ("sample", "Sample"),
    ("notes", "Notes"),
    ("buyerName", "Your name"),
    ("buyerCompany", "Your company"),
    ("buyerEmail", "Your email"),
]


class RfqApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title(f"{APP_TITLE} {APP_VERSION} - JayiAcrylicGames")
        self.geometry("1180x760")
        self.minsize(980, 640)
        self.configure(bg="#f4f0e8")

        self.vars = {}
        self.widgets = []
        self._build_style()
        self._build_layout()
        self.reset()
        self.refresh()

    def _build_style(self):
        style = ttk.Style(self)
        try:
            style.theme_use("clam")
        except tk.TclError:
            pass
        style.configure("Root.TFrame", background="#f4f0e8")
        style.configure("Card.TFrame", background="#fffdf8")
        style.configure("Head.TLabel", background="#f4f0e8", foreground="#1d2a32",
                        font=("Segoe UI Semibold", 17))
        style.configure("Sub.TLabel", background="#f4f0e8", foreground="#5c6b73",
                        font=("Segoe UI", 9))
        style.configure("Field.TLabel", background="#fffdf8", foreground="#1d2a32",
                        font=("Segoe UI", 9))
        style.configure("Section.TLabel", background="#fffdf8", foreground="#0f5c5c",
                        font=("Segoe UI Semibold", 10))
        style.configure("Go.TButton", font=("Segoe UI Semibold", 9))
        style.configure("Flat.TButton", font=("Segoe UI", 9))

    def _build_layout(self):
        head = ttk.Frame(self, style="Root.TFrame", padding=(18, 14, 18, 6))
        head.pack(fill="x")
        ttk.Label(head, text="Acrylic RFQ Builder", style="Head.TLabel").pack(anchor="w")
        ttk.Label(
            head,
            text="Windows desktop build - same enquiry core as the web builds. "
                 "Fill what you know; the enquiry on the right updates as you type.",
            style="Sub.TLabel",
        ).pack(anchor="w", pady=(2, 0))

        body = ttk.Frame(self, style="Root.TFrame", padding=(18, 6, 18, 8))
        body.pack(fill="both", expand=True)
        body.columnconfigure(0, weight=3, uniform="col")
        body.columnconfigure(1, weight=4, uniform="col")
        body.rowconfigure(0, weight=1)

        left_wrap = ttk.Frame(body, style="Card.TFrame", padding=1)
        left_wrap.grid(row=0, column=0, sticky="nsew", padx=(0, 10))
        left_wrap.rowconfigure(0, weight=1)
        left_wrap.columnconfigure(0, weight=1)

        canvas = tk.Canvas(left_wrap, background="#fffdf8", highlightthickness=0, bd=0)
        scroll = ttk.Scrollbar(left_wrap, orient="vertical", command=canvas.yview)
        canvas.configure(yscrollcommand=scroll.set)
        canvas.grid(row=0, column=0, sticky="nsew")
        scroll.grid(row=0, column=1, sticky="ns")

        form = ttk.Frame(canvas, style="Card.TFrame", padding=(16, 12, 16, 14))
        window = canvas.create_window((0, 0), window=form, anchor="nw")
        form.bind("<Configure>", lambda e: canvas.configure(scrollregion=canvas.bbox("all")))
        canvas.bind("<Configure>", lambda e: canvas.itemconfigure(window, width=e.width))
        canvas.bind_all("<MouseWheel>", lambda e: canvas.yview_scroll(int(-e.delta / 120), "units"))

        self._build_form(form)

        right = ttk.Frame(body, style="Card.TFrame", padding=(14, 12, 14, 12))
        right.grid(row=0, column=1, sticky="nsew")
        right.rowconfigure(1, weight=1)
        right.columnconfigure(0, weight=1)

        bar = ttk.Frame(right, style="Card.TFrame")
        bar.grid(row=0, column=0, sticky="ew", pady=(0, 8))
        ttk.Label(bar, text="Factory-ready enquiry", style="Section.TLabel").pack(side="left")
        self.word_label = ttk.Label(bar, text="0 words", style="Field.TLabel")
        self.word_label.pack(side="left", padx=(10, 0))
        ttk.Button(bar, text="Save .txt", style="Flat.TButton", command=self.save_txt).pack(side="right")
        ttk.Button(bar, text="Copy text", style="Flat.TButton", command=self.copy_text).pack(side="right", padx=(0, 6))
        ttk.Button(bar, text="Reset", style="Flat.TButton", command=self.reset).pack(side="right", padx=(0, 6))

        text_wrap = ttk.Frame(right, style="Card.TFrame")
        text_wrap.grid(row=1, column=0, sticky="nsew")
        text_wrap.rowconfigure(0, weight=1)
        text_wrap.columnconfigure(0, weight=1)
        self.preview = tk.Text(
            text_wrap, wrap="word", background="#fbf8f1", foreground="#22313a",
            relief="flat", borderwidth=0, padx=12, pady=10, font=("Consolas", 10),
        )
        self.preview.grid(row=0, column=0, sticky="nsew")
        prev_scroll = ttk.Scrollbar(text_wrap, orient="vertical", command=self.preview.yview)
        self.preview.configure(yscrollcommand=prev_scroll.set)
        prev_scroll.grid(row=0, column=1, sticky="ns")
        self.preview.bind("<Key>", lambda e: "break")

        foot = ttk.Frame(self, style="Root.TFrame", padding=(18, 0, 18, 12))
        foot.pack(fill="x")
        ttk.Label(
            foot,
            text="JayiAcrylicGames is the factory, not a middleman - games@jayiacrylic.com - "
                 "jayiacrylicgames.com - Developed by the JayiAcrylicGames team.",
            style="Sub.TLabel",
        ).pack(anchor="w")

    def _build_form(self, parent):
        parent.columnconfigure(0, weight=1)
        rows = [
            ("Product type", "productType", "combo"),
            ("Item name", "itemName", "entry"),
            ("Length (mm)", "sizeL", "entry"),
            ("Width (mm)", "sizeW", "entry"),
            ("Thickness (mm)", "sizeT", "entry"),
            ("Material", "material", "combo"),
            ("Colour", "colour", "entry"),
            ("Decoration", "finish", "combo"),
            ("Packaging", "packaging", "combo"),
            ("Quantity", "quantity", "entry"),
            ("Second quantity", "quantity2", "entry"),
            ("Currency", "currency", "combo"),
            ("Incoterm", "incoterm", "combo"),
            ("Destination port", "port", "entry"),
            ("Target unit price", "targetPrice", "entry"),
            ("Required delivery", "deliveryDate", "entry"),
            ("Sample", "sample", "combo"),
            ("Notes", "notes", "text"),
            ("Your name", "buyerName", "entry"),
            ("Your company", "buyerCompany", "entry"),
            ("Your email", "buyerEmail", "entry"),
        ]

        row_index = 0
        for label, key, kind in rows:
            ttk.Label(parent, text=label, style="Field.TLabel").grid(
                row=row_index, column=0, sticky="w", pady=(6, 2)
            )
            row_index += 1
            if kind == "combo":
                var = tk.StringVar()
                widget = ttk.Combobox(parent, textvariable=var, values=OPTIONS[key], state="readonly")
                widget.grid(row=row_index, column=0, sticky="ew")
                widget.bind("<<ComboboxSelected>>", lambda e: self.refresh())
                self.vars[key] = var
            elif kind == "text":
                var = tk.StringVar()
                widget = tk.Text(parent, height=4, wrap="word", relief="solid", borderwidth=1,
                                 font=("Segoe UI", 9), padx=6, pady=4)
                widget.grid(row=row_index, column=0, sticky="ew")
                widget.bind("<KeyRelease>", lambda e: self.refresh())
                self.vars[key] = widget
            else:
                var = tk.StringVar()
                widget = ttk.Entry(parent, textvariable=var)
                widget.grid(row=row_index, column=0, sticky="ew")
                var.trace_add("write", lambda *a: self.refresh())
                self.vars[key] = var
            row_index += 1

    def collect(self) -> dict:
        data = {}
        for key in FIELDS:
            holder = self.vars.get(key)
            if isinstance(holder, tk.Text):
                data[key] = holder.get("1.0", "end").strip()
            elif holder is not None:
                data[key] = holder.get()
            else:
                data[key] = ""
        return data

    def refresh(self):
        result = build_enquiry(self.collect())
        self.preview.configure(state="normal")
        self.preview.delete("1.0", "end")
        self.preview.insert("1.0", result["text"])
        self.preview.configure(state="disabled")
        self.word_label.configure(text=f"{result['words']} words")
        self._result = result

    def reset(self):
        defaults = empty_form()
        for key, holder in self.vars.items():
            if isinstance(holder, tk.Text):
                holder.delete("1.0", "end")
            else:
                holder.set(defaults.get(key, ""))
        self.refresh()

    def copy_text(self):
        self.clipboard_clear()
        self.clipboard_append(self._result["text"])
        messagebox.showinfo(APP_TITLE, "Enquiry copied to the clipboard.")

    def save_txt(self):
        path = filedialog.asksaveasfilename(
            title="Save enquiry",
            defaultextension=".txt",
            initialfile=self._result["filename"],
            filetypes=[("Text file", "*.txt"), ("All files", "*.*")],
        )
        if not path:
            return
        with open(path, "w", encoding="utf-8", newline="\n") as handle:
            handle.write(self._result["text"])
        messagebox.showinfo(APP_TITLE, f"Saved to {path}")


def main():
    app = RfqApp()
    app.mainloop()


if __name__ == "__main__":
    main()