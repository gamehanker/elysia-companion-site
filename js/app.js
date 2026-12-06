"use strict";
(() => {
  const D = window.PROJECT_DATA, C = window.SITE_CONFIG;
  if (!D || !C || !window.marked) throw new Error("網站資料未載入");
  const $ = id => document.getElementById(id);
  const asset = path => window.PREVIEW_ASSETS?.[path] || path;
  const gifAsset = path => window.PREVIEW_ASSETS ? asset(path) : path+"?play="+Date.now();
  const esc = v => String(v ?? "").replace(/[&<>"']/g, x => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
  const button = (label, attr="", cls="secondary-btn") => `<button class="${cls}" ${attr}>${esc(label)}</button>`;
  const history = D.history.flatMap(g => g.items.map(i => ({...i,group:g.title})));
  const state = {time:1, auto:false, hints:true, anim:"wave", feature:0, history:0, roadmap:0, tea:0, petTimer:0, roomLayer:0, autoTimer:0, timeRequest:0};
  const dialog = $("sceneDialog");
  const body = $("sceneBody");
  const docContent = $("docContent");
  let lastFocus = null;

  function renderMarkdown(md, el) {
    // 只渲染隨網站打包、由專案維護者編輯的 Markdown；不接受訪客輸入。
    el.innerHTML = marked.parse(md,{gfm:true});
    for (const a of el.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href");
      if (/^(javascript|data|vbscript):/i.test(href)) { a.removeAttribute("href"); continue; }
      if (!/^(https?:|#|mailto:)/i.test(href)) a.href = C.repository + "/blob/main/" + href.replace(/^\.\//,"");
      if (!href.startsWith("#")) { a.target="_blank"; a.rel="noopener noreferrer"; }
    }
    for (const t of el.querySelectorAll("table")) {
      const wrap=document.createElement("div");wrap.className="table-scroll";t.replaceWith(wrap);wrap.append(t);
    }
  }

  function setMode(mode, scroll=true) {
    if (mode !== "docs") mode="room";
    if (dialog.open) dialog.close();
    $("roomView").hidden=mode!=="room"; $("docsView").hidden=mode!=="docs";
    for(const b of document.querySelectorAll("[data-mode]")){
      b.classList.toggle("active",b.dataset.mode===mode);b.setAttribute("aria-pressed",String(b.dataset.mode===mode));
    }
    if (location.hash !== "#"+mode) window.history.replaceState(null,"","#"+mode);
    if(scroll) window.scrollTo({top:0,behavior:"instant"});
  }

  function showScene(title, subtitle, html) {
    lastFocus=document.activeElement;
    $("sceneTitle").textContent=title;$("sceneEyebrow").textContent=subtitle;
    body.innerHTML=html;
    if(!dialog.open) dialog.showModal();
    dialog.scrollTop=0; $("closeScene").focus();
  }
  function quote(s){$("petQuote").textContent=s;}
  function setTime(i, fromAuto=false) {
    state.time=(i+C.times.length)%C.times.length;
    if (!fromAuto && state.auto) setAuto(false);
    const t=C.times[state.time], cur=state.roomLayer===0?$("roomBgA"):$("roomBgB"), next=state.roomLayer===0?$("roomBgB"):$("roomBgA");
    const url="assets/rooms/"+t.id+".webp";
    const request=++state.timeRequest;
    if (cur.dataset.room!==t.id) {
      const swap=()=>{if(request!==state.timeRequest)return;next.classList.add("visible");cur.classList.remove("visible");state.roomLayer=state.roomLayer===0?1:0;};
      next.dataset.room=t.id;next.src=asset(url);if(next.complete) swap(); else next.onload=swap;
    }
    $("roomTime").textContent=t.label;
    $("roomStage").dataset.time=t.id;
    for(const b of document.querySelectorAll("[data-time]")){b.classList.toggle("active",Number(b.dataset.time)===state.time);b.setAttribute("aria-pressed",String(Number(b.dataset.time)===state.time));}
    quote(t.message);
  }
  function localTime(){const h=new Date().getHours();return h>=5&&h<11?0:h>=11&&h<17?1:h>=17&&h<20?2:3}
  function setAuto(on){
    state.auto=on;$("autoTime").setAttribute("aria-pressed",String(on));$("autoTime").textContent=on?"✓ 已跟隨本地時間":"依照本地時間";clearInterval(state.autoTimer);
    if(on){setTime(localTime(),true);state.autoTimer=setInterval(()=>{if(localTime()!==state.time)setTime(localTime(),true)},60000);}
  }
  function playAnimation(name) {
    const a=C.animations[name];if(!a)return;
    clearTimeout(state.petTimer);state.anim=name;
    const path="assets/characters/"+a.file;
    $("petGif").src=gifAsset(path);$("petGif").alt="艾莉"+a.label;
    const sceneGif=$("scenePetGif");if(sceneGif){sceneGif.src=gifAsset(path);sceneGif.alt="艾莉"+a.label;}
    quote(a.quote);if($("scenePetQuote"))$("scenePetQuote").textContent=a.quote;
    if(name==="yawn_to_sleep")state.petTimer=setTimeout(()=>playAnimation("sleeping"),a.duration);
    else if(name==="jump"||name==="wave")state.petTimer=setTimeout(()=>{},a.duration);
  }
  function petScene() {
    const a=C.animations[state.anim];
    showScene("與艾莉相處","DESKTOP COMPANION",`<div class="pet-stage"><img id="scenePetGif" src="${esc(asset("assets/characters/"+a.file))}" alt="艾莉${esc(a.label)}"><div><span class="status-pill stable">角色動畫展示</span><h3>今天也要好好陪伴你♪</h3><p id="scenePetQuote">${esc(a.quote)}</p><div class="pet-controls">${Object.entries(C.animations).map(([id,v])=>button(v.label,`data-anim="${id}"`)).join("")}</div><p class="info-note">此處使用原始桌寵 GIF，為網頁展示，非 Windows 桌寵 Runtime。</p></div></div><div class="panel-info" id="petDetails"></div>`);
    renderMarkdown("### "+D.features[0].title+"\n"+D.features[0].markdown,$("petDetails"));
  }
  function featureScene(i=0) {
    state.feature=Math.max(0,Math.min(i,D.features.length-1));
    showScene("艾莉的電腦","FEATURE SHOWCASE",`<div class="scene-picture computer"><div class="screen-content" id="screenContent"></div></div><div class="tabs" id="featureTabs" role="tablist" aria-label="功能分類"></div><div class="panel-info" id="featureDetail"></div><p class="info-note">功能內容直接取自正式版本文件；開發封存與未發布項目請參閱相簿及完整技術文件。</p>`);
    renderFeature(state.feature);
  }
  function renderFeature(i) {
    state.feature=i;const f=D.features[i], title=f.title;
    $("featureTabs").innerHTML=D.features.map((x,n)=>`<button class="tab-btn ${n===i?"active":""}" role="tab" aria-selected="${n===i}" data-feature="${n}">${esc(x.title)}</button>`).join("");
    $("screenContent").innerHTML=`<div class="large-icon">✿</div><h3>${esc(title)}</h3><p>正式版本 ${esc(D.stable)} · 點選下方功能深入了解</p>`;
    renderMarkdown("### "+title+"\n"+f.markdown,$("featureDetail"));
  }
  function historyScene() {
    showScene("共同走過的回憶","ELYSIA'S JOURNEY",`<div class="scene-picture album"><div id="albumLeft" class="album-page left"></div><div id="albumRight" class="album-page right"></div></div><div class="album-controls">${button("← 上一頁","id=\"prevHistory\"","page-control")}<select id="historySelect" aria-label="跳至指定版本">${history.map((v,i)=>`<option value="${i}">${esc(v.version)} · ${esc(v.title)}</option>`).join("")}</select>${button("下一頁 →","id=\"nextHistory\"","page-control")}</div><div class="panel-info" id="historyInfo"></div><p class="info-note">開發文件與正式發布屬不同證據；有版本紀錄不等同存在獨立 Commit 或已正式發布。</p><button class="secondary-btn" data-action="docs-full">查看不刪減的完整歷史與技術文件 →</button>`);
    renderHistory(state.history);
  }
  function renderHistory(i) {
    i=Math.max(0,Math.min(history.length-1,i));state.history=i;const h=history[i];
    $("albumLeft").innerHTML=`<div class="eyebrow">MEMORY NO. ${String(i+1).padStart(2,"0")}</div><div class="version-big">${esc(h.version)}</div><h3>${esc(h.title)}</h3><p>${esc(h.group)}</p>`;
    $("albumRight").innerHTML=`<h3>那時的艾莉</h3><p>${esc(h.description)}</p>`;
    $("historyInfo").innerHTML=`<span class="status-pill">${i+1} / ${history.length}</span><h3>${esc(h.version)} · ${esc(h.title)}</h3><p>${esc(h.description)}</p><small>${esc(h.group)}</small>`;
    $("historySelect").value=String(i);$("prevHistory").disabled=i===0;$("nextHistory").disabled=i===history.length-1;
  }
  function roadmapScene() {
    showScene("未來的約定",D.roadmapTitle,`<div class="scene-picture calendar"><div class="calendar-grid" id="calendarGrid"></div></div><div class="panel-info" id="roadmapDetail"></div><p class="info-note">這些項目為產品化規劃，並非已發布功能。各 Part 的開發狀態以正式文件為準。</p><button class="secondary-btn" data-action="docs-full">閱讀完整路線圖與範圍 →</button>`);
    renderRoadmap(state.roadmap);
  }
  function renderRoadmap(i) {
    state.roadmap=i;let p=D.roadmap[i];
    $("calendarGrid").innerHTML=D.roadmap.map((x,n)=>`<button data-roadmap="${n}" class="calendar-task ${i===n?"active":""}" aria-pressed="${i===n}"><b>${esc(x.part)}</b>${esc(x.title.split("｜")[0])}</button>`).join("");
    $("roadmapDetail").innerHTML=`<span class="status-pill">Part ${esc(p.part)} · 規劃</span><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>`;
  }
  function notebookScene() {
    showScene("艾莉的開發筆記","DEVELOPER CENTER",`<div class="scene-picture notebook"><div class="album-page left"><div class="eyebrow">TECHNICAL DOCUMENTATION</div><h3>正式專案文件</h3><div class="version-big">${esc(D.stable)}</div><p>完整功能、歷史、驗收與已知限制。</p></div><div class="album-page right"><h3>目錄</h3><p>版本狀態<br>正式版功能<br>開發歷程<br>研究與封存<br>未來規劃<br>隱私與安全</p></div></div><div class="panel-info"><h3>完整技術文件</h3><p>正式 README 的全部文字、表格、連結與技術紀錄原樣保留，並提供搜尋、側邊目錄及 Markdown 下載。</p><button class="secondary-btn" data-action="docs-full">進入正式閱讀模式 →</button></div>`);
  }
  function mobileScene() {
    const feature=D.features.find(f=>/手機連動/.test(f.title));
    showScene("隨時知道艾莉的狀態","MOBILE LINK",`<div class="phone-demo"><div class="phone"><div class="phone-notch"></div><div class="phone-content"><span class="status-pill stable">示意畫面</span><p>✿ Elysia</p><b>連戰狀態</b><small>觀察中・不猜測未知事件</small><hr><b>私人連線</b><small>WebSocket / PWA Push</small><p><button id="simulatePush" class="secondary-btn">模擬通知</button></p><div id="pushResult" aria-live="polite"></div></div></div><div class="panel-info" id="mobileDetails"></div></div><p class="info-note">瀏覽器只展示模擬狀態，不連接個人裝置、不擷取遊戲畫面，也不發送真實推播。</p>`);
    if(feature)renderMarkdown("### "+feature.title+"\n"+feature.markdown,$("mobileDetails"));
  }
  function act(id) {
    switch(id){
      case "docs": notebookScene(); break;
      case "docs-full": setMode("docs");break;
      case "history": historyScene();break;
      case "pet": petScene(); break;
      case "sleep": playAnimation("yawn_to_sleep");break;
      case "features":featureScene(state.feature);break;
      case "mobile":mobileScene();break;
      case "roadmap":roadmapScene();break;
      case "tea":quote(C.teaQuotes[state.tea++%C.teaQuotes.length]);playAnimation("sit_swing");quote(C.teaQuotes[(state.tea-1)%C.teaQuotes.length]);break;
      case "time":setTime(state.time+1);break;
    }
  }

  function setupDoc(){
    renderMarkdown(D.markdown,docContent);
    const headings=Array.from(docContent.querySelectorAll("h1,h2,h3"));
    headings.forEach((h,i)=>{h.id="doc-"+i;});
    $("docToc").innerHTML=headings.filter(h=>h.tagName!=="H1").map(h=>`<a class="${h.tagName.toLowerCase()}" href="#${h.id}" data-doc-target="${h.id}">${esc(h.textContent)}</a>`).join("");
    $("docSearch").addEventListener("input",e=>{
      const q=e.target.value.trim().toLowerCase();const out=$("searchResults");
      docContent.querySelectorAll(".doc-match").forEach(n=>n.classList.remove("doc-match"));
      out.innerHTML="";if(!q)return;
      const hits=[];let heading=headings[0];
      for(const el of docContent.children){
        if(/^H[1-3]$/.test(el.tagName))heading=el;
        if(el.textContent.toLowerCase().includes(q)){
          const id="match-"+hits.length;
          el.dataset.matchId=id;el.classList.add("doc-match");
          hits.push({id,title:heading.textContent,el});
        }
      }
      out.innerHTML=`<b>找到 ${hits.length} 個段落</b>`+
        hits.slice(0,40).map(h=>`<a href="#${h.id}" data-match="${h.id}">${esc(h.title)} · ${esc(h.el.textContent.trim().slice(0,58))}…</a>`).join("");
      if(hits.length>40)out.insertAdjacentHTML("beforeend","<p>僅列出前 40 筆；全文仍保留。</p>");
    });
  }
  function init(){
    $("stableVersion").textContent=D.stable;$("footerVersion").textContent="正式版 "+D.stable+" · 展示網站";
    $("repoLink").href=C.repository;
    $("versionStrip").innerHTML=D.status.map((s,i)=>`<div class="version-card"><span class="status-pill ${i===0?"stable":""}">${esc(s.role)}</span><b>${esc(s.version)}</b><p>${esc(s.description)}</p></div>`).join("");
    $("timeButtons").innerHTML=C.times.map((t,i)=>`<button class="time-btn ${i===state.time?"active":""}" data-time="${i}" aria-pressed="${i===state.time}">${esc(t.icon)} ${esc(t.label)}</button>`).join("");
    $("hotspots").innerHTML=C.hotspots.map(h=>`<button class="hotspot" data-action="${esc(h.id)}" style="--x:${h.x}%;--y:${h.y}%" aria-label="${esc(h.label+"："+h.detail)}"><span class="mark" aria-hidden="true">${esc(h.icon)}</span><span class="tag">${esc(h.label)}</span></button>`).join("");
    $("quickGrid").innerHTML=C.hotspots.filter(h=>["docs","history","pet","features","mobile","roadmap","tea","sleep","time"].includes(h.id)).map(h=>`<button class="quick-card" data-action="${esc(h.id)}"><span class="quick-icon" aria-hidden="true">${esc(h.icon)}</span><span><b>${esc(h.label)}</b><small>${esc(h.detail)}</small></span></button>`).join("");
    for(let i=0;i<14;i++){let el=document.createElement("i");el.className="particle";el.style.cssText=`--left:${35+(i*17%40)}%;--top:${18+(i*13%55)}%;--speed:${4+i%5}s;--delay:-${i%6}s`;$("lightParticles").append(el);}
    setupDoc();
    document.addEventListener("click",e=>{
      const b=e.target.closest("button, a[data-doc-target],a[data-match]");
      if(!b)return;
      if(b.dataset.mode){setMode(b.dataset.mode);return}
      if(b.dataset.action){act(b.dataset.action);return}
      if(b.dataset.time!==undefined){setTime(Number(b.dataset.time));return}
      if(b.dataset.feature!==undefined){renderFeature(Number(b.dataset.feature));return}
      if(b.dataset.anim){playAnimation(b.dataset.anim);return}
      if(b.dataset.roadmap!==undefined){renderRoadmap(Number(b.dataset.roadmap));return}
      if(b.dataset.docTarget){e.preventDefault();document.getElementById(b.dataset.docTarget)?.scrollIntoView({block:"start"});return}
      if(b.dataset.match){e.preventDefault();docContent.querySelector('[data-match-id="'+b.dataset.match+'"]')?.scrollIntoView({block:"center"});return}
      switch(b.id){
        case "closeScene":dialog.close();break;
        case "prevHistory":renderHistory(state.history-1);break;
        case "nextHistory":renderHistory(state.history+1);break;
        case "petAvatar":playAnimation(state.anim==="wave"?"jump":"wave");break;
        case "autoTime":setAuto(!state.auto);break;
        case "toggleHints":state.hints=!state.hints;$("roomStage").classList.toggle("hints-hidden",!state.hints);b.setAttribute("aria-pressed",String(state.hints));b.textContent=state.hints?"✧ 顯示提示":"✧ 隱藏提示";break;
        case "simulatePush":$("pushResult").textContent="示意：已確認整批連戰結束（未送出真實推播）";break;
      }
    });
    body.addEventListener("change",e=>{if(e.target.id==="historySelect")renderHistory(Number(e.target.value));});
    dialog.addEventListener("close",()=>{if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})});
    dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
    window.addEventListener("hashchange",()=>{if(location.hash==="#docs"||location.hash==="#room")setMode(location.hash.slice(1),false);});
    setMode(location.hash==="#docs"?"docs":"room",false);
  }
  init();
})();
