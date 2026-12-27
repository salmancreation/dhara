"""raw/act-*.html → apps/web/data/acts/*.json, সার্চ index ও QA report। (শুধু stdlib)"""
import datetime, hashlib, html, json, pathlib, re, unicodedata

from fetch import BASE, RAW, complete, decode

ROOT = pathlib.Path(__file__).parent.parent
OUT = ROOT / "apps/web/data"
PUBLIC = ROOT / "apps/web/public/data"
ACTS = json.loads((pathlib.Path(__file__).parent / "acts.json").read_text())

BN = "০১২৩৪৫৬৭৮৯"
SUFFIX = "কখগঘঙচছজঝঞ"
SUP = str.maketrans("0123456789০১২৩৪৫৬৭৮৯", "⁰¹²³⁴⁵⁶⁷⁸⁹⁰¹²³⁴⁵⁶⁷⁸⁹")
NUMBER = re.compile(r"^[\s\.⁰¹²³⁴⁵⁶⁷⁸⁹\[\*]*(\d{1,4}[A-Z]{0,3}|[০-৯]{1,4}[ক-ঞ]{0,2})\s*[\.।৷]")
DEAD = re.compile(r"^[\s\[\*⁰¹²³⁴⁵⁶⁷⁸⁹]*(omitted|repealed|rep\.|বিলুপ্ত|রহিত)|^[\s\[\]\*⁰¹²³⁴⁵⁶⁷⁸⁹\.]*$", re.I)


def nfc(s):
    return unicodedata.normalize("NFC", s)


def lines(fragment):
    """HTML টুকরো → অনুচ্ছেদের তালিকা।"""
    s = re.sub(r"<!--.*?-->|<script.*?</script>|<style.*?</style>", "", fragment, flags=re.S | re.I)
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"(?i)</(p|div|tr|li|h\d|table)\s*>|<br\s*/?>", "\n", s)
    s = re.sub(r"(?i)</t[dh]\s*>", " | ", s)
    s = html.unescape(re.sub(r"<[^>]*>", "", s))
    out = [nfc(re.sub(r"[ \t\xa0]+", " ", x)).strip(" |") for x in s.split("\n")]
    return [x for x in out if x and x != "."]


def take_footnotes(fragment, notes):
    """<span class=footnote title=...> থেকে সংশোধনের ইতিহাস রাখে, জায়গায় ছোট সংখ্যা বসায়।"""
    def sub(m):
        note = nfc(" ".join(html.unescape(m.group(2)).split()))
        mark = re.sub(r"<[^>]*>", "", m.group(3)).strip()
        notes.append({"mark": mark, "text": note})
        return mark.translate(SUP)

    return re.sub(
        r"<span class=['\"]footnote['\"]\s+title=(['\"])(.*?)\1\s*>(.*?</sup>)(?:\s*</span>){0,2}",
        sub, fragment, flags=re.S,
    )


def normalize_number(raw):
    s = "".join(str(BN.index(c)) if c in BN else c for c in raw)
    m = re.match(r"(\d+)(.*)", s)
    return m.group(1) + "".join("abcdefghij"[SUFFIX.index(c)] if c in SUFFIX else c.lower() for c in m.group(2))


def first(pattern, s):
    m = re.search(pattern, s, re.S)
    return " ".join(lines(m.group(1))) if m else ""


def split_merged(sections):
    """এক ঘরে একাধিক ধারা থাকলে আলাদা করে। শুধু যে নম্বর অন্য কোথাও নেই, সেটিই ভাঙে,
    তাই ধারার ভেতরের সাধারণ তালিকা ধারা হয়ে যায় না।"""
    present = {int(re.match(r"\d+", s["n"]).group()) for s in sections}
    out, queue = [], list(sections)
    while queue:
        s = queue.pop(0)
        want = int(re.match(r"\d+", s["n"]).group()) + 1
        for i, line in enumerate(s["text"][1:], 1):
            m = NUMBER.match(line)
            if not m or want in present or int(normalize_number(m.group(1)).rstrip("abcdefghij")) != want:
                continue
            # শিরোনাম অনুমান করা হয় না: ভুল শিরোনামের চেয়ে খালি রাখা ভালো
            rest = {**s, "n": normalize_number(m.group(1)), "num": m.group(1), "heading": "", "text": s["text"][i:]}
            marks = set(re.findall(r"[⁰¹²³⁴⁵⁶⁷⁸⁹]+", " ".join(rest["text"])))
            rest["footnotes"] = [f for f in s["footnotes"] if f["mark"].translate(SUP) in marks]
            s["footnotes"] = [f for f in s["footnotes"] if f not in rest["footnotes"]]
            s["text"] = s["text"][:i]
            present.add(want)
            queue.insert(0, rest)
            break
        out.append(s)
    return out


def parse(meta):
    path = RAW / f"act-{meta['id']}.html"
    if not path.exists():
        return None
    body = path.read_bytes()
    page = decode(body)
    if not complete(page):
        return None
    main = page.split('class="footnoteListAll"')[0]
    chunks = re.split(r'<div class="row lineremoves[^"]*"\s*>', main)
    sections, seen, part, chapter = [], {}, "", ""
    for chunk in chunks[1:]:
        if "act-part-group" in chunk:
            part = " · ".join(filter(None, [first(r'class="act-part-no">(.*?)</p>', chunk), first(r'class="act-part-name">(.*?)</p>', chunk)]))
            chapter = ""
        if "act-chapter-group" in chunk:
            chapter = " · ".join(filter(None, [first(r'class="act-chapter-no">(.*?)</p>', chunk), first(r'class="act-chapter-name"[^>]*>(.*?)</p>', chunk)]))
        m = re.search(r'<div class="col-sm-3 txt-head"[^>]*>(.*?)</div>\s*<div class="col-sm-9 txt-details"[^>]*>(.*)', chunk, re.S)
        if not m:
            continue
        notes = []
        heading = " ".join(lines(take_footnotes(m.group(1), notes)))
        detail = re.split(r'<section|<div class="row|<div class="act-', m.group(2))[0]
        text = lines(take_footnotes(detail, notes))
        if not text:
            continue
        num = NUMBER.match(text[0])
        if not num:
            if sections:  # আগের ধারার বাকি অংশ
                sections[-1]["text"] += text
                sections[-1]["footnotes"] += notes
            continue
        n = normalize_number(num.group(1))
        seen[n] = seen.get(n, 0) + 1
        if seen[n] > 1:
            n = f"{n}-{seen[n]}"
        rest = text[0][num.end():].strip()
        sections.append({
            "n": n, "num": num.group(1), "heading": heading, "part": part, "chapter": chapter,
            "text": text, "footnotes": notes,
            "status": "omitted" if len(text) == 1 and DEAD.search(rest) else "in_force",
        })
    sections = split_merged(sections)
    fetched = datetime.date.fromtimestamp(path.stat().st_mtime).isoformat()
    return {
        "id": meta["id"], "slug": meta["slug"], "titleBn": meta["titleBn"],
        "titleOriginal": first(r"<h3>(.*?)</h3>", page) or meta["titleBn"],
        "lang": meta["lang"], "unit": meta.get("unit", "ধারা"),
        "sourceUrl": f"{BASE}/act-{meta['id']}.html",
        "checkedAt": fetched, "sha256": hashlib.sha256(body).hexdigest(),
        "scheduleMissing": meta.get("scheduleMissing", False),
        "sections": sections,
    }


def qa(act):
    problems = []
    nums = sorted({int(re.match(r"\d+", s["n"]).group()) for s in act["sections"]})
    gaps = [i for i in range(1, (nums[-1] if nums else 0) + 1) if i not in set(nums)]
    if not act["sections"]:
        problems.append("কোনো ধারা পাওয়া যায়নি")
    if gaps:
        problems.append(f"ক্রমে ফাঁক {len(gaps)}টি: {gaps[:15]}")
    dup = [s["n"] for s in act["sections"] if "-" in s["n"]]
    if dup:
        problems.append(f"একই নম্বর দুবার: {dup[:10]}")
    missing = [s["n"] for s in act["sections"]
               if len(re.findall(r"[⁰¹²³⁴⁵⁶⁷⁸⁹]+", " ".join(s["text"]))) > len(s["footnotes"])]
    if missing:
        problems.append(f"footnote মেলেনি: {missing[:10]}")
    blob = " ".join(t for s in act["sections"] for t in s["text"])
    if re.search(r"[†‡Š‰]", blob):
        problems.append("Bijoy/ANSI লেখা থাকতে পারে")
    return problems


def main():
    OUT.joinpath("acts").mkdir(parents=True, exist_ok=True)
    PUBLIC.mkdir(parents=True, exist_ok=True)
    listing, index, report = [], [], []
    for meta in ACTS:
        act = parse(meta)
        if not act or not act["sections"]:
            report.append(f"- **{meta['titleBn']}** ({meta['id']}): পাওয়া যায়নি বা parse হয়নি")
            continue
        (OUT / "acts" / f"{act['slug']}.json").write_text(json.dumps(act, ensure_ascii=False))
        listing.append({k: act[k] for k in ("slug", "titleBn", "titleOriginal", "lang", "unit", "checkedAt")} | {"count": len(act["sections"])})
        for s in act["sections"]:
            row = {"a": act["slug"], "n": s["n"], "h": s["heading"] or s["text"][0][:90],
                   "t": " ".join(s["text"])[:500].lower()}
            if s["status"] != "in_force":
                row["x"] = 1
            index.append(row)
        problems = qa(act)
        report.append(f"- **{act['titleBn']}** ({act['id']}): {len(act['sections'])} ধারা" + ("; " + "; ".join(problems) if problems else "; সমস্যা নেই"))
    (OUT / "acts.json").write_text(json.dumps(listing, ensure_ascii=False, indent=1))
    (PUBLIC / "index.json").write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")))
    (ROOT / "ingestion/QA_REPORT.md").write_text("# QA report\n\n" + "\n".join(report) + "\n")
    print("\n".join(report))


if __name__ == "__main__":
    main()
