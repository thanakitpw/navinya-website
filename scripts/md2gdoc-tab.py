#!/usr/bin/env python3
"""Turn one article .md into Google Docs batchUpdate requests that fill one tab.

Usage: python3 scripts/md2gdoc-tab.py content/articles/drafts/07-demolition-cost.md --tab t.0 [--n 1]

The tab gets the client-review header (title, keywords, meta description, URL, author, and the
"ต้องยืนยันก่อนเผยแพร่" list from the frontmatter), then the article body. The .md stays the only
source: edit it and regenerate; never edit the Doc by hand.

All text is inserted in document order at the end of the tab, so earlier positions never move and
every style request can use final indexes. Thai text is in the Basic Multilingual Plane, so Python
string length equals UTF-16 length; the script checks this.
"""
import argparse
import json
import re
import sys

SITE = "https://www.navinya1979.com"


def frontmatter(raw):
    end = raw.index("\n---", 3)
    fm, body = raw[3:end], raw[end + 4:]
    data, key = {}, None
    for line in fm.splitlines():
        m = re.match(r"^([^\s:][^:]*):\s*(.*)$", line)
        if m and not line.startswith(" "):
            key, val = m.group(1).strip(), m.group(2).strip()
            data[key] = val.strip('"') if val else []
        elif line.strip().startswith("- ") and key is not None and isinstance(data.get(key), list):
            data[key].append(line.strip()[2:].strip())
    return data, body


INLINE = re.compile(r"\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)")


def inline(text):
    """Plain text plus bold and link spans (offsets in the plain text)."""
    out, spans, pos = "", [], 0
    for m in INLINE.finditer(text):
        out += text[pos:m.start()]
        start = len(out)
        if m.group(1) is not None:
            out += m.group(1)
            spans.append(("bold", start, len(out), None))
        else:
            out += m.group(2)
            url = m.group(3)
            spans.append(("link", start, len(out), url if url.startswith("http") else SITE + url))
        pos = m.end()
    out += text[pos:]
    return out, spans


def blocks_from(body):
    """Paragraph-level blocks: (kind, text) or ("table", rows)."""
    lines = body.strip("\n").splitlines()
    blocks, i = [], 0
    while i < len(lines):
        line = lines[i].rstrip()
        if not line.strip():
            i += 1
            continue
        if line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r":?-{3,}:?", c) for c in cells):
                    rows.append(cells)
                i += 1
            blocks.append(("table", rows))
            continue
        m = re.match(r"^(#{1,3}) (.*)$", line)
        if m:
            blocks.append((f"h{len(m.group(1))}", m.group(2)))
        elif re.match(r"^\d+\. ", line):
            blocks.append(("num", re.sub(r"^\d+\. ", "", line)))
        elif line.startswith("- "):
            blocks.append(("bullet", line[2:]))
        else:
            blocks.append(("p", line))
        i += 1
    return blocks


def build(path, tab, n):
    raw = open(path, encoding="utf-8").read()
    fm, body = frontmatter(raw)
    keywords2 = json.loads(fm["keyword_รอง"]) if fm["keyword_รอง"].startswith("[") else [fm["keyword_รอง"]]

    head = [
        ("label", ("คีย์เวิร์ดหลัก: ", fm["keyword_หลัก"])),
        ("label", ("คีย์เวิร์ดรอง: ", ", ".join(keywords2))),
        ("label", ("Meta description: ", fm["description"])),
        ("label", ("URL: ", SITE + fm["url"])),
        ("label", ("ผู้เขียน: ", fm["ผู้เขียน"])),
        ("p", "**ต้องยืนยันก่อนเผยแพร่**"),
        *[("bullet", item) for item in fm.get("ต้องเติมก่อนเผยแพร่", [])],
    ]
    body_blocks = blocks_from(body)
    # The body starts with "# title"; put the header lines right after it.
    title = body_blocks[0]
    assert title[0] == "h1", path
    blocks = [title, *head, *body_blocks[1:]]

    reqs, styles, idx = [], [], 1
    text_ranges = []  # (start, end) of every inserted run of paragraphs, for spacing
    pending, pending_start = [], None

    def flush():
        nonlocal idx, pending, pending_start
        if not pending:
            return
        text = "".join(t for t, _ in pending)
        reqs.append({"insertText": {"location": {"index": idx, "tabId": tab}, "text": text}})
        start = idx
        for t, meta in pending:
            kind, spans = meta
            end = start + len(t)  # includes the trailing newline
            style = {"h1": "HEADING_1", "h2": "HEADING_2", "h3": "HEADING_3"}.get(kind)
            if style:
                styles.append(("para", start, end, style))
                # The client's review docs use bold headings; the default heading styles are not bold.
                styles.append(("bold", start, end - 1, None))
            if kind in ("bullet", "num"):
                styles.append((kind, start, end, None))
            for s_kind, a, b, url in spans:
                styles.append((s_kind, start + a, start + b, url))
            start = end
        text_ranges.append((idx, start))
        idx = start
        pending, pending_start = [], None

    for kind, value in blocks:
        if kind == "table":
            flush()
            rows = value
            R, C = len(rows), max(len(r) for r in rows)
            i0 = idx
            reqs.append({"insertTable": {"rows": R, "columns": C, "location": {"index": i0, "tabId": tab}}})
            cells = []
            for r in range(R):
                for c in range(C):
                    txt, spans = inline(rows[r][c] if c < len(rows[r]) else "")
                    cells.append((r, c, txt, spans))
            # Fill from the last cell to the first so each insert only shifts cells already filled.
            for r, c, txt, _ in reversed(cells):
                if txt:
                    reqs.append({"insertText": {"location": {"index": i0 + 4 + r * (2 * C + 1) + 2 * c, "tabId": tab}, "text": txt}})
            shift = 0
            for r, c, txt, spans in cells:
                start = i0 + 4 + r * (2 * C + 1) + 2 * c + shift
                if r == 0 and txt:
                    styles.append(("bold", start, start + len(txt), None))
                for s_kind, a, b, url in spans:
                    styles.append((s_kind, start + a, start + b, url))
                shift += len(txt)
            idx = i0 + 3 + R * (2 * C + 1) + shift
            continue
        if kind == "label":
            label, val = value
            txt = label + val
            spans = [("bold", 0, len(label), None)]
            if val.startswith("http"):
                spans.append(("link", len(label), len(txt), val))
            pending.append((txt + "\n", ("p", spans)))
            continue
        txt, spans = inline(value)
        pending.append((txt + "\n", (kind, spans)))
    flush()

    total_end = idx
    out = list(reqs)
    # Everything starts as plain body text; then headings, lists, bold and links on top.
    out.append({"updateParagraphStyle": {"range": {"startIndex": 1, "endIndex": total_end, "tabId": tab},
                                         "paragraphStyle": {"namedStyleType": "NORMAL_TEXT"}, "fields": "namedStyleType"}})
    out.append({"updateTextStyle": {"range": {"startIndex": 1, "endIndex": total_end, "tabId": tab},
                                    "textStyle": {}, "fields": "bold,italic,link"}})
    for kind, a, b, extra in styles:
        rng = {"startIndex": a, "endIndex": b, "tabId": tab}
        if kind == "para":
            out.append({"updateParagraphStyle": {"range": rng, "paragraphStyle": {"namedStyleType": extra}, "fields": "namedStyleType"}})
    # Consecutive list items of one kind become one list.
    runs = []
    for kind, a, b, _ in styles:
        if kind in ("bullet", "num"):
            if runs and runs[-1][0] == kind and runs[-1][2] == a:
                runs[-1][2] = b
            else:
                runs.append([kind, a, b])
    for kind, a, b in runs:
        preset = "BULLET_DISC_CIRCLE_SQUARE" if kind == "bullet" else "NUMBERED_DECIMAL_ALPHA_ROMAN"
        out.append({"createParagraphBullets": {"range": {"startIndex": a, "endIndex": b - 1, "tabId": tab}, "bulletPreset": preset}})
    for kind, a, b, url in styles:
        rng = {"startIndex": a, "endIndex": b, "tabId": tab}
        if kind == "bold":
            out.append({"updateTextStyle": {"range": rng, "textStyle": {"bold": True}, "fields": "bold"}})
        elif kind == "link":
            out.append({"updateTextStyle": {"range": rng, "textStyle": {"link": {"url": url}}, "fields": "link"}})
    # A blank doc's Normal text has no space below; give body runs room to breathe (tables excluded).
    for a, b in text_ranges:
        out.append({"updateParagraphStyle": {"range": {"startIndex": a, "endIndex": b, "tabId": tab},
                                             "paragraphStyle": {"spaceBelow": {"magnitude": 6, "unit": "PT"}}, "fields": "spaceBelow"}})
    # Thai is all in the BMP; a character outside it would break the index math.
    assert all(ord(ch) < 0x10000 for ch in raw), "non-BMP character in " + path
    return out, f"{n}. {fm['keyword_หลัก']}"


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--tab", required=True)
    ap.add_argument("--n", type=int, default=1)
    a = ap.parse_args()
    reqs, title = build(a.path, a.tab, a.n)
    json.dump({"tabTitle": title, "requests": reqs}, sys.stdout, ensure_ascii=False, separators=(",", ":"))
