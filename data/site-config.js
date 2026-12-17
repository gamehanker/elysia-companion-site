// 只管理展示網站本身的設定；正式技術資料在 content/PROJECT_README.md。
window.SITE_CONFIG = {
  repository: "https://github.com/gamehanker/elysia-companion-site",
  title: "艾莉的房間",
  subtitle: "Elysia · A Little World of Companionship",
  times: [
    {id:"morning", label:"清晨", icon:"☀", message:"早安呀♪ 今天也一起努力吧！"},
    {id:"afternoon", label:"午後", icon:"☕", message:"歡迎來到我的房間～要一起喝杯茶嗎？"},
    {id:"sunset", label:"黃昏", icon:"🌇", message:"辛苦啦，今天過得怎麼樣呢？"},
    {id:"night", label:"深夜", icon:"☾", message:"夜深了，記得也讓自己好好休息喔。"}
  ],
  animations: {
    wave:{label:"揮手",file:"wave.gif",duration:600,quote:"嗨～很高興見到你♪"},
    jump:{label:"跳躍",file:"jump.gif",duration:600,quote:"嘿咻！有精神了嗎？"},
    sit_swing:{label:"坐下",file:"sit_swing.gif",quote:"陪我坐一會兒吧。"},
    yawn_to_sleep:{label:"打哈欠",file:"yawn_to_sleep.gif",duration:1080,quote:"唔……有點想睡了。"},
    sleeping:{label:"睡覺",file:"sleeping.gif",quote:"晚安……呼……"}
  },
  teaQuotes:["喝茶的時候，世界好像也慢了下來呢。","今天的點心呢？我有點期待♪","不用急，慢慢來就好了。"],
  hotspots:[
    {id:"docs",label:"開發筆記",icon:"▤",x:10.5,y:35,detail:"完整技術文件"},
    {id:"history",label:"回憶相簿",icon:"♡",x:20,y:83,detail:"歷代開發紀錄"},
    {id:"pet",label:"艾莉",icon:"✦",x:43,y:65,detail:"角色互動"},
    {id:"sleep",label:"休息一下",icon:"☾",x:23,y:52,detail:"打哈欠與睡眠"},
    {id:"features",label:"功能展示",icon:"▣",x:89.6,y:36,detail:"二重螺旋與 AI 對話"},
    {id:"mobile",label:"手機連動",icon:"▯",x:92,y:51,detail:"私人連動與通知"},
    {id:"roadmap",label:"發布日曆",icon:"▦",x:93,y:16,detail:"正式版實測紀錄"},
    {id:"tea",label:"午後茶會",icon:"☕",x:91,y:73,detail:"隱藏角色台詞"},
    {id:"time",label:"窗外時光",icon:"☀",x:63,y:28,detail:"切換房間光影"}
  ]
};
