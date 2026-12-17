"""不依賴瀏覽器或第三方套件的資料／靜態路徑驗證。"""
from pathlib import Path
import json,re
from html.parser import HTMLParser
root=Path(__file__).resolve().parents[1]
data=json.loads((root/"data/project-data.js").read_text(encoding="utf-8").split("window.PROJECT_DATA = ",1)[1].rstrip().removesuffix(";"))
md=(root/"content/PROJECT_README.md").read_text(encoding="utf-8")
assert data["markdown"]==md,"完整 README 有遺漏"
assert data["stable"] in md
assert len(data["features"])>=1 and all(f["markdown"] in md for f in data["features"])
assert all(i["version"] in md for g in data["history"] for i in g["items"])
assert all(i["description"] in md for i in data["roadmap"])
assert [f["title"] for f in data["features"][:2]] == ["二重螺旋", "AI 對話"]
assert data["history"][-1]["items"][-1]["version"] == data["stable"]
assert data["roadmapTitle"].startswith(data["stable"]+"｜")
class CheckHTML(HTMLParser):
    def __init__(self):super().__init__();self.ids=set();self.paths=[]
    def handle_starttag(self,tag,attrs):
        d=dict(attrs)
        if "id" in d:
            assert d["id"] not in self.ids
            self.ids.add(d["id"])
        for k in ["src","href"]:
            p=d.get(k,"")
            if p and not p.startswith(("#","http:","https:","data:","mailto:")):self.paths.append(p)
p=CheckHTML();p.feed((root/"index.html").read_text(encoding="utf-8"))
for f in p.paths:assert (root/f).exists(),f
cfg=(root/"data/site-config.js").read_text(encoding="utf-8")
for f in re.findall(r'file:"([^"]+\.gif)"',cfg):assert (root/"assets/characters"/f).is_file(),f
for name in ["morning","afternoon","sunset","night"]:assert (root/"assets/rooms"/(name+".webp")).is_file()
for f in re.findall(r"url\(\.\./([^\)]+)\)",(root/"css/site.css").read_text(encoding="utf-8")):assert (root/f).is_file(),f
print("PASS: 完整 Markdown、功能、版本、路線圖、靜態路徑與素材")
