"""Black out the private fields on the UMich unofficial transcript.

Drop a fresh transcript at files/raiana-ratti-umich-transcript.pdf, then run:

    .venv/bin/python scripts/redact_transcript.py

It writes files/raiana-ratti-umich-transcript-redacted.pdf (the one the site shows).
The text under each box is deleted, not just covered, and the script checks the
output afterwards and fails loudly if anything private is still in it.

Removed: UM ID, UIC, uniqname, phone number, mailing address.
Kept: name, courses, grades, GPA, honors, schools.

First-time setup (once):
    python3 -m venv .venv && .venv/bin/pip install pymupdf
"""

import re
import sys
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "files" / "raiana-ratti-umich-transcript.pdf"
OUT = ROOT / "files" / "raiana-ratti-umich-transcript-redacted.pdf"

NAME = "Ratti,Raiana"
LABELS = ("ID:", "UIC:", "Uniqname:")  # the word right after each label gets blacked out
HEADER_BOTTOM = 140  # the private stuff all sits in the top-left of each page
HEADER_RIGHT = 300


def header_lines(page):
    """Top-left words grouped into lines: [(y, [word, ...]), ...] top to bottom."""
    lines = {}
    for w in page.get_text("words"):
        x0, y0, x1, y1, text = w[:5]
        if y1 < HEADER_BOTTOM and x0 < HEADER_RIGHT:
            lines.setdefault(round(y0), []).append(w)
    return [(y, sorted(ws, key=lambda w: w[0])) for y, ws in sorted(lines.items())]


def find_secrets(page):
    secrets = []
    lines = header_lines(page)

    for _, words in lines:
        for prev, w in zip(words, words[1:]):
            if prev[4] in LABELS:
                secrets.append(w)
        # long digit runs: IDs and the phone number
        secrets += [w for w in words if re.fullmatch(r"\d{7,}", w[4])]

    # mailing address: the lines between the name and "United States", plus
    # anything after the name on its own line
    us = next((y for y, ws in lines if [w[4] for w in ws[:2]] == ["United", "States"] and ws[0][0] < 100), None)
    if us is not None:
        name_y = max((y for y, ws in lines if y < us and ws[0][4] == NAME), default=None)
        if name_y is not None:
            for y, words in lines:
                if y == name_y:
                    secrets += words[1:]
                elif name_y < y < us:
                    secrets += words

    unique = {tuple(w[:4]): w for w in secrets}
    return list(unique.values())


def main():
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else SRC
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else OUT
    if not src.exists():
        sys.exit(f"No transcript at {src}")

    doc = pymupdf.open(src)
    found = []
    for page in doc:
        for w in find_secrets(page):
            found.append(w[4])
            page.add_redact_annot(pymupdf.Rect(w[:4]) + (-1, -1, 1, 1), fill=(0, 0, 0))
        page.apply_redactions()

    if len(found) < 4:
        print(f"warning: only found {len(found)} things to black out; the layout may have changed, check the output")

    doc.set_metadata({})
    doc.save(out, garbage=4, clean=True, encryption=pymupdf.PDF_ENCRYPT_NONE)

    # verify: none of the removed text survives anywhere in the new file
    left = pymupdf.open(out)
    text = "".join(p.get_text() for p in left)
    raw = out.read_bytes()
    leaked = sorted({s for s in found if len(s) >= 4 and s != NAME and (s in text or s.encode() in raw)})
    if leaked:
        out.unlink()
        sys.exit(f"Redaction failed, still readable: {leaked}. Deleted {out.name}.")

    print(f"Blacked out {len(found)} items -> {out.relative_to(ROOT) if out.is_relative_to(ROOT) else out}")


if __name__ == "__main__":
    main()
