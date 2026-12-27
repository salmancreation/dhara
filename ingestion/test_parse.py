"""python3 -m unittest discover -s ingestion"""
import json, pathlib, tempfile, unittest

import parse

HERE = pathlib.Path(__file__).parent


class CrPC54(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with tempfile.TemporaryDirectory() as d:
            (pathlib.Path(d) / "act-75.html").write_bytes((HERE / "fixtures/crpc-54.html").read_bytes())
            old, parse.RAW = parse.RAW, pathlib.Path(d)
            try:
                meta = next(a for a in parse.ACTS if a["id"] == 75)
                cls.section = parse.parse(meta)["sections"][0]
            finally:
                parse.RAW = old

    def test_number_and_status(self):
        self.assertEqual(self.section["n"], "54")
        self.assertEqual(self.section["status"], "in_force")

    def test_footnote_keeps_amendment(self):
        self.assertIn("Act No. XI of 2026", self.section["footnotes"][0]["text"])

    def test_current_text(self):
        self.assertIn("reasons in writing", " ".join(self.section["text"]))


class PublishedData(unittest.TestCase):
    def test_published_crpc_54_is_current(self):
        path = parse.OUT / "acts/crpc.json"
        if not path.exists():
            self.skipTest("CrPC এখনো নামেনি")
        s = next(x for x in json.loads(path.read_text())["sections"] if x["n"] == "54")
        self.assertIn("Act No. XI of 2026", " ".join(f["text"] for f in s["footnotes"]))


if __name__ == "__main__":
    unittest.main()
