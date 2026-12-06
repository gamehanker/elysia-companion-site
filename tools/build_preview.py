"""可選：產生自包含 HTML，方便不解壓縮就能試用。正式維護仍使用多檔案專案。"""
import base64, mimetypes, json, re, sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
out=Path(sys.argv[1]) if len(sys.argv)>1 else root.parent/"Elysia_Room_Preview.html"
assets={}
for path in (root/"assets").rglob("*"):
    if path.is_file():
        key=path.relative_to(root).as_posix()
        mime=mimetypes.guess_type(path.name)[0] or "application/octet-stream"
        assets[key]="data:"+mime+";base64,"+base64.b64encode(path.read_bytes()).decode()
html=(root/"index.html").read_text(encoding="utf-8")
css=(root/"css/site.css").read_text(encoding="utf-8")
def css_asset(match):
    name=match.group(1)
    return "url('"+assets[name]+"')"
css=re.sub(r"url\(\.\./(assets/[^)]+)\)",css_asset,css)
html=html.replace('<link rel="stylesheet" href="css/site.css">','<style>\n'+css+'\n</style>')
for path,data in assets.items():
    html=html.replace('src="'+path+'"','src="'+data+'"')
md=(root/"content/PROJECT_README.md").read_bytes()
html=html.replace('href="content/PROJECT_README.md"','href="data:text/markdown;base64,'+base64.b64encode(md).decode()+'"')
js_assets="<script>window.PREVIEW_ASSETS="+json.dumps(assets,separators=(",",":"))+";</script>"
parts=[]
for name in ["vendor/marked.umd.js","data/project-data.js","data/site-config.js","js/app.js"]:
    src=(root/name).read_text(encoding="utf-8").replace("</script","<\\/script")
    parts.append("<script>\n"+src+"\n</script>")
    html=html.replace('<script defer src="'+name+'"></script>','')
# 執行時 DOM 已經完整建立、資料載入順序固定。
html=html.replace("</body>",js_assets+"\n"+"\n".join(parts)+"\n</body>")
out.write_text(html,encoding="utf-8")
print(out,out.stat().st_size)
