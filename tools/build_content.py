"""正式 Markdown 是唯一資料來源；以標題與表格結構擷取，未來不綁定 v3.0。"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
source = ROOT / "content/PROJECT_README.md"
md = source.read_text(encoding="utf-8")
sections=[]
matches=list(re.finditer(r"(?m)^## (.+)$",md))
for i,m in enumerate(matches):
    end=matches[i+1].start() if i+1<len(matches) else len(md)
    sections.append({"title":m.group(1),"body":md[m.end():end].strip()})
def get(prefix):
    return next(s for s in sections if s["title"].startswith(prefix))
def rows(s):
    for line in s.splitlines():
        if not line.startswith("|"): continue
        cells=[re.sub(r"\*\*|\x60","", x.strip()) for x in line.strip("|").split("|")]
        if not cells or re.fullmatch(r"[-: ]+",cells[0]): continue
        yield cells
def groups(s):
    result=[];current=None
    for line in s.splitlines():
        if line.startswith("### "):
            current={"title":line[4:],"items":[]};result.append(current)
        elif line.startswith("|") and current:
            cells = next(rows(line),None)
            if cells and len(cells)>=3 and re.match(r"^v\d",cells[0]):
                current["items"].append({"version":cells[0],"title":cells[1],"description":cells[2]})
    return [g for g in result if g["items"]]
version = re.search(r"\*\*正式版：([^（\s*]+)", md)
if not version: raise ValueError("缺少正式版本標示")
status=[{"role":r[0],"version":r[1],"description":r[2]} for r in rows(get("目前版本")["body"]) if len(r)>=3 and r[0]!="用途"]
history=groups(get("開發歷程")["body"])
# 最新研究、封存、未來規劃從目前版本表自動加入；歷史表已包含的版本不重複。
known={i["version"] for g in history for i in g["items"]}
extra=[]
for s in sorted(status, key=lambda row: row["version"].startswith(version.group(1)+" — ")):
    v=s["version"].split(" — ")[0]
    if v not in known and any(k in s["role"] for k in ["研究","封存","正式版"]):
        extra.append({"version":v,"title":s["role"],"description":s["description"]});known.add(v)
if extra:history.append({"title":"從手部互動研究到正式發布","items":extra})
# 自動尋找目前有數字 Part 路線圖表的版本章節，最後一份為最新規劃。
roadmap=[];roadmap_title="未來規劃"
for s in sections:
    if not re.match(r"v\d",s["title"]): continue
    candidates=[{"part":r[0],"title":r[1],"description":r[2]} for r in rows(s["body"]) if len(r)>=3 and r[0].isdigit()]
    if candidates:roadmap=candidates;roadmap_title=s["title"]
features=[]
for piece in re.split(r"(?m)^### ",get("正式版功能")["body"])[1:]:
    heading,_,body=piece.partition("\n")
    features.append({"title":heading.strip(),"markdown":body.strip().rstrip("-").strip()})
payload={"stable":version.group(1),"status":status,"history":history,"roadmap":roadmap,"roadmapTitle":roadmap_title,"features":features,"markdown":md}
assert status and history and roadmap and features, "文件結構不完整"
(ROOT/"data/project-data.js").write_text("// 自動生成：請修改 content/PROJECT_README.md 後執行 tools/build_content.py\nwindow.PROJECT_DATA = "+json.dumps(payload,ensure_ascii=False,indent=2)+";\n",encoding="utf-8")
print("正式版本：",payload["stable"],"｜功能",len(features),"｜歷史",sum(len(g["items"]) for g in history),"｜Roadmap",len(roadmap))
