"""Check published internal page links, fragment anchors and artifact boundaries."""
from html.parser import HTMLParser
from pathlib import Path
import json
from urllib.parse import quote, urljoin, urlsplit

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if tag == "a" and "href" in attrs:
            self.links.append(attrs["href"])

root = Path("dist")
prefix = "/care-link-docs/"
pages = {}
for file in root.rglob("*.html"):
    parser = Page()
    parser.feed(file.read_text())
    pages[file] = parser
topics = json.loads(Path("src/data/technical/topics.json").read_text())
for topic in topics:
    assert root / topic["route"] / "index.html" in pages, ("Missing technical page", topic["route"])
assert len(pages) >= 16 + len(topics), "Incomplete build"
assert root / "validate/index.html" not in pages, "Removed manual validation route must not be published"
assert (root / "pagefind/pagefind.js").exists(), "Missing search"
assert not (root / "design").exists()
assert not (root / "validation").exists()
# The published source ledger must preserve each source anchor and direct,
# revision-pinned GitHub URL without copying upstream source files.
manifest = json.loads(Path("validation/evidence/source-manifest.json").read_text())
ledger = pages[root / "references/index.html"]
for source in manifest["sources"]:
    project = source["project"]
    source_url = (manifest["repositories"][project] + "/blob/" +
                  manifest["baseline"][project] + "/" + quote(source["path"], safe="/"))
    assert "source-" + source["id"].lower() in ledger.ids, source["id"]
    assert source_url in ledger.links, ("Missing pinned source link", source["id"])
print(f"Verified {len(manifest['sources'])} direct pinned source links.")
errors = []
for file, page in pages.items():
    for link in page.links:
        if link.startswith(("https:", "http:", "mailto:")):
            continue
        url = urlsplit(urljoin("https://payzensecurity.ca" + prefix + str(file.relative_to(root)).removesuffix("index.html"), link))
        if not url.path.startswith(prefix):
            errors.append((file, link, "outside prefix"))
            continue
        dest = root / url.path.removeprefix(prefix)
        if dest.is_dir():
            dest /= "index.html"
        if not dest.is_file() or (url.fragment and dest in pages and url.fragment not in pages[dest].ids):
            errors.append((file, link, "unresolved"))
assert not errors, errors
print(f"Verified {len(pages)} HTML pages, internal links, anchors, search and artifact boundaries.")
