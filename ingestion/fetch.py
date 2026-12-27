"""bdlaws থেকে raw snapshot নামায়। একবারে একটি request, মাঝে ৪ সেকেন্ড, error-এ backoff।
ব্যবহার: python fetch.py 75 11 ...   (আগে থেকে সম্পূর্ণ ফাইল থাকলে বাদ দেয়)"""
import pathlib, subprocess, sys, time

BASE = "https://bdlaws.minlaw.gov.bd"
UA = "DharaBot/0.1 (legal-information prototype; polite fetch)"
RAW = pathlib.Path(__file__).parent / "raw"


def get(url, timeout=1800):
    # curl ব্যবহার করা হচ্ছে: সিস্টেমের certificate store দিয়ে TLS যাচাই হয়
    return subprocess.run(
        ["curl", "-sSf", "--compressed", "-A", UA, "-m", str(timeout), url],
        check=True, capture_output=True,
    ).stdout


def decode(body):
    """bdlaws কিছু পাতা UTF-16-এ, কিছু UTF-8-এ পাঠায়।"""
    if body[:2] in (b"\xff\xfe", b"\xfe\xff"):
        return body.decode("utf-16", errors="replace")
    if body[1:2] == b"\0" or body[:1] == b"\0":
        return body.decode("utf-16-le" if body[1:2] == b"\0" else "utf-16-be", errors="replace")
    return body.decode("utf-8", errors="replace")


def complete(page):
    """print পাতায় </html> থাকে না; নিচের copyright অংশ থাকলে পাতা সম্পূর্ণ।"""
    return "</html>" in page or 'class="copy-right' in page


def fetch(path, out, tries=4):
    target = RAW / out
    if target.exists() and complete(decode(target.read_bytes())):
        return True
    for n in range(tries):
        try:
            body = get(BASE + path)
            if not complete(decode(body)):
                raise IOError("incomplete page")
            target.write_bytes(body)
            print("ok", out, len(body), flush=True)
            return True
        except Exception as e:  # noqa: BLE001
            print("retry", out, n + 1, e, flush=True)
            time.sleep(10 * 2**n)
        finally:
            time.sleep(4)
    print("FAILED", out, flush=True)
    return False


if __name__ == "__main__":
    RAW.mkdir(exist_ok=True)
    fetch("/laws-of-bangladesh-chronological-index.html", "index.html")
    for act_id in sys.argv[1:]:
        fetch(f"/act-print-{act_id}.html", f"act-{act_id}.html")
