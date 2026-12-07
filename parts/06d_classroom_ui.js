/* ================= 电子云课堂 · 教学外壳 =================
   全部 DOM 与样式在运行时注入，避免与既有 global 样式相互覆盖。
   计算/渲染管线（分子、Cube、Crystal Lab）不在此文件中修改。
*/
const Classroom = (function (){
  "use strict";
  var CLASSROOM_CSS = "\n/* ================= 电子云课堂 · 教学外壳与整体 UI =================\n   仅由 06d_classroom_ui.js 注入；不改动原有分子 / 晶体 / Cube 计算管线。\n   CSS 约束：不新增外部字体与图片，沿用系统字体、CSS 渐变与内联 SVG。\n*/\n\n:root{\n  --class-paper:#f2ebdc;\n  --class-paper-2:#eadfc9;\n  --class-paper-3:#dfd0b4;\n  --class-ink:#18212c;\n  --class-ink-soft:#4f5b66;\n  --class-ink-faint:#7b8791;\n  --class-copper:#b25f2f;\n  --class-copper-2:#8d421c;\n  --class-copper-soft:#e6b184;\n  --class-teal:#2f7474;\n  --class-green:#3f7659;\n  --class-red:#a44836;\n  --class-line:rgba(24,33,44,.14);\n  --class-line-2:rgba(24,33,44,.26);\n  --class-serif:\"Songti SC\",\"STSong\",\"Noto Serif SC\",\"Source Han Serif SC\",\"SimSun\",Georgia,\"Times New Roman\",serif;\n  --class-sans:\"SF Pro Text\",\"SF Pro Display\",-apple-system,\"PingFang SC\",\"Segoe UI\",\"Microsoft YaHei\",system-ui,sans-serif;\n  --class-mono:\"SFMono-Regular\",\"SF Mono\",Menlo,Consolas,\"Liberation Mono\",monospace;\n  --top-h:62px;\n  color-scheme:dark;\n}\n\n/* ---------- 总览：顶栏 ---------- */\n#topbar.ec-top{\n  top:0;left:0;right:0;transform:none;width:100%;max-width:none;height:var(--top-h);\n  display:flex;align-items:center;gap:18px;padding:0 22px;pointer-events:auto;\n  background:linear-gradient(180deg,rgba(8,12,18,.94),rgba(6,9,14,.82));\n  border-bottom:1px solid rgba(242,235,220,.10);\n  backdrop-filter:blur(18px) saturate(1.15);-webkit-backdrop-filter:blur(18px) saturate(1.15);\n  z-index:50;\n}\n#topbar.ec-top .panel{background:transparent;border:0;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;border-radius:0;padding:0}\n#topbar.ec-top #brand{display:flex;align-items:center;gap:10px;pointer-events:auto;letter-spacing:0}\n.tc-logo{width:32px;height:32px;flex:none;display:grid;place-items:center;border:1px solid rgba(230,177,132,.38);\n  border-radius:10px;background:rgba(178,95,47,.10);color:var(--class-copper-soft)}\n.tc-logo svg{width:19px;height:19px}\n.tc-id{display:flex;flex-direction:column;gap:1px;min-width:0}\n.tc-id b{font-size:13px;font-weight:650;letter-spacing:.14em;color:#f3ecdf;white-space:nowrap}\n.tc-id em{font-style:normal;font-size:9px;letter-spacing:.08em;color:#8d99a6;white-space:nowrap;max-width:250px;overflow:hidden;text-overflow:ellipsis}\n#brand #particleCount{font:9px/1 var(--class-mono);color:#8d99a6;border:1px solid rgba(242,235,220,.14);\n  border-radius:999px;padding:3px 7px;margin-left:8px;white-space:nowrap}\n.tc-group{display:flex;align-items:center;gap:8px;padding-left:16px;border-left:1px solid rgba(242,235,220,.10);min-width:0}\n.tc-label{font-size:8px;letter-spacing:.18em;color:#6d7884;text-transform:uppercase;white-space:nowrap}\n#topbar.ec-top .seg{gap:2px;padding:2px;border:1px solid rgba(242,235,220,.10);border-radius:10px;background:rgba(255,255,255,.025)}\n#topbar.ec-top .seg-btn{border-radius:8px;padding:5px 11px;font-size:10px;letter-spacing:.5px;color:#8d99a6;\n  display:flex;flex-direction:column;align-items:center;gap:1px;min-width:56px;line-height:1.2}\n#topbar.ec-top .seg-btn b{font-size:10px;font-weight:550;letter-spacing:.5px}\n#topbar.ec-top .seg-btn span{font:7px/1.2 var(--class-mono);letter-spacing:.08em;color:#5b6672}\n#topbar.ec-top .seg-btn:hover{color:#dce6f2}\n#topbar.ec-top .seg-btn.active{background:rgba(124,199,255,.13);color:#f4f9ff;box-shadow:inset 0 0 0 1px rgba(124,199,255,.34)}\n#topbar.ec-top .seg-btn.active span{color:#8fc9f0}\n#qualitySeg .seg-btn{min-width:38px;padding:6px 8px}\n#qualitySeg .seg-btn b{font-size:9px}\n.tc-utils{margin-left:auto;display:flex;align-items:center;gap:8px;min-width:0}\n.tc-utils .panel{display:flex;align-items:center;padding:0}\n#topbar.ec-top #explainBtn{font-size:10px;letter-spacing:.5px;color:#8d99a6;border:1px solid rgba(242,235,220,.10);\n  border-radius:9px;padding:6px 9px;gap:5px;height:30px}\n#topbar.ec-top #explainBtn.on{color:#eadcff;background:rgba(184,147,255,.12);box-shadow:inset 0 0 0 1px rgba(184,147,255,.3)}\n#topbar.ec-top .cmap-sel{height:30px;border-color:rgba(242,235,220,.10);border-radius:9px;padding:4px 8px;font-size:9px}\n.tc-course{display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 12px;border-radius:9px;cursor:pointer;\n  border:1px solid rgba(230,177,132,.36);background:rgba(178,95,47,.13);color:#f3e6d8;font:10px/1 var(--class-sans);\n  letter-spacing:.1em;font-family:var(--class-sans);transition:all .18s;white-space:nowrap}\n.tc-course:hover{background:rgba(178,95,47,.24);border-color:rgba(230,177,132,.6)}\n.tc-course svg{width:14px;height:14px}\n.tc-proj{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:9px;cursor:pointer;\n  border:1px solid rgba(242,235,220,.10);background:transparent;color:#8d99a6;transition:all .18s}\n.tc-proj:hover{color:#f3ecdf;border-color:rgba(242,235,220,.3)}\n.tc-proj[aria-pressed=true]{color:#f3ecdf;background:rgba(178,95,47,.16);border-color:rgba(230,177,132,.45)}\n.tc-proj svg{width:15px;height:15px}\n.tc-progress{position:absolute;left:0;right:0;bottom:-1px;height:2px;background:transparent;overflow:hidden;opacity:0;transition:opacity .3s}\nbody.lesson-mode .tc-progress{opacity:1}\n.tc-progress i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--class-copper),var(--class-copper-soft));transition:width .4s ease}\n\n/* ---------- 总览：底部仪器台 ---------- */\n#classDock{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:40;\n  width:min(1240px,calc(100vw - 32px));display:grid;grid-template-columns:285px minmax(0,1fr);\n  background:rgba(7,11,16,.78);border:1px solid rgba(242,235,220,.12);border-radius:16px;\n  box-shadow:0 22px 70px rgba(0,0,0,.5);backdrop-filter:blur(18px) saturate(1.15);-webkit-backdrop-filter:blur(18px) saturate(1.15);\n  overflow:hidden;transition:width .35s ease,left .35s ease,right .35s ease}\nbody.lesson-mode #classDock{left:auto;right:16px;transform:none;width:calc(100vw - 406px);max-width:1240px}\n#classDock #legend{position:static;z-index:auto;max-width:none;width:auto;padding:12px 16px;border:0;border-right:1px solid rgba(242,235,220,.10);\n  border-radius:0;background:transparent;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;align-self:stretch;display:flex;flex-direction:column;justify-content:center}\n#classDock #legend .mol{font-size:10px;letter-spacing:.12em;margin-bottom:5px;gap:7px}\n#classDock #legend .formula{font-size:9px;max-width:150px}\n#classDock #legend .fxrow{gap:4px;margin-top:0}\n#classDock #legend .fx-badge{font-size:8px;padding:2px 7px}\n#classDock #legend .cmaprow{margin-top:7px;gap:5px}\n#classDock #legend .cmapbar{height:4px}\n#classDock #legend .cmaplabel{font-size:7px}\n#classDock #legend .densityhint{font-size:7px;margin-top:4px;line-height:1.5;color:#59636f}\n#bottomBar{position:static;left:auto;bottom:auto;transform:none;display:flex;align-items:center;gap:10px;min-width:0;padding:9px 12px}\n#moleculeBar{flex:1;min-width:0;max-width:none;max-height:76px;overflow:auto;display:flex;flex-wrap:wrap;gap:3px;justify-content:flex-start;padding:0;scrollbar-width:thin;scrollbar-color:#2b3748 transparent}\n#moleculeBar::-webkit-scrollbar{width:5px;height:5px}\n#moleculeBar::-webkit-scrollbar-thumb{background:#2b3748;border-radius:9px}\n.mol-chip{font-size:10px;padding:5px 9px;border-radius:8px;letter-spacing:.2px;color:#8995a2}\n.mol-chip .zh{font-size:8px}\n.mol-chip:hover{border-color:rgba(124,199,255,.22);color:#dce6f2}\n.mol-chip.active{background:rgba(124,199,255,.12);border-color:rgba(124,199,255,.32);box-shadow:none}\n.dock-tool{width:58px!important;height:52px!important;flex:0 0 58px!important;border-radius:12px!important;\n  display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:4px!important;\n  background:rgba(255,255,255,.03)!important;border:1px solid rgba(242,235,220,.10)!important;padding:0!important;color:#9aa6b3!important}\n.dock-tool svg{width:17px!important;height:17px!important}\n.dock-tool .dt-label{font:8px/1 var(--class-sans);letter-spacing:.4px;color:#7c8794;white-space:nowrap}\n.dock-tool:hover{color:#f3ecdf!important;border-color:rgba(242,235,220,.28)!important;background:rgba(255,255,255,.06)!important}\n.dock-tool:hover .dt-label{color:#dce6f2}\n.dock-tool.active{border-color:rgba(124,199,255,.5)!important;background:rgba(124,199,255,.12)!important}\n.dock-tool.active .dt-label{color:#dce6f2}\n#creatorBtn.dock-tool{color:#7cc7ff!important}\n#quantumBtn.dock-tool{color:#b893ff!important}\n#crystalBtn.dock-tool{color:#9ddccf!important;width:58px!important;height:52px!important;flex:0 0 58px!important;border-radius:12px!important}\n#disclaimer{bottom:128px;right:18px;font-size:8px;letter-spacing:.12em;color:#39424e}\nbody.lesson-mode #disclaimer{bottom:128px}\n\n/* ---------- 课程中心 ---------- */\n#classroom{position:fixed;inset:0;z-index:60;display:none;pointer-events:none;color:var(--class-ink);\n  font-family:var(--class-sans);-webkit-font-smoothing:antialiased}\n#classroom.open{display:block}\n#classroom .ch-paper{position:absolute;inset:0 auto 0 0;width:56%;display:flex;flex-direction:column;overflow:hidden;\n  pointer-events:auto;background-color:var(--class-paper);\n  background-image:\n    linear-gradient(rgba(24,33,44,.035) 1px,transparent 1px),\n    linear-gradient(90deg,rgba(24,33,44,.035) 1px,transparent 1px),\n    radial-gradient(120% 90% at 0% 0%,#f7f1e5 0%,#efe4d0 55%,#e7d9c1 100%);\n  background-size:28px 28px,28px 28px,100% 100%;\n  box-shadow:22px 0 70px rgba(0,0,0,.55);\n  animation:chPaperIn .5s cubic-bezier(.22,.9,.32,1) both}\n#classroom .ch-paper::after{content:\"\";position:absolute;top:0;right:0;bottom:0;width:1px;background:rgba(24,33,44,.30)}\n@keyframes chPaperIn{from{transform:translateX(-14px);opacity:.5}to{transform:none;opacity:1}}\n#classroom .ch-head{flex:none;height:72px;display:flex;align-items:center;gap:26px;padding:0 44px;border-bottom:1px solid var(--class-line);background:rgba(247,241,229,.55)}\n#classroom .ch-logo{display:flex;align-items:center;gap:11px;background:none;border:0;padding:0;cursor:pointer;color:inherit;text-align:left}\n#classroom .ch-mark{width:32px;height:32px;display:grid;place-items:center;border:1px solid rgba(24,33,44,.35);border-radius:9px;color:var(--class-copper);background:rgba(178,95,47,.05)}\n#classroom .ch-mark svg{width:19px;height:19px}\n#classroom .ch-logo b{display:block;font-family:var(--class-serif);font-size:16px;font-weight:700;letter-spacing:.12em;line-height:1.1}\n#classroom .ch-logo small{display:block;font:7px/1.4 var(--class-mono);letter-spacing:.18em;color:var(--class-ink-faint);margin-top:2px}\n#classroom .ch-nav{display:flex;align-items:center;gap:2px;margin-left:6px}\n#classroom .ch-nav button{background:none;border:0;font:10px/1 var(--class-sans);letter-spacing:.12em;color:var(--class-ink-faint);\n  padding:8px 11px;border-radius:7px;cursor:pointer;font-family:var(--class-sans);position:relative}\n#classroom .ch-nav button:hover{color:var(--class-ink);background:rgba(24,33,44,.05)}\n#classroom .ch-nav button.on{color:var(--class-ink);font-weight:600}\n#classroom .ch-nav button.on::after{content:\"\";position:absolute;left:11px;right:11px;bottom:2px;height:1px;background:var(--class-copper)}\n#classroom .ch-head-right{margin-left:auto;display:flex;align-items:center;gap:10px}\n#classroom .ch-proj{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 10px;border:1px solid var(--class-line-2);\n  background:transparent;border-radius:7px;color:var(--class-ink-soft);font:9px/1 var(--class-sans);letter-spacing:.08em;cursor:pointer;font-family:var(--class-sans)}\n#classroom .ch-proj:hover{background:rgba(24,33,44,.05);color:var(--class-ink)}\n#classroom .ch-proj svg{width:13px;height:13px}\n#classroom .ch-proj[aria-pressed=true]{background:rgba(178,95,47,.12);border-color:rgba(178,95,47,.55);color:var(--class-copper-2)}\n#classroom .ch-skip{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border:1px solid var(--class-ink);\n  background:var(--class-ink);color:var(--class-paper);border-radius:7px;font:9px/1 var(--class-sans);letter-spacing:.1em;cursor:pointer;font-family:var(--class-sans);transition:all .18s}\n#classroom .ch-skip:hover{background:var(--class-copper-2);border-color:var(--class-copper-2)}\n#classroom .ch-scroll{flex:1;min-height:0;overflow:auto;padding:38px 52px 26px;scrollbar-width:thin;scrollbar-color:rgba(24,33,44,.3) transparent}\n#classroom .ch-scroll::-webkit-scrollbar{width:9px}\n#classroom .ch-scroll::-webkit-scrollbar-thumb{background:rgba(24,33,44,.22);border-radius:9px;border:3px solid var(--class-paper)}\n#classroom .ch-hero{max-width:660px;animation:chRise .6s .08s cubic-bezier(.22,.9,.32,1) both}\n@keyframes chRise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}\n#classroom .ch-eyebrow{display:flex;align-items:center;gap:10px;font:8px/1 var(--class-mono);letter-spacing:.22em;color:var(--class-copper);text-transform:uppercase}\n#classroom .ch-eyebrow::before{content:\"\";width:30px;height:1px;background:var(--class-copper)}\n#classroom .ch-eyebrow span{color:var(--class-ink-faint);letter-spacing:.12em}\n#classroom h1{font-family:var(--class-serif);font-size:clamp(42px,4.25vw,64px);font-weight:700;line-height:1.08;\n  letter-spacing:-.015em;color:var(--class-ink);margin:18px 0 16px}\n#classroom h1 em{font-style:normal;color:var(--class-copper);position:relative;display:inline-block;z-index:0}\n#classroom h1 em::after{content:\"\";position:absolute;left:0;right:0;bottom:2px;height:5px;background:rgba(178,95,47,.16);z-index:-1}\n#classroom .ch-lead{max-width:540px;font-size:12.5px;line-height:1.95;color:var(--class-ink-soft);letter-spacing:.02em}\n#classroom .ch-cta{display:flex;align-items:center;gap:16px;margin-top:24px}\n#classroom .ch-start{display:inline-flex;align-items:center;gap:12px;height:44px;padding:0 20px;border-radius:999px;\n  border:1px solid var(--class-copper-2);background:var(--class-copper-2);color:#fbf4e8;font:11px/1 var(--class-sans);\n  letter-spacing:.1em;cursor:pointer;font-family:var(--class-sans);box-shadow:0 8px 22px rgba(141,66,28,.24);transition:all .2s}\n#classroom .ch-start:hover{background:#6f3114;border-color:#6f3114;transform:translateY(-1px);box-shadow:0 10px 28px rgba(141,66,28,.32)}\n#classroom .ch-start b{font-weight:500}\n#classroom .ch-start span{font-size:14px;line-height:1}\n#classroom .ch-explore{background:none;border:0;border-bottom:1px solid var(--class-line-2);border-radius:0;padding:2px 0;\n  color:var(--class-ink-soft);font:10px/1.4 var(--class-sans);letter-spacing:.08em;cursor:pointer;font-family:var(--class-sans);transition:all .18s}\n#classroom .ch-explore:hover{color:var(--class-copper-2);border-color:var(--class-copper-2)}\n#classroom .ch-meta{display:flex;align-items:center;gap:18px;margin-top:22px;font:9px/1 var(--class-mono);letter-spacing:.06em;color:var(--class-ink-faint)}\n#classroom .ch-meta b{font-size:13px;color:var(--class-ink);font-weight:600;margin-right:3px}\n#classroom .ch-meta .dot{width:2px;height:2px;border-radius:50%;background:var(--class-ink-faint)}\n#classroom .ch-meta .ch-done{margin-left:auto;display:flex;align-items:center;gap:7px;color:var(--class-ink-soft)}\n#classroom .ch-done .bar{width:64px;height:2px;background:rgba(24,33,44,.16);overflow:hidden;border-radius:2px}\n#classroom .ch-done .bar i{display:block;height:100%;background:var(--class-copper);width:0}\n#classroom .ch-catalog{margin-top:24px;animation:chRise .6s .16s cubic-bezier(.22,.9,.32,1) both}\n#classroom .ch-cat-head{display:flex;align-items:baseline;justify-content:space-between;border-bottom:1px solid var(--class-line-2);padding-bottom:9px}\n#classroom .ch-cat-head h2{font-family:var(--class-serif);font-size:18px;font-weight:700;letter-spacing:.06em;margin:0}\n#classroom .ch-cat-head span{font:8px/1 var(--class-mono);letter-spacing:.14em;color:var(--class-ink-faint)}\n#classroom .ch-unit{margin-top:12px}\n#classroom .ch-unit-head{display:flex;align-items:center;gap:9px;margin-bottom:2px}\n#classroom .ch-unit-no{font:8px/1 var(--class-mono);color:var(--class-copper);letter-spacing:.1em}\n#classroom .ch-unit-title{font:10px/1.4 var(--class-sans);font-weight:650;letter-spacing:.12em;color:var(--class-ink)}\n#classroom .ch-unit-sub{font:8px/1.4 var(--class-sans);color:var(--class-ink-faint);letter-spacing:.03em}\n#classroom .ch-lesson{display:grid;grid-template-columns:30px minmax(0,1fr) 44px 62px 12px;align-items:center;gap:12px;\n  width:100%;padding:7px 4px;border:0;border-top:1px solid var(--class-line);background:transparent;cursor:pointer;\n  text-align:left;color:var(--class-ink);font-family:var(--class-sans);transition:background .18s,padding .18s}\n#classroom .ch-lesson:hover{background:rgba(178,95,47,.055);padding-left:9px;padding-right:9px}\n#classroom .ch-lesson .num{font:9px/1 var(--class-mono);color:var(--class-ink-faint);letter-spacing:.06em}\n#classroom .ch-lesson .body{min-width:0;display:flex;flex-direction:column;gap:1px}\n#classroom .ch-lesson .body b{font-size:12.5px;font-weight:600;letter-spacing:.02em}\n#classroom .ch-lesson .body em{font:7px/1.4 var(--class-mono);font-style:normal;letter-spacing:.12em;color:var(--class-ink-faint);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#classroom .ch-lesson .min{font:8px/1 var(--class-mono);color:var(--class-ink-faint);text-align:right}\n#classroom .ch-lesson .state{font:8px/1 var(--class-sans);letter-spacing:.06em;text-align:right;color:var(--class-ink-faint)}\n#classroom .ch-lesson .state.done{color:var(--class-green)}\n#classroom .ch-lesson .state.current{color:var(--class-copper)}\n#classroom .ch-lesson .arrow{font:13px/1 var(--class-sans);color:var(--class-ink-faint);transition:transform .18s,color .18s}\n#classroom .ch-lesson:hover .arrow{transform:translateX(3px);color:var(--class-copper)}\n#classroom .ch-lesson.done .num{color:var(--class-green)}\n#classroom .ch-lesson.current{background:rgba(178,95,47,.04)}\n#classroom .ch-foot{display:flex;justify-content:space-between;gap:18px;margin-top:16px;padding-top:10px;border-top:1px solid var(--class-line);\n  font:7.5px/1.5 var(--class-mono);letter-spacing:.06em;color:var(--class-ink-faint)}\n#classroom .ch-reset{background:none;border:0;padding:0;color:var(--class-ink-faint);font:7.5px/1.5 var(--class-mono);letter-spacing:.06em;cursor:pointer;text-decoration:underline;text-underline-offset:3px;font-family:var(--class-mono)}\n#classroom .ch-reset:hover{color:var(--class-red)}\n#classroom .ch-stage{position:absolute;inset:0 0 0 56%;pointer-events:none;z-index:0;overflow:hidden}\n#classroom .ch-stage::before{content:\"\";position:absolute;inset:0;background:\n  linear-gradient(90deg,rgba(4,6,10,.55) 0%,rgba(4,6,10,0) 14%),\n  radial-gradient(80% 70% at 55% 50%,transparent 40%,rgba(4,6,10,.35) 100%)}\n#classroom .ch-live{position:absolute;top:26px;right:30px;display:flex;align-items:center;gap:7px;\n  font:8px/1 var(--class-mono);letter-spacing:.18em;color:rgba(242,235,220,.6)}\n#classroom .ch-live i{width:5px;height:5px;border-radius:50%;background:var(--class-copper-soft);box-shadow:0 0 9px var(--class-copper-soft);animation:chPulse 2.2s infinite}\n@keyframes chPulse{50%{opacity:.35}}\n#classroom .ch-name{position:absolute;left:26px;bottom:30px;color:#f2ebdc}\n#classroom .ch-name b{display:block;font-family:var(--class-serif);font-size:22px;letter-spacing:.12em;font-weight:600}\n#classroom .ch-name span{display:block;font:8px/1.6 var(--class-mono);letter-spacing:.14em;color:rgba(242,235,220,.55);margin-top:3px}\n#classroom .ch-note{position:absolute;font:8px/1.5 var(--class-mono);letter-spacing:.12em;color:rgba(242,235,220,.62);display:flex;align-items:center;gap:8px;white-space:nowrap}\n#classroom .ch-note i{display:block;width:48px;height:1px;background:rgba(242,235,220,.32)}\n#classroom .ch-note b{font-weight:400;color:rgba(242,235,220,.88);letter-spacing:.08em}\n#classroom .ch-note.n1{top:25%;left:7%}\n#classroom .ch-note.n2{top:60%;right:6%;flex-direction:row-reverse;text-align:right}\n#classroom .ch-note.n3{top:72%;left:11%}\n#classroom .ch-stage-foot{position:absolute;right:30px;bottom:30px;font:7.5px/1 var(--class-mono);letter-spacing:.1em;color:rgba(242,235,220,.42);writing-mode:vertical-rl}\n\n/* ---------- 课堂侧栏 ---------- */\n#lessonRail{position:fixed;top:var(--top-h);left:0;bottom:0;width:374px;z-index:52;display:flex;flex-direction:column;\n  background-color:var(--class-paper);background-image:\n    linear-gradient(rgba(24,33,44,.028) 1px,transparent 1px),\n    radial-gradient(120% 80% at 0% 0%,#f7f1e5 0%,#efe4d0 58%,#e8dcc6 100%);\n  background-size:24px 24px,100% 100%;\n  border-right:1px solid rgba(24,33,44,.25);box-shadow:20px 0 60px rgba(0,0,0,.42);\n  color:var(--class-ink);font-family:var(--class-sans);transform:translateX(-104%);pointer-events:none;\n  transition:transform .42s cubic-bezier(.22,.9,.32,1)}\nbody.lesson-mode #lessonRail{transform:none;pointer-events:auto}\n#lessonRail::after{content:\"\";position:absolute;top:0;right:-22px;bottom:0;width:22px;background:linear-gradient(90deg,rgba(0,0,0,.28),transparent);pointer-events:none}\n#lessonRail .lr-head{flex:none;padding:20px 24px 12px;position:relative}\n#lessonRail .lr-crumb{display:flex;justify-content:space-between;gap:10px;padding-right:28px;font:8px/1.4 var(--class-mono);letter-spacing:.12em;color:var(--class-ink-faint);text-transform:uppercase}\n#lessonRail .lr-crumb b{color:var(--class-copper);font-weight:400}\n#lessonRail .lr-close{position:absolute;top:16px;right:16px;width:24px;height:24px;display:grid;place-items:center;\n  border:1px solid var(--class-line);background:transparent;border-radius:50%;color:var(--class-ink-faint);cursor:pointer;font-size:10px;line-height:1}\n#lessonRail .lr-close:hover{color:var(--class-ink);border-color:var(--class-line-2)}\n#lessonRail h2{font-family:var(--class-serif);font-size:27px;line-height:1.18;font-weight:700;letter-spacing:-.01em;margin:12px 0 6px;padding-right:26px}\n#lessonRail .lr-question{font-size:11.5px;line-height:1.7;color:var(--class-ink-soft);font-style:italic;letter-spacing:.01em}\n#lessonRail .lr-progress{height:2px;background:rgba(24,33,44,.12);flex:none;margin:0 24px}\n#lessonRail .lr-progress i{display:block;height:100%;background:var(--lr-accent,var(--class-copper));width:0;transition:width .35s ease}\n#lessonRail .lr-steps{display:flex;gap:4px;padding:12px 20px 10px;flex:none;border-bottom:1px solid var(--class-line)}\n#lessonRail .lr-step{flex:1;min-width:0;border:0;background:transparent;border-top:2px solid transparent;padding:6px 2px 4px;\n  cursor:pointer;text-align:left;font-family:var(--class-sans);color:var(--class-ink-faint);transition:all .18s}\n#lessonRail .lr-step .n{display:block;font:8px/1 var(--class-mono);letter-spacing:.08em;margin-bottom:3px}\n#lessonRail .lr-step .t{display:block;font-size:8.5px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#lessonRail .lr-step:hover{color:var(--class-ink)}\n#lessonRail .lr-step.seen .n{color:var(--class-ink-soft)}\n#lessonRail .lr-step.active{border-top-color:var(--lr-accent,var(--class-copper));color:var(--class-ink)}\n#lessonRail .lr-step.active .n{color:var(--lr-accent,var(--class-copper))}\n#lessonRail .lr-step.ok .n::after{content:\"✓\";margin-left:4px;color:var(--class-green);font-size:8px}\n#lessonRail .lr-scroll{flex:1;min-height:0;overflow:auto;padding:16px 24px 20px;scrollbar-width:thin;scrollbar-color:rgba(24,33,44,.28) transparent}\n#lessonRail .lr-scroll::-webkit-scrollbar{width:8px}\n#lessonRail .lr-scroll::-webkit-scrollbar-thumb{background:rgba(24,33,44,.20);border-radius:9px;border:2px solid var(--class-paper)}\n#lessonRail .lr-kicker{font:8px/1 var(--class-mono);letter-spacing:.14em;color:var(--lr-accent,var(--class-copper));text-transform:uppercase}\n#lessonRail .lr-scroll h3{font-family:var(--class-serif);font-size:21px;line-height:1.25;font-weight:700;margin:8px 0 10px;color:var(--class-ink)}\n#lessonRail .lr-body{font-size:12px;line-height:1.9;color:#3e4a55;letter-spacing:.01em}\n#lessonRail .lr-body b{color:var(--class-ink);font-weight:650}\n#lessonRail .lr-observe,#lessonRail .lr-try{margin-top:14px;padding:10px 12px;border-radius:0 8px 8px 0;background:rgba(178,95,47,.065);border-left:2px solid var(--class-copper)}\n#lessonRail .lr-try{background:rgba(47,116,116,.055);border-left-color:var(--class-teal)}\n#lessonRail .lr-observe .k,#lessonRail .lr-try .k{display:block;font:8px/1 var(--class-mono);letter-spacing:.12em;color:var(--class-copper);margin-bottom:4px}\n#lessonRail .lr-try .k{color:var(--class-teal)}\n#lessonRail .lr-observe p,#lessonRail .lr-try p{margin:0;font-size:10.5px;line-height:1.75;color:#4d5a64}\n#lessonRail .lr-launch{margin-top:14px;padding:11px 12px;border:1px solid var(--lr-accent,var(--class-copper));border-radius:9px;background:rgba(178,95,47,.06)}\n#lessonRail .lr-launch button{width:100%;height:34px;border:0;border-radius:7px;background:var(--lr-accent,var(--class-copper));color:#fbf4e8;font:10px/1 var(--class-sans);letter-spacing:.06em;cursor:pointer;font-family:var(--class-sans)}\n#lessonRail .lr-launch button:hover{filter:brightness(1.08)}\n#lessonRail .lr-launch p{margin:7px 0 0;font-size:9px;line-height:1.65;color:var(--class-ink-faint)}\n#lessonRail .lr-cmap{margin-top:14px;padding:10px 12px;border:1px solid var(--class-line);border-radius:9px;background:rgba(255,255,255,.24)}\n#lessonRail .lr-cmap .k{display:block;font:8px/1 var(--class-mono);letter-spacing:.12em;color:var(--lr-accent,var(--class-copper));margin-bottom:7px}\n#lessonRail .lr-cmap-btns{display:flex;flex-wrap:wrap;gap:4px}\n#lessonRail .lr-cmap-btn{border:1px solid var(--class-line);background:rgba(255,255,255,.3);color:#5b6672;font:8px/1 var(--class-sans);padding:5px 7px;border-radius:999px;cursor:pointer;font-family:var(--class-sans);letter-spacing:.02em}\n#lessonRail .lr-cmap-btn:hover{border-color:var(--lr-accent,var(--class-copper))}\n#lessonRail .lr-cmap-btn.on{border-color:var(--lr-accent,var(--class-copper));background:var(--lr-accent,var(--class-copper));color:#fff}\n#lessonRail .lr-goals{margin:0 0 14px;padding:10px 12px;border:1px solid var(--class-line);border-radius:8px;background:rgba(255,255,255,.24)}\n#lessonRail .lr-goals .k{display:block;font:8px/1 var(--class-mono);letter-spacing:.12em;color:var(--lr-accent,var(--class-copper));margin-bottom:6px}\n#lessonRail .lr-goals ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}\n#lessonRail .lr-goals li{position:relative;padding-left:12px;font-size:10px;line-height:1.6;color:#4d5a64}\n#lessonRail .lr-goals li::before{content:\"·\";position:absolute;left:2px;color:var(--lr-accent,var(--class-copper));font-weight:700}\n#lessonRail .lr-quiz{margin-top:20px;padding-top:16px;border-top:1px solid var(--class-line)}\n#lessonRail .lr-qhead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:9px}\n#lessonRail .lr-qhead .k{font:8px/1 var(--class-mono);letter-spacing:.12em;color:var(--lr-accent,var(--class-copper))}\n#lessonRail .lr-qhead .pts{font:8px/1 var(--class-mono);color:var(--class-ink-faint)}\n#lessonRail .lr-q{font-family:var(--class-serif);font-size:15.5px;line-height:1.45;font-weight:700;margin:0 0 10px;color:var(--class-ink)}\n#lessonRail .lr-opt{display:flex;align-items:flex-start;gap:9px;width:100%;padding:9px 10px;margin-bottom:6px;border:1px solid var(--class-line);\n  border-radius:8px;background:rgba(255,255,255,.32);color:#3e4a55;font:10.5px/1.5 var(--class-sans);text-align:left;cursor:pointer;\n  font-family:var(--class-sans);transition:all .16s}\n#lessonRail .lr-opt .k{width:16px;height:16px;flex:none;display:grid;place-items:center;border:1px solid var(--class-line-2);border-radius:50%;\n  font:8px/1 var(--class-mono);color:var(--class-ink-faint);margin-top:1px;transition:all .16s}\n#lessonRail .lr-opt:hover{border-color:var(--lr-accent,var(--class-copper));background:rgba(178,95,47,.055)}\n#lessonRail .lr-opt.sel{border-color:var(--class-line-2);background:rgba(24,33,44,.035)}\n#lessonRail .lr-opt.correct{border-color:rgba(63,118,89,.55);background:rgba(63,118,89,.08)}\n#lessonRail .lr-opt.correct .k{background:var(--class-green);border-color:var(--class-green);color:#fff}\n#lessonRail .lr-opt.wrong{border-color:rgba(164,72,54,.45);background:rgba(164,72,54,.06)}\n#lessonRail .lr-opt.wrong .k{background:var(--class-red);border-color:var(--class-red);color:#fff}\n#lessonRail .lr-feedback{display:none;margin-top:8px;padding:9px 11px;border-radius:8px;font-size:10px;line-height:1.75;color:#4d5a64;background:rgba(24,33,44,.04);border:1px dashed var(--class-line-2)}\n#lessonRail .lr-feedback.show{display:block}\n#lessonRail .lr-feedback b{color:var(--class-green)}\n#lessonRail .lr-feedback.bad b{color:var(--class-red)}\n#lessonRail .lr-foot{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 20px;border-top:1px solid var(--class-line);\n  background:rgba(242,235,220,.86);backdrop-filter:blur(8px)}\n#lessonRail .lr-pos{font:8px/1 var(--class-mono);letter-spacing:.1em;color:var(--class-ink-faint)}\n#lessonRail .lr-nav{display:inline-flex;align-items:center;gap:5px;height:30px;padding:0 11px;border-radius:7px;border:1px solid var(--class-line-2);\n  background:transparent;color:var(--class-ink-soft);font:9px/1 var(--class-sans);letter-spacing:.06em;cursor:pointer;font-family:var(--class-sans);transition:all .18s}\n#lessonRail .lr-nav:hover{color:var(--class-ink);border-color:var(--class-ink-soft)}\n#lessonRail .lr-nav[disabled]{opacity:.3;pointer-events:none}\n#lessonRail .lr-nav.primary{background:var(--class-copper-2);border-color:var(--class-copper-2);color:#fbf4e8}\n#lessonRail .lr-nav.primary:hover{background:#6f3114;border-color:#6f3114;color:#fff}\n#lessonRail .lr-complete{padding:22px 0 6px;text-align:center;animation:chRise .4s ease both}\n#lessonRail .lr-stamp{width:62px;height:62px;margin:0 auto 16px;border-radius:50%;display:grid;place-items:center;\n  border:1px solid rgba(63,118,89,.6);color:var(--class-green);font-family:var(--class-serif);font-size:26px;background:rgba(63,118,89,.06);\n  box-shadow:0 0 0 6px rgba(63,118,89,.035)}\n#lessonRail .lr-complete h3{font-size:24px;margin:0 0 6px}\n#lessonRail .lr-complete .lr-kicker{display:block;margin-bottom:4px}\n#lessonRail .lr-takeaway{margin:16px 0;padding:14px 16px;border:1px solid var(--class-line);background:rgba(255,255,255,.32);border-radius:10px;\n  font-size:11px;line-height:1.85;color:#3e4a55;text-align:left}\n#lessonRail .lr-takeaway .k{display:block;font:8px/1 var(--class-mono);letter-spacing:.12em;color:var(--class-copper);margin-bottom:5px}\n#lessonRail .lr-complete-actions{display:flex;flex-direction:column;gap:7px;margin-top:16px}\n#lessonRail .lr-complete-actions .lr-nav{justify-content:center;height:34px}\n#lessonRail .lr-review{margin-top:8px;color:var(--class-ink-faint);font-size:9px;background:none;border:0;cursor:pointer;font-family:var(--class-sans);text-decoration:underline;text-underline-offset:3px}\n\n/* ---------- 现有左侧面板在课堂中的位置 ---------- */\nbody.lesson-mode #creator,body.lesson-mode #quantumPanel{left:390px;top:calc(var(--top-h) + 14px);max-height:calc(100dvh - var(--top-h) - 144px);z-index:35}\n#creator,#quantumPanel{top:calc(var(--top-h) + 14px);max-height:calc(100dvh - var(--top-h) - 144px)}\n#infoCard{top:calc(var(--top-h) + 14px)}\n#toast{top:calc(var(--top-h) + 12px)}\n#debugPanel{bottom:132px}\nbody.classroom-open #topbar,body.classroom-open #classDock,body.classroom-open #disclaimer,body.classroom-open #densityTag,body.classroom-open #popover,body.classroom-open #infoCard{display:none!important}\nbody.classroom-open #creator,body.classroom-open #quantumPanel{display:none!important}\n\n/* ---------- 投影模式 ---------- */\nbody.projector #topbar.ec-top #brand .tc-id b{font-size:15px}\nbody.projector #lessonRail{width:430px}\nbody.projector #lessonRail h2{font-size:30px}\nbody.projector #lessonRail .lr-body{font-size:13.5px;line-height:1.95}\nbody.projector #lessonRail .lr-observe p,body.projector #lessonRail .lr-try p{font-size:12px}\nbody.projector #lessonRail .lr-opt{font-size:12px;padding:11px 12px}\nbody.projector #lessonRail .lr-q{font-size:18px}\nbody.projector.lesson-mode #classDock{width:calc(100vw - 462px)}\nbody.projector #classroom h1{font-size:clamp(48px,4.8vw,72px)}\nbody.projector #classroom .ch-lead{font-size:14px}\nbody.projector #classroom .ch-lesson .body b{font-size:14px}\nbody.projector #classroom .ch-lesson{padding-top:11px;padding-bottom:11px}\n\n/* ---------- 响应式 ---------- */\n@media (max-width:1320px){\n  #classDock{grid-template-columns:248px minmax(0,1fr)}\n  #classDock #legend .densityhint{display:none}\n  #classroom .ch-paper{width:58%}\n  #classroom .ch-stage{left:58%}\n  body.lesson-mode #classDock{width:calc(100vw - 406px)}\n}\n@media (max-width:1180px){\n  #topbar.ec-top{gap:10px;padding:0 14px}\n  #topbar.ec-top .tc-label{display:none}\n  #topbar.ec-top .tc-group{padding-left:10px;gap:4px}\n  #topbar.ec-top .seg-btn{min-width:44px;padding:5px 7px}\n  #topbar.ec-top .seg-btn span{display:none}\n  #qualitySeg{display:none!important}\n  #topbar.ec-top .tc-utils > .tc-explain{display:none!important}\n  #topbar.ec-top .tc-course{width:32px;justify-content:center;padding:0}\n  #topbar.ec-top .tc-course span{display:none}\n  #classroom .ch-nav{display:none}\n  #classroom .ch-head{padding:0 32px;gap:16px}\n  #classDock{grid-template-columns:minmax(0,1fr)}\n  #classDock #legend{display:none}\n  body.lesson-mode #classDock{width:calc(100vw - 406px)}\n  #classroom h1{font-size:48px}\n  #classroom .ch-scroll{padding:32px 40px 24px}\n}\n@media (max-width:900px){\n  :root{--top-h:56px}\n  #topbar.ec-top{height:var(--top-h);flex-wrap:nowrap;gap:8px;padding:0 10px;align-content:center}\n  #topbar.ec-top .tc-utils{display:flex!important;margin-left:auto;gap:4px}\n  #topbar.ec-top .tc-utils > .panel{display:none!important}\n  #topbar.ec-top .tc-group{padding-left:0;border-left:0;gap:0}\n  #topbar.ec-top .tc-group .tc-label{display:none}\n  #topbar.ec-top #brand{flex:0 1 auto;min-width:0;gap:7px}\n  #topbar.ec-top #brand .tc-logo{width:26px;height:26px;border-radius:8px}\n  #topbar.ec-top #brand #particleCount{display:none}\n  .tc-id b{font-size:11px;letter-spacing:.08em}\n  .tc-id em{display:none}\n  #topbar.ec-top .seg-btn{min-width:42px;padding:3px 5px}\n  #topbar.ec-top .seg-btn span{display:none}\n  #topbar.ec-top .seg-btn b{font-size:9px}\n  #qualitySeg{display:none!important}\n  .tc-course{width:30px;height:28px;padding:0;justify-content:center;display:inline-flex!important}\n  .tc-course span{display:none}\n  .tc-proj{display:none}\n  #classDock{bottom:8px;width:calc(100vw - 16px);grid-template-columns:minmax(0,1fr);border-radius:13px}\n  #classDock #legend{display:none}\n  #bottomBar{padding:6px 8px;gap:6px}\n  #moleculeBar{flex-wrap:nowrap;overflow-x:auto;max-height:none;padding:0}\n  .mol-chip{flex:none;font-size:9px;padding:5px 8px}\n  .mol-chip .zh{display:none}\n  .dock-tool{width:38px!important;height:38px!important;flex:0 0 38px!important;border-radius:10px!important}\n  .dock-tool .dt-label{display:none}\n  #crystalBtn.dock-tool{width:38px!important;height:38px!important;flex:0 0 38px!important}\n  #disclaimer{display:none}\n  body.lesson-mode #classDock{display:none}\n  body.lesson-mode #creator,body.lesson-mode #quantumPanel{left:8px;z-index:56;top:calc(var(--top-h) + 8px);width:calc(100vw - 16px);max-height:calc(100dvh - var(--top-h) - 16px)}\n  #creator,#quantumPanel{left:8px;top:calc(var(--top-h) + 8px);width:calc(100vw - 16px);max-height:calc(100dvh - var(--top-h) - 16px)}\n  #infoCard{top:calc(var(--top-h) + 8px);right:8px}\n  #toast{top:calc(var(--top-h) + 6px)}\n  #lessonRail{top:auto;bottom:0;left:0;right:0;width:100%;height:54dvh;min-height:338px;border-right:0;border-top:1px solid rgba(24,33,44,.25);box-shadow:0 -18px 55px rgba(0,0,0,.55);transform:translateY(105%);border-radius:16px 16px 0 0}\n  body.lesson-mode #lessonRail{transform:none}\n  #lessonRail::after{display:none}\n  #lessonRail::before{content:\"\";position:absolute;top:7px;left:50%;width:36px;height:3px;margin-left:-18px;border-radius:3px;background:rgba(24,33,44,.22)}\n  #lessonRail .lr-head{padding:20px 18px 8px}\n  #lessonRail .lr-crumb{padding-right:28px}\n  #lessonRail h2{font-size:22px;margin:7px 0 4px}\n  #lessonRail .lr-question{font-size:10px;line-height:1.55}\n  #lessonRail .lr-progress{margin:0 18px}\n  #lessonRail .lr-steps{display:none}\n  #lessonRail .lr-scroll{padding:12px 18px 16px}\n  #lessonRail .lr-foot{padding:8px 14px}\n  #lessonRail .lr-nav{height:32px}\n  #classroom .ch-paper{width:100%}\n  #classroom .ch-head{height:64px;padding:0 18px;gap:12px}\n  #classroom .ch-nav{display:none}\n  #classroom .ch-head-right{margin-left:auto}\n  #classroom .ch-proj{display:none}\n  #classroom .ch-scroll{padding:26px 20px 22px}\n  #classroom h1{font-size:38px;margin-top:14px}\n  #classroom .ch-lead{font-size:11.5px}\n  #classroom .ch-stage{display:none}\n  #classroom .ch-cta{flex-wrap:wrap;gap:12px}\n  #classroom .ch-meta{flex-wrap:wrap;gap:10px}\n  #classroom .ch-meta .ch-done{margin-left:0}\n  #classroom .ch-lesson{grid-template-columns:26px minmax(0,1fr) 44px 12px;gap:9px}\n  #classroom .ch-lesson .state{display:none}\n  #classroom .ch-foot{flex-direction:column;gap:4px}\n}\n#creator.acid-focus #crCanvas,\n#creator.acid-focus .cr-tools,\n#creator.acid-focus .cr-bordseg,\n#creator.acid-focus .cr-actions,\n#creator.acid-focus .cr-hint,\n#creator.acid-focus .cr-sep{display:none}\n#creator.acid-focus{max-height:calc(100dvh - var(--top-h) - 176px)}\n#creator.acid-focus .cr-acid-head{margin-top:2px}\n\n@media (prefers-reduced-motion:reduce){\n  #classroom .ch-paper,#classroom .ch-hero,#classroom .ch-catalog,#lessonRail,#lessonRail .lr-progress i,#classroom .ch-live i{animation:none!important;transition:none!important}\n}\n\n\n/* =====================================================================\n   AXON GLOBAL SKIN — one design system for course hub, lesson rail,\n   free lab, creator, Quantum Data and Crystal Lab.\n   Pure black, wire-thin lines, monospace, #7fe7ff accent.\n   ===================================================================== */\n\n:root{\n  --axon-accent:#7fe7ff;\n  --axon-text:#dddddd;\n  --axon-muted:#8a8a8a;\n  --axon-chip:#1c1c1c;\n  --axon-line:#2a2a2a;\n  --axon-black:#000;\n  --axon-panel:#0a0a0a;\n  --ink:#dddddd;\n  --dim:#8a8a8a;\n  --faint:#666666;\n  --accent:#7fe7ff;\n  --amber:#c9f8ff;\n  --violet:#7fe7ff;\n  --stroke:#2a2a2a;\n  --class-paper:#000;\n  --class-paper-2:#050505;\n  --class-paper-3:#0a0a0a;\n  --class-ink:#dddddd;\n  --class-ink-soft:#a8a8a8;\n  --class-ink-faint:#6f6f6f;\n  --class-copper:#7fe7ff;\n  --class-copper-2:#2c93ad;\n  --class-copper-soft:#c9f8ff;\n  --class-teal:#4e98a8;\n  --class-green:#9fe0b0;\n  --class-red:#ff8a8a;\n  --class-line:rgba(255,255,255,.12);\n  --class-line-2:rgba(255,255,255,.24);\n  --class-serif:\"SF Mono\",\"Menlo\",\"Consolas\",\"Liberation Mono\",monospace;\n  --class-sans:\"SF Mono\",\"Menlo\",\"Consolas\",\"Liberation Mono\",monospace;\n  --class-mono:\"SF Mono\",\"Menlo\",\"Consolas\",\"Liberation Mono\",monospace;\n  --top-h:56px;\n  color-scheme:dark;\n}\n\nhtml,body{\n  background:#000;\n  color:var(--axon-text);\n  font-family:\"SF Mono\",\"Menlo\",\"Consolas\",\"Liberation Mono\",monospace;\n  font-size:13px;\n  line-height:1.35;\n  letter-spacing:.02em;\n}\nbody{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}\n::selection{background:var(--axon-accent);color:#000}\n*{scrollbar-width:thin;scrollbar-color:#2a2a2a transparent}\n*::-webkit-scrollbar{width:5px;height:5px}\n*::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:0}\n*::-webkit-scrollbar-track{background:transparent}\nbutton,input,select,textarea{font-family:inherit;letter-spacing:.02em}\nbutton{text-transform:uppercase}\n#vignette{background:radial-gradient(120% 100% at 50% 45%,transparent 48%,rgba(0,0,0,.55) 100%)}\n\n/* ---------- top command bar ---------- */\n#topbar.ec-top{\n  height:var(--top-h);background:#000;border-bottom:1px solid var(--axon-line);\n  backdrop-filter:none;-webkit-backdrop-filter:none;padding:0 20px;gap:16px;\n}\n#topbar.ec-top .panel{background:transparent;border:0;border-radius:0;box-shadow:none}\n.tc-logo{width:30px;height:30px;border:1px solid rgba(127,231,255,.35);border-radius:50%;background:#000;color:var(--axon-accent)}\n.tc-logo svg{width:18px;height:18px}\n.tc-id b{font-size:13px;font-weight:500;letter-spacing:.08em;color:#fff;text-transform:uppercase}\n.tc-id em{font-size:10px;letter-spacing:.04em;color:var(--axon-muted);text-transform:uppercase}\n#brand #particleCount{border-radius:0;border-color:var(--axon-line);color:var(--axon-muted);font-size:9px}\n.tc-group{padding-left:14px;border-left:1px solid var(--axon-line);gap:8px}\n.tc-label{font-size:9px;letter-spacing:.12em;color:var(--axon-muted)}\n#topbar.ec-top .seg{gap:0;padding:0;border:1px solid var(--axon-line);border-radius:0;background:#000}\n#topbar.ec-top .seg-btn{border-radius:0;padding:5px 10px;color:var(--axon-muted);min-width:50px;gap:0}\n#topbar.ec-top .seg-btn b{font-size:10px;font-weight:400;letter-spacing:.04em}\n#topbar.ec-top .seg-btn span{font-size:7px;color:#5f5f5f}\n#topbar.ec-top .seg-btn:hover{color:#fff;background:#111}\n#topbar.ec-top .seg-btn.active{background:var(--axon-accent);color:#000;box-shadow:none}\n#topbar.ec-top .seg-btn.active span{color:#111}\n#topbar.ec-top #explainBtn{height:30px;border:1px solid var(--axon-line);border-radius:0;color:var(--axon-muted);padding:6px 9px}\n#topbar.ec-top #explainBtn:hover{color:#fff;border-color:#444}\n#topbar.ec-top #explainBtn.on{background:var(--axon-accent);color:#000;border-color:var(--axon-accent);box-shadow:none}\n#topbar.ec-top #explainBtn .dot{background:#000}\n#topbar.ec-top #tcExit{display:none;color:var(--axon-accent)}\nbody.lesson-mode #topbar.ec-top #tcExit{display:inline-flex}\n#topbar.ec-top .cmap-sel{height:30px;border:1px solid var(--axon-line);border-radius:0;background:#0a0a0a;color:#ddd;padding:4px 8px;font-size:9px;text-transform:uppercase}\n#topbar.ec-top .cmap-sel option{background:#0a0a0a;color:#ddd}\n.tc-course{height:30px;border:1px solid var(--axon-line);border-radius:0;background:#0a0a0a;color:#ddd;padding:0 10px;font-size:9px;letter-spacing:.08em}\n.tc-course:hover{background:#111;border-color:var(--axon-accent);color:#fff}\n.tc-proj{width:30px;height:30px;border:1px solid var(--axon-line);border-radius:50%;background:#0a0a0a;color:var(--axon-muted)}\n.tc-proj:hover{color:#fff;border-color:#555}\n.tc-proj[aria-pressed=true]{background:var(--axon-accent);border-color:var(--axon-accent);color:#000}\n.tc-progress i{background:var(--axon-accent)}\nbody.projector #topbar.ec-top #brand .tc-id b{font-size:14px}\n\n/* ---------- bottom instrument dock ---------- */\n#classDock{background:rgba(0,0,0,.94);border:1px solid var(--axon-line);border-radius:0;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}\n#classDock #legend{border-right:1px solid var(--axon-line);background:#000}\n#classDock #legend .mol{font-size:10px;letter-spacing:.08em;color:#fff;text-transform:uppercase}\n#classDock #legend .formula{color:var(--axon-muted);font-size:9px}\n#classDock #legend .fx-badge{border-radius:0;border-color:var(--axon-line);background:#0a0a0a;color:var(--axon-muted);font-size:8px}\n#classDock #legend .fx-badge:hover{border-color:var(--axon-accent);color:#fff}\n#classDock #legend .fx-badge .i,#classDock #legend .fx-badge .m{color:var(--axon-accent)}\n#classDock #legend .cmaprow .cmapbar{border-color:var(--axon-line)}\n#classDock #legend .densityhint{color:#666;font-size:7px}\n#classDock #legend .cmaplabel{color:#666;font-size:7px}\n#bottomBar{padding:8px 10px;gap:6px}\n#moleculeBar{gap:2px}\n.mol-chip{border-radius:0;border:1px solid transparent;color:var(--axon-muted);font-size:10px;padding:5px 8px;text-transform:uppercase;letter-spacing:.02em}\n.mol-chip .zh{font-size:8px;color:#666}\n.mol-chip:hover{background:#0a0a0a;border-color:var(--axon-line);color:#fff}\n.mol-chip.active{background:var(--axon-accent);border-color:var(--axon-accent);color:#000;box-shadow:none}\n.mol-chip.active .zh{color:#111}\n.dock-tool{width:58px!important;height:50px!important;flex:0 0 58px!important;border-radius:0!important;background:#0a0a0a!important;border:1px solid var(--axon-line)!important;color:var(--axon-muted)!important}\n.dock-tool:hover{border-color:var(--axon-accent)!important;color:#fff!important;background:#111!important}\n.dock-tool.active{background:var(--axon-accent)!important;border-color:var(--axon-accent)!important;color:#000!important}\n.dock-tool .dt-label{font-size:8px;color:var(--axon-muted);text-transform:uppercase}\n.dock-tool.active .dt-label,.dock-tool:hover .dt-label{color:inherit}\n#creatorBtn.dock-tool,#quantumBtn.dock-tool,#crystalBtn.dock-tool{color:var(--axon-muted)!important}\n#creatorBtn.dock-tool:hover,#quantumBtn.dock-tool:hover,#crystalBtn.dock-tool:hover{color:#fff!important}\n#disclaimer{color:#555;font-family:var(--class-mono);text-transform:uppercase;letter-spacing:.06em;font-size:8px}\n#toast{background:#000;border:1px solid var(--axon-line);border-radius:0;color:#ddd;font-family:var(--class-mono);font-size:10px;letter-spacing:.04em}\n\n/* ---------- shared surfaces / legacy panels ---------- */\n.panel{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}\n#creator,#quantumPanel{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;color:#ddd}\n#creator .cr-head,#quantumPanel .qd-head{color:#fff;font-family:var(--class-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase}\n#creator .cr-close,#quantumPanel .qd-close{color:var(--axon-muted)}\n.cr-tool,.cr-bord,.acid-tier,.acid-switch{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0;color:var(--axon-muted);font-family:var(--class-mono);font-size:10px}\n.cr-tool:hover,.cr-bord:hover,.acid-tier:hover,.acid-switch:hover{color:#fff;border-color:#555}\n.cr-tool.active,.cr-bord.active,.acid-tier.active{background:var(--axon-accent);border-color:var(--axon-accent);color:#000}\n.acid-switch.on{background:var(--axon-accent);border-color:var(--axon-accent);color:#000;box-shadow:none}\n.cr-gp{border-radius:0;background:#0a0a0a;border-color:var(--axon-line);color:var(--axon-muted)}\n.cr-gp .sym{color:#ddd}\n.cr-gp:hover{border-color:var(--axon-accent);color:#fff}\n.cr-gp.on{border-color:var(--axon-accent);background:rgba(127,231,255,.12)}\n.cr-gp.on .sym{color:var(--axon-accent)}\n.cr-gp.full{opacity:.35}\n.cr-bordseg,.cr-hint,.acid-hint,.acid-note,.acid-empty,.qd-hint,.qd-sub,.qd-meta{color:var(--axon-muted);font-family:var(--class-mono)}\n.cr-hint,.acid-hint,.qd-hint{font-size:8px;line-height:1.6}\n#crCanvas{background:#000;border:1px solid var(--axon-line);border-radius:0}\n#creator .cr-sep,#creator .cr-acid-head,#creator .cr-acid-head b{color:#fff}\n#creator .cr-acid-head b{font-weight:500;letter-spacing:.06em;text-transform:uppercase}\n.acid-body{gap:8px}\n.acid-note b{color:var(--axon-accent)}\n.acid-scale-bar{border-color:var(--axon-line)}\n.acid-row{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0}\n.acid-row:hover,.acid-row.active{border-color:var(--axon-accent);background:rgba(127,231,255,.08);box-shadow:none}\n.acid-row .nm{color:#ddd}\n.acid-row .meta{color:#666}\n.acid-ex{border-radius:0;border-color:var(--axon-line);background:#0a0a0a;color:var(--axon-muted)}\n.acid-ex:hover{color:#fff;border-color:var(--axon-accent);background:#111}\n.acid-chk{color:var(--axon-muted)}\n.acid-chk input{accent-color:var(--axon-accent)}\n#quantumPanel{width:376px}\n#quantumPanel .qd-status{color:var(--axon-muted)}\n.qd-status .dot{background:#555}\n.qd-status.ready .dot{background:#9fe0b0;box-shadow:none}\n.qd-status.applied .dot{background:var(--axon-accent);box-shadow:none}\n.qd-status.error .dot{background:#ff8a8a}\n#qdDrop{border:1px dashed var(--axon-line);border-radius:0;background:#000;color:var(--axon-muted)}\n#qdDrop:hover,#qdDrop.over{border-color:var(--axon-accent);background:#0a0a0a;color:#fff}\n#qdDrop .pick{color:var(--axon-accent);text-decoration:none}\n.qd-meta .row .v{color:#ddd}\n.qd-meta .row .v.src{color:var(--axon-accent)}\n#qdErr{background:rgba(255,80,80,.06);border:1px solid rgba(255,80,80,.3);border-radius:0}\n.qd-row .qd-label{color:var(--axon-muted)}\n.qd-row .qd-val{color:#ddd}\ninput[type=range]{accent-color:var(--axon-accent)}\n.dshell-btn{background:var(--axon-accent);border:1px solid var(--axon-accent);border-radius:0;color:#000;font-family:var(--class-mono);letter-spacing:.06em;text-transform:uppercase}\n.dshell-btn:hover{background:#c9f8ff;border-color:#c9f8ff;color:#000}\n.dshell-btnGhost{background:transparent;border:1px solid var(--axon-line);border-radius:0;color:var(--axon-muted)}\n.dshell-btnGhost:hover{background:#111;border-color:#555;color:#fff}\n#popover .pv-chip,.pv-chip{border-radius:0;background:#0a0a0a;border-color:var(--axon-line);color:var(--axon-muted)}\n#popover .pv-chip:hover,.pv-chip:hover{border-color:var(--axon-accent);background:rgba(127,231,255,.1);color:#fff}\n#popover .pv-title{color:var(--axon-muted)}\n#popover .pv-title b{color:#fff}\n#infoCard{background:rgba(0,0,0,.94);border-color:var(--axon-line);border-radius:0}\n#infoCard h3{color:#fff;font-family:var(--class-mono);font-size:13px;text-transform:uppercase}\n#infoCard .kv-row,#infoCard .desc{color:var(--axon-muted)}\n#infoCard .kv-row .val{color:#ddd}\n#infoCard .kv-row .val.i{color:#c9f8ff}\n#infoCard .kv-row .val.m{color:var(--axon-accent)}\n#densityTag{background:#000;border:1px solid var(--axon-line);border-radius:0;backdrop-filter:none;box-shadow:none}\n#densityTag .dt-val{color:#fff;font-family:var(--class-mono)}\n#densityTag .dt-cap{color:var(--axon-muted)}\n#debugPanel{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0}\n#debugPanel h4{color:var(--axon-muted);font-family:var(--class-mono)}\n#debugPanel .dbg-row{color:var(--axon-muted)}\n#intro{background:#000}\n#intro .big{font-family:var(--class-mono);font-size:26px;letter-spacing:.18em;color:#fff;text-shadow:none}\n#intro .sub{font-family:var(--class-mono);font-size:10px;letter-spacing:.18em;color:var(--axon-muted);text-transform:uppercase}\n#intro .hint{font-family:var(--class-mono);font-size:9px;letter-spacing:.08em;color:#666}\n#errOverlay{background:#000;color:#ddd;font-family:var(--class-mono)}\n#errOverlay .err-title{color:#fff;letter-spacing:.2em}\n\n/* ---------- AXON course hub ---------- */\n#classroom{font-family:var(--class-mono);color:#ddd}\n#classroom .ch-left{\n  position:absolute;left:0;top:0;bottom:0;width:368px;padding:24px;z-index:2;\n  display:flex;flex-direction:column;pointer-events:auto;\n  background:linear-gradient(90deg,rgba(0,0,0,.96) 0%,rgba(0,0,0,.82) 62%,rgba(0,0,0,0) 100%);\n}\n#classroom .ch-logo{display:flex;align-items:center;gap:14px;background:none;border:0;padding:0;color:inherit;text-align:left;cursor:pointer;width:100%;pointer-events:auto}\n#classroom .ch-mark{width:40px;height:40px;flex:none;display:grid;place-items:center;border:1px solid rgba(127,231,255,.45);border-radius:50%;background:#000;color:var(--axon-accent)}\n#classroom .ch-mark svg{width:23px;height:23px}\n#classroom .ch-brandtext b{display:block;font:20px/1.05 var(--class-mono);font-weight:500;letter-spacing:.06em;color:#fff;text-transform:uppercase}\n#classroom .ch-brandtext small{display:block;margin-top:3px;font:10px/1.4 var(--class-mono);letter-spacing:.06em;color:var(--axon-muted);text-transform:uppercase}\n#classroom .ch-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:32px;max-width:320px;pointer-events:auto}\n#classroom .ch-tag{background:var(--axon-chip);border:0;border-radius:0;color:#cfcfcf;font:11px/1.2 var(--class-mono);letter-spacing:.02em;padding:5px 9px;cursor:pointer;text-transform:uppercase}\n#classroom .ch-tag:hover{color:#fff;background:#262626}\n#classroom .ch-tag.on{background:var(--axon-accent);color:#000}\n#classroom .ch-list{flex:1;min-height:0;overflow:auto;margin-top:46px;width:320px;scrollbar-width:none;pointer-events:auto}\n#classroom .ch-list::-webkit-scrollbar{display:none}\n#classroom .ch-card{display:block;width:100%;border:0;border-top:1px solid var(--axon-line);background:transparent;color:#ddd;text-align:left;padding:18px 0;cursor:pointer;font-family:var(--class-mono)}\n#classroom .ch-card:last-child{border-bottom:1px solid var(--axon-line)}\n#classroom .ch-card:hover{background:transparent}\n#classroom .ch-thumb{position:relative;display:block;height:150px;background:#0a0a0a;border:1px solid var(--axon-line);overflow:hidden}\n#classroom .ch-orbit{position:absolute;left:50%;top:50%;width:210px;height:210px;margin:-105px 0 0 -105px;border:1px solid #262626;border-radius:50%;transform:rotate(-24deg)}\n#classroom .ch-orbit::before{content:\"\";position:absolute;inset:26px;border:1px solid #1e1e1e;border-radius:50%}\n#classroom .ch-thumb::after{content:\"\";position:absolute;right:12px;top:12px;width:5px;height:5px;border-radius:50%;background:#3a3a3a}\n#classroom .ch-card:hover .ch-thumb{border-color:#555}\n#classroom .ch-card:hover .ch-thumb::after{background:var(--axon-accent)}\n#classroom .ch-formula{position:absolute;left:14px;bottom:11px;font:30px/1 var(--class-mono);letter-spacing:.02em;color:#fff;text-transform:none}\n#classroom .ch-thumb-unit{position:absolute;left:14px;top:12px;font:9px/1 var(--class-mono);letter-spacing:.08em;color:var(--axon-muted);text-transform:uppercase}\n#classroom .ch-meta{display:flex;justify-content:space-between;gap:16px;margin-top:10px;font-size:12px}\n#classroom .ch-meta .left{min-width:0;display:flex;flex-direction:column;gap:2px}\n#classroom .ch-meta .left b{font-size:12px;font-weight:400;color:#fff;letter-spacing:.02em;line-height:1.35}\n#classroom .ch-meta .left em{font:9px/1.35 var(--class-mono);font-style:normal;color:var(--axon-muted);letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#classroom .ch-meta .right{flex:none;text-align:right;font:9px/1.5 var(--class-mono);color:var(--axon-muted);letter-spacing:.04em;text-transform:uppercase}\n#classroom .ch-card.done .ch-meta .right{color:#9fe0b0}\n#classroom .ch-card.current .ch-meta .right{color:var(--axon-accent)}\n#classroom .ch-card.done .ch-thumb{border-color:#1e2a22}\n#classroom .ch-card.current .ch-thumb{border-color:var(--axon-accent)}\n#classroom .ch-topright{position:absolute;top:24px;right:24px;z-index:4;display:flex;align-items:center;gap:10px;pointer-events:auto}\n#classroom .ch-exit{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 13px;border:1px solid var(--axon-line);background:#0a0a0a;color:#ddd;font:10px/1 var(--class-mono);letter-spacing:.04em;cursor:pointer;white-space:nowrap;text-transform:uppercase}\n#classroom .ch-exit svg{width:14px;height:14px;color:var(--axon-accent)}\n#classroom .ch-exit:hover{border-color:var(--axon-accent);color:#fff}\n#classroom .ch-proj{width:44px;height:44px;display:grid;place-items:center;border:1px solid var(--axon-line);border-radius:50%;background:#0a0a0a;color:var(--axon-muted);cursor:pointer}\n#classroom .ch-proj:hover{color:#fff;border-color:#555}\n#classroom .ch-proj[aria-pressed=true]{background:var(--axon-accent);border-color:var(--axon-accent);color:#000}\n#classroom .ch-proj svg{width:16px;height:16px}\n#classroom .ch-counter{width:44px;height:44px;display:grid;place-items:center;border:1px solid var(--axon-line);border-radius:50%;background:#0a0a0a;color:#fff;font:14px/1 var(--class-mono);letter-spacing:.04em}\n#classroom .ch-about{position:absolute;right:90px;top:50%;transform:translateY(-50%);width:380px;padding:22px 24px;z-index:2;pointer-events:auto;isolation:isolate;text-shadow:0 0 16px #000,0 0 2px #000}\n#classroom .ch-about::before{content:none;display:none}\n#classroom .ch-about section{margin-bottom:2.2em}\n#classroom .ch-about h2{margin:0 0 1em;font:13px/1.2 var(--class-mono);font-weight:400;letter-spacing:.06em;color:var(--axon-accent);text-transform:uppercase}\n#classroom .ch-about p{margin:0 0 1em;font:12px/1.55 var(--class-mono);color:#ddd;text-align:justify;letter-spacing:.01em}\n#classroom .ch-about ul{margin:0;padding:0;list-style:none}\n#classroom .ch-about li{font:11px/1.7 var(--class-mono);color:#ccc;letter-spacing:.03em;text-transform:uppercase}\n#classroom .ch-about li::before{content:\"• \";color:var(--axon-accent)}\n#classroom .ch-link{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:5px 0;margin:3px 0;background:none;border:0;border-bottom:1px solid var(--axon-line);color:#ddd;font:12px/1.4 var(--class-mono);letter-spacing:.04em;text-align:left;text-decoration:none;cursor:pointer;text-transform:uppercase;transition:opacity .3s}\n#classroom .ch-link:hover{opacity:.7}\n#classroom .ch-link.muted{color:var(--axon-muted);border-bottom:0;font-size:10px;margin-top:12px}\n#classroom .ch-link span:last-child{color:var(--axon-accent)}\n#classroom .ch-jump{display:none;flex-direction:column;gap:6px;margin-top:16px}\n#classroom .ch-jump span{font-size:9px;letter-spacing:.08em;color:var(--axon-muted);text-transform:uppercase}\n#classroom .ch-jump select{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0;color:#ddd;font:11px var(--class-mono);padding:7px 8px}\n#classroom .ch-foot-progress{display:flex;align-items:center;gap:9px;margin-top:18px;font:9px/1 var(--class-mono);color:var(--axon-muted);letter-spacing:.04em;text-transform:uppercase}\n#classroom .ch-foot-progress .bar{width:58px;height:2px;background:#222;overflow:hidden}\n#classroom .ch-foot-progress .bar i{display:block;height:100%;width:0;background:var(--axon-accent)}\n#classroom .ch-foot-progress .ver{margin-left:auto;color:#555}\n#classroom .ch-stage{inset:0;z-index:0;pointer-events:none}\n#classroom .ch-stage::before{background:linear-gradient(90deg,rgba(0,0,0,.6) 0%,rgba(0,0,0,0) 26%),radial-gradient(90% 85% at 52% 50%,transparent 45%,rgba(0,0,0,.32) 100%)}\n#classroom .ch-live{top:80px;right:30px;font-size:8px;color:var(--axon-muted)}\n#classroom .ch-live i{background:var(--axon-accent);box-shadow:none;animation:none}\n#classroom .ch-note{font:8px/1.5 var(--class-mono);color:var(--axon-muted);letter-spacing:.06em;text-transform:uppercase}\n#classroom .ch-note b{font-weight:400;color:#ddd}\n#classroom .ch-note i{background:#3a3a3a;width:40px}\n#classroom .ch-note.n1{top:30%;left:390px}\n#classroom .ch-note.n2{top:66%;right:34%}\n#classroom .ch-note.n3{top:76%;left:410px}\n#classroom .ch-name{left:390px;bottom:30px;color:#fff}\n#classroom .ch-name b{font:20px/1.1 var(--class-mono);font-weight:400;letter-spacing:.1em}\n#classroom .ch-name span{font:8px/1.6 var(--class-mono);color:var(--axon-muted);letter-spacing:.08em;text-transform:uppercase}\n#classroom .ch-stage-foot{font:7.5px var(--class-mono);color:#555;letter-spacing:.08em}\n#classroom .ch-paper,#classroom .ch-head,#classroom .ch-hero,#classroom .ch-catalog,#classroom .ch-scroll,#classroom .ch-nav,#classroom .ch-head-right,#classroom .ch-skip,#classroom .ch-done{display:none!important}\n\n/* ---------- AXON lesson rail ---------- */\n#lessonRail{background:#000;background-image:none;border-right:1px solid var(--axon-line);box-shadow:none;color:#ddd;font-family:var(--class-mono)}\n#lessonRail::after{display:none}\n#lessonRail .lr-head{padding:20px 22px 12px}\n#lessonRail .lr-crumb{color:var(--axon-muted);font-size:8px;letter-spacing:.08em}\n#lessonRail .lr-close{border:1px solid var(--axon-line);border-radius:50%;color:var(--axon-muted);background:#0a0a0a}\n#lessonRail .lr-close:hover{color:#fff;border-color:#555}\n#lessonRail h2{color:#fff;font-family:var(--class-mono);font-size:24px;font-weight:400;letter-spacing:.01em}\n#lessonRail .lr-question{color:var(--axon-muted);font-style:normal;font-size:11px}\n#lessonRail .lr-progress{background:#1c1c1c;margin:0 22px}\n#lessonRail .lr-progress i{background:var(--lr-accent,var(--axon-accent))}\n#lessonRail .lr-steps{border-bottom:1px solid var(--axon-line);padding:12px 18px 9px;gap:2px}\n#lessonRail .lr-step{color:#666;border-top:1px solid transparent}\n#lessonRail .lr-step .t{font-size:8px}\n#lessonRail .lr-step:hover{color:#ccc}\n#lessonRail .lr-step.seen .n{color:var(--axon-muted)}\n#lessonRail .lr-step.active{border-top-color:var(--lr-accent,var(--axon-accent));color:#fff}\n#lessonRail .lr-step.active .n{color:var(--lr-accent,var(--axon-accent))}\n#lessonRail .lr-step.ok .n::after{color:#9fe0b0}\n#lessonRail .lr-scroll{padding:16px 22px 18px;scrollbar-color:#2a2a2a transparent}\n#lessonRail .lr-scroll::-webkit-scrollbar-thumb{background:#2a2a2a;border:0}\n#lessonRail .lr-kicker{color:var(--lr-accent,var(--axon-accent));font-size:8px}\n#lessonRail .lr-scroll h3{color:#fff;font-family:var(--class-mono);font-size:19px;font-weight:400;letter-spacing:.01em}\n#lessonRail .lr-body{color:#aaa;font-size:12px;line-height:1.75}\n#lessonRail .lr-body b{color:#fff;font-weight:500}\n#lessonRail .lr-observe,#lessonRail .lr-try{background:#0a0a0a;border-left:1px solid var(--lr-accent,var(--axon-accent));border-radius:0;padding:10px 12px}\n#lessonRail .lr-try{border-left-color:#555}\n#lessonRail .lr-observe .k{color:var(--lr-accent,var(--axon-accent))}\n#lessonRail .lr-try .k{color:var(--axon-muted)}\n#lessonRail .lr-observe p,#lessonRail .lr-try p{color:#a8a8a8;font-size:10px;line-height:1.7}\n#lessonRail .lr-goals{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0}\n#lessonRail .lr-goals .k{color:var(--lr-accent,var(--axon-accent))}\n#lessonRail .lr-goals li{color:#aaa;font-size:10px}\n#lessonRail .lr-goals li::before{color:var(--lr-accent,var(--axon-accent))}\n#lessonRail .lr-cmap{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0}\n#lessonRail .lr-cmap .k{color:var(--lr-accent,var(--axon-accent))}\n#lessonRail .lr-cmap-btn{background:#111;border:1px solid var(--axon-line);border-radius:0;color:var(--axon-muted);font-size:8px}\n#lessonRail .lr-cmap-btn:hover{border-color:var(--axon-accent);color:#fff}\n#lessonRail .lr-cmap-btn.on{background:var(--axon-accent);border-color:var(--axon-accent);color:#000}\n#lessonRail .lr-launch{background:#0a0a0a;border:1px solid var(--lr-accent,var(--axon-accent));border-radius:0}\n#lessonRail .lr-launch button{background:var(--lr-accent,var(--axon-accent));border-radius:0;color:#000;font:10px var(--class-mono);text-transform:uppercase}\n#lessonRail .lr-launch p{color:var(--axon-muted);font-size:8px}\n#lessonRail .lr-quiz{border-top:1px solid var(--axon-line)}\n#lessonRail .lr-qhead .k{color:var(--lr-accent,var(--axon-accent))}\n#lessonRail .lr-qhead .pts{color:#666}\n#lessonRail .lr-q{color:#fff;font-family:var(--class-mono);font-size:14px;font-weight:400;line-height:1.5}\n#lessonRail .lr-opt{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0;color:#aaa;font-size:10px}\n#lessonRail .lr-opt .k{border-color:#333;border-radius:50%;color:#666}\n#lessonRail .lr-opt:hover{border-color:var(--axon-accent);background:#111;color:#fff}\n#lessonRail .lr-opt.correct{border-color:#3f7659;background:rgba(63,118,89,.12);color:#cfe8d6}\n#lessonRail .lr-opt.correct .k{background:#3f7659;border-color:#3f7659;color:#fff}\n#lessonRail .lr-opt.wrong{border-color:#7a3a32;background:rgba(122,58,50,.12);color:#f0c6c0}\n#lessonRail .lr-opt.wrong .k{background:#7a3a32;border-color:#7a3a32;color:#fff}\n#lessonRail .lr-feedback{background:#000;border:1px dashed var(--axon-line);border-radius:0;color:#aaa;font-size:10px}\n#lessonRail .lr-feedback b{color:#9fe0b0}\n#lessonRail .lr-feedback.bad b{color:#ff8a8a}\n#lessonRail .lr-foot{background:#000;border-top:1px solid var(--axon-line);padding:11px 18px}\n#lessonRail .lr-pos{color:var(--axon-muted);font-size:8px}\n#lessonRail .lr-nav{border:1px solid var(--axon-line);border-radius:0;background:#0a0a0a;color:#aaa;font:9px var(--class-mono);padding:0 10px;text-transform:uppercase}\n#lessonRail .lr-nav:hover{border-color:#555;color:#fff}\n#lessonRail .lr-nav.primary{background:var(--axon-accent);border-color:var(--axon-accent);color:#000}\n#lessonRail .lr-nav.primary:hover{background:#c9f8ff;border-color:#c9f8ff;color:#000}\n#lessonRail .lr-stamp{border:1px solid var(--axon-accent);color:var(--axon-accent);background:#000;box-shadow:none}\n#lessonRail .lr-takeaway{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0;color:#aaa;font-size:11px}\n#lessonRail .lr-takeaway .k{color:var(--axon-accent)}\n#lessonRail .lr-review{color:#666}\n#lessonRail .lr-complete .lr-kicker{color:var(--axon-accent)}\n\n/* ---------- Crystal Lab: same system, no separate cyan skin ---------- */\n#crystalLab{background:#000;color:#ddd;font-family:var(--class-mono);font-size:12px}\n#crystalLab .cl-top{background:#000;border-bottom:1px solid var(--axon-line);backdrop-filter:none;-webkit-backdrop-filter:none}\n#crystalLab .cl-mark{border:1px solid var(--axon-line);border-radius:50%;background:#0a0a0a;color:var(--axon-accent)}\n#crystalLab h2{font-family:var(--class-mono);font-size:14px;font-weight:400;letter-spacing:.08em;color:#fff;text-transform:uppercase}\n#crystalLab .cl-eyebrow{font:9px var(--class-mono);letter-spacing:.06em;color:var(--axon-muted);text-transform:uppercase}\n#crystalLab .cl-engine{color:var(--axon-muted);font-size:9px;letter-spacing:.04em;text-transform:uppercase}\n#crystalLab .cl-engine i{background:#555}\n#crystalLab .cl-engine[data-ready=yes] i{background:#9fe0b0;box-shadow:none}\n#crystalLab .cl-engine[data-ready=load] i{background:var(--axon-accent)}\n#crystalLab .cl-close{border:1px solid var(--axon-line);border-radius:50%;background:#0a0a0a;color:var(--axon-muted)}\n#crystalLab .cl-close:hover{color:#fff;border-color:#555}\n#crystalLab .cl-layout{height:calc(100% - 56px)}\n#crystalLab .cl-side{background:#000;border-right:1px solid var(--axon-line);scrollbar-color:#2a2a2a transparent}\n#crystalLab section.cl-pane{border-bottom:1px solid var(--axon-line);padding:14px 16px}\n#crystalLab .cl-pane h3{color:#ddd;font-family:var(--class-mono);font-size:10px;font-weight:400;letter-spacing:.06em;text-transform:uppercase}\n#crystalLab .cl-pane h3 .cl-idx{background:#000;border:1px solid #444;border-radius:50%;color:var(--axon-accent);font-family:var(--class-mono)}\n#crystalLab .cl-pane h3 .cl-t{color:#ddd;font-size:10px;letter-spacing:.06em}\n#crystalLab .cl-pane h3 .cl-chip{border-radius:0;border:1px solid var(--axon-line);color:var(--axon-muted);background:#0a0a0a;font-family:var(--class-mono);letter-spacing:.03em}\n#crystalLab .cl-pane h3 .cl-chip.done{color:#9fe0b0;border-color:#294233}\n#crystalLab .cl-pane h3 .cl-chip.now{background:var(--axon-accent);color:#000;border-color:var(--axon-accent)}\n#crystalLab .cl-pane h3 .cl-chip.run{color:var(--axon-accent);border-color:var(--axon-accent)}\n#crystalLab .cl-guide li{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0}\n#crystalLab .cl-guide li .n{border-radius:50%;border:1px solid #333;background:#000;color:var(--axon-muted)}\n#crystalLab .cl-guide li.on{border-color:var(--axon-accent);background:rgba(127,231,255,.05)}\n#crystalLab .cl-guide li.on .n{background:var(--axon-accent);border-color:var(--axon-accent);color:#000}\n#crystalLab .cl-guide li h5{color:#ddd;font-weight:400;letter-spacing:.03em}\n#crystalLab .cl-guide-title{color:#ddd}\n#crystalLab .cl-guide li p{color:var(--axon-muted)}\n#crystalLab .cl-guide li.done .n{color:#9fe0b0;border-color:#294233}\n#crystalLab .cl-guide li.run{border-color:#1d4b59}\n#crystalLab .cl-guide li.run .n{color:var(--axon-accent);border-color:var(--axon-accent)}\n#crystalLab .cl-sublabel{color:#ccc;font-size:9px;letter-spacing:.08em;text-transform:uppercase}\n#crystalLab label.cl-field{color:var(--axon-muted);font-size:9px;letter-spacing:.03em}\n#crystalLab label.cl-field em{color:#555}\n#crystalLab select,#crystalLab input:not([type=checkbox]):not([type=range]){\n  background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0;color:#ddd;height:30px;font-size:11px;\n}\n#crystalLab select:focus,#crystalLab input:not([type=checkbox]):not([type=range]):focus{border-color:var(--axon-accent);background:#0a0a0a;outline:none}\n#crystalLab select option{background:#0a0a0a;color:#ddd}\n#crystalLab .dshell-btn,#crystalLab .dshell-btnGhost{border-radius:0;font-size:10px;letter-spacing:.04em}\n#crystalLab .dshell-btn{background:var(--axon-accent);border-color:var(--axon-accent);color:#000}\n#crystalLab .dshell-btnGhost{background:#0a0a0a;border:1px solid var(--axon-line);color:#aaa}\n#crystalLab .dshell-btnGhost:hover{color:#fff;border-color:#555}\n#crystalLab .cl-muted,#crystalLab .cl-note{color:#666;font-size:9px;letter-spacing:.02em}\n#crystalLab .cl-warn{color:#ffb0a8}\n#crystalLab .cl-setup{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0}\n#crystalLab .cl-setup code{background:#000;border:1px solid var(--axon-line);border-radius:0;color:#c9f8ff}\n#crystalLab .cl-stagewrap{background:#000;padding:12px}\n#crystalLab .cl-viewportwrap{border:1px solid var(--axon-line);border-radius:0;background:#000;box-shadow:none}\n#crystalLab .cl-viewport{background:#000}\n#crystalLab .cl-formula{color:#fff;font-family:var(--class-mono);font-weight:400;font-size:18px;letter-spacing:.04em}\n#crystalLab .cl-meta{color:var(--axon-muted);font-size:9px}\n#crystalLab .cl-hint{color:#666;font-size:9px}\n#crystalLab .cl-hint span{color:#555}\n#crystalLab .cl-legend{background:rgba(0,0,0,.75);border:1px solid var(--axon-line);border-radius:0;color:#bbb;font-size:10px}\n#crystalLab .cl-caption{color:#555}\n#crystalLab .cl-bench{background:#000;border:1px solid var(--axon-line);border-radius:0;box-shadow:none;backdrop-filter:none}\n#crystalLab .cl-inspect{border-bottom:1px solid var(--axon-line)}\n#crystalLab .cl-inspect label{color:var(--axon-muted);font-size:9px}\n#crystalLab .cl-inspect select{height:26px;font-size:10px}\n#crystalLab .cl-mono{color:#aaa;font-family:var(--class-mono);font-size:10px}\n#crystalLab .cl-neighbor{color:#666}\n#crystalLab .cl-results h4{color:#ddd;font-family:var(--class-mono);font-size:10px;font-weight:400;letter-spacing:.08em;text-transform:uppercase}\n#crystalLab .cl-results h4 span{color:#666}\n#crystalLab .cl-empty{color:#888;font-size:10px}\n#crystalLab .cl-metric{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0}\n#crystalLab .cl-metric small{color:#666}\n#crystalLab .cl-metric b{color:#fff;font-family:var(--class-mono)}\n#crystalLab .cl-ctl label{color:var(--axon-muted);font-size:9px}\n#crystalLab .cl-check{color:var(--axon-muted);font-size:9px}\n#crystalLab .cl-status{background:#000;border-top:1px solid var(--axon-line);color:var(--axon-muted);font-size:9px}\n#crystalLab .cl-status .dot{background:#555}\n#crystalLab .cl-status[data-tone=success]{color:#9fe0b0}\n#crystalLab .cl-status[data-tone=success] .dot{background:#9fe0b0}\n#crystalLab .cl-status[data-tone=error]{color:#ffb0a8}\n#crystalLab .cl-status[data-tone=error] .dot{background:#ff8a8a}\n#crystalLab .cl-saddle{background:rgba(127,231,255,.06);border:1px solid var(--axon-accent);border-radius:0;color:#c9f8ff}\n#crystalLab .cl-refrow .cl-mono{color:#aaa}\n#crystalLab .cl-btn3>button{border-radius:0}\n#crystalLab .cl-list{background:#0a0a0a;border:1px solid var(--axon-line);border-radius:0}\n#crystalLab .cl-list .cl-cap{color:#9fe0b0}\n#crystalLab .cl-list-table th{color:#666;border-bottom:1px solid var(--axon-line)}\n#crystalLab .cl-list-table td{border-bottom:1px solid #1a1a1a;color:#ccc}\n#crystalLab .cl-batch{background:#0a0a0a;border:1px dashed var(--axon-line);border-radius:0}\n#crystalLab .cl-setup-row a.dshell-btnGhost{color:#aaa}\n#crystalLab .cl-top-right{color:#888}\n#crystalLab .cl-top .cl-engine{color:#888}\n\n/* ---------- responsive ---------- */\n@media (max-width:1180px){\n  #classroom .ch-note{display:none}\n  #classroom .ch-left{width:340px;padding:20px}\n  #classroom .ch-list{width:300px}\n  #classroom .ch-about{right:24px;width:320px}\n  #classroom .ch-note.n1{left:350px}\n  #classroom .ch-name{left:350px}\n  #classroom .ch-note.n3{left:370px}\n  #classroom .ch-note.n2{right:28%}\n}\n@media (max-width:900px){\n  #lessonRail{border-radius:0}\n  #lessonRail::before{display:none}\n  #classroom .ch-left{width:100%;padding:18px 16px;background:linear-gradient(180deg,rgba(0,0,0,.92),rgba(0,0,0,0) 42%)}\n  #classroom .ch-tags,#classroom .ch-list{display:none}\n  #classroom .ch-about{left:18px;right:18px;bottom:18px;top:auto;width:auto;transform:none;mix-blend-mode:normal;background:linear-gradient(180deg,transparent,rgba(0,0,0,.94) 16%);padding-top:64px;max-height:calc(100dvh - 84px);overflow:auto;text-shadow:0 0 18px rgba(0,0,0,.9)}\n  #classroom .ch-about section{margin-bottom:1.5em}\n  #classroom .ch-about p{text-align:left;font-size:11px}\n  #classroom .ch-about h2{font-size:12px}\n  #classroom .ch-jump{display:flex}\n  #classroom .ch-stage{display:none}\n  #classroom .ch-topright{top:18px;right:18px}\n  #classroom .ch-proj{display:none}\n  #classroom .ch-exit{width:40px;height:40px;padding:0}\n  #classroom .ch-exit span{display:none}\n  body.lesson-mode #topbar.ec-top #tcExit{display:inline-flex!important}\n  #classroom .ch-counter{width:40px;height:40px;font-size:13px}\n  #classroom .ch-brandtext b{font-size:17px}\n  #classroom .ch-brandtext small{font-size:9px}\n  #classroom .ch-mark{width:36px;height:36px}\n  #classroom .ch-foot-progress{margin-top:10px}\n  #classroom .ch-link{font-size:11px}\n  #classroom .ch-about li{font-size:10px}\n  #classroom .ch-about section:nth-of-type(1){display:none}\n}\n@media (max-width:760px){\n  #classroom .ch-about{bottom:16px;left:16px;right:16px}\n  #lessonRail{border-radius:0}\n  #lessonRail::before{display:none}\n}\n@media (prefers-reduced-motion:reduce){\n  #lessonRail,#classroom .ch-link{transition:none!important}\n}\n";
  var STORE_KEY = "ec_classroom_v2";
  var LESSON_ORDER = CLASSROOM_LESSONS.map(function (l){ return l.id; });
  var LESSON_BY_ID = {};
  CLASSROOM_LESSONS.forEach(function (l){ LESSON_BY_ID[l.id] = l; });
  var UNIT_BY_ID = {};
  CLASSROOM_UNITS.forEach(function (u){ UNIT_BY_ID[u.id] = u; });

  var store = {
    completed: {}, answers: {}, visited: {},
    lastLesson: null, lastStep: 0, projector: false
  };
  var S = { hub: false, lessonId: null, step: 0, complete: false, projector: false };
  var refs = {};
  var introHidden = false;

  var ICON_ORBIT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9.2" ry="4.2" transform="rotate(-28 12 12)"/><ellipse cx="12" cy="12" rx="9.2" ry="4.2" transform="rotate(28 12 12)"/><circle cx="18.6" cy="7.5" r="1.15" fill="currentColor" stroke="none"/></svg>';
  var ICON_GRID = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/></svg>';
  var ICON_PROJ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';
  var ICON_EXIT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>';
  var AXON_TAGS = [
    { id:"all", label:"ALL" },
    { id:"cloud", label:"CLOUD" },
    { id:"induction", label:"INDUCTION" },
    { id:"resonance", label:"CONJUGATION" },
    { id:"aromatic", label:"AROMATIC" },
    { id:"acid", label:"ACID" },
    { id:"crystal", label:"CRYSTAL" },
    { id:"quantum", label:"QUANTUM" },
    { id:"dft", label:"DFT" },
    { id:"method", label:"METHOD" }
  ];
  var THUMB_FORMULA = { cloud:"C₆H₆", induction:"C₆H₅F", resonance:"C₆H₆O", aromatic:"C₆H₆", substituents:"C₇H₈O", acid:"C₃H₆O", crystal:"NaCl", quantum:"ρ(r)" };
  var hubFilter = "all";

  function pad(n){ return n < 10 ? "0" + n : String(n); }
  function $(sel, root){ return (root || document).querySelector(sel); }
  function $$(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function safeCall(fn, args){
    try { return fn.apply(null, args || []); } catch (e){ return undefined; }
  }

  /* ---------- 进度存储 ---------- */
  function loadStore(){
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return;
      if (parsed.completed && typeof parsed.completed === "object") store.completed = parsed.completed;
      if (parsed.answers && typeof parsed.answers === "object") store.answers = parsed.answers;
      if (parsed.visited && typeof parsed.visited === "object") store.visited = parsed.visited;
      if (typeof parsed.lastLesson === "string" && LESSON_BY_ID[parsed.lastLesson]) store.lastLesson = parsed.lastLesson;
      if (typeof parsed.lastStep === "number" && parsed.lastStep >= 0) store.lastStep = parsed.lastStep;
      store.projector = !!parsed.projector;
    } catch (e){}
  }
  function saveStore(){
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e){}
  }
  function completedCount(){
    var n = 0;
    LESSON_ORDER.forEach(function (id){ if (store.completed[id]) n++; });
    return n;
  }
  function answerKey(lessonId, stepIndex){ return lessonId + ":" + stepIndex; }
  function answerFor(lessonId, stepIndex){ return store.answers[answerKey(lessonId, stepIndex)] || null; }

  /* ---------- 顶栏 ---------- */
  function buildChrome(){
    var topbar = document.getElementById("topbar");
    if (!topbar) return;
    topbar.classList.add("ec-top");
    var brand = document.getElementById("brand");
    if (brand){
      brand.innerHTML = '<span class="tc-logo">' + ICON_ORBIT + '</span>'
        + '<span class="tc-id"><b>电子云课堂</b><em id="tcContext">自由探索 · 实验台</em></span>';
    }

    var mode = document.getElementById("modeSeg");
    if (mode){
      var modeGroup = document.createElement("div");
      modeGroup.className = "tc-group";
      modeGroup.innerHTML = '<span class="tc-label">显示</span>';
      mode.parentNode.insertBefore(modeGroup, mode);
      modeGroup.appendChild(mode);
      $$(".seg-btn", mode).forEach(function (b){
        var zh = { total:"总电子云", inductive:"诱导", resonance:"共轭" }[b.dataset.mode] || b.textContent;
        var en = { total:"TOTAL", inductive:"INDUCTIVE", resonance:"RESONANCE" }[b.dataset.mode] || "";
        b.innerHTML = "<b>" + zh + "</b><span>" + en + "</span>";
      });
    }

    var quality = document.getElementById("qualitySeg");
    if (quality){
      var qGroup = document.createElement("div");
      qGroup.className = "tc-group";
      qGroup.innerHTML = '<span class="tc-label">画质</span>';
      quality.parentNode.insertBefore(qGroup, quality);
      qGroup.appendChild(quality);
      $$(".seg-btn", quality).forEach(function (b){
        var zh = { LOW:"精简", MEDIUM:"标准", HIGH:"高清", ULTRA:"极致" }[b.dataset.q] || b.textContent;
        b.innerHTML = "<b>" + zh + "</b>";
        b.setAttribute("title", "粒子数：" + (QUALITY[b.dataset.q] ? QUALITY[b.dataset.q].count : ""));
      });
    }

    var explain = document.getElementById("explainBtn");
    if (explain){
      explain.innerHTML = '<span class="dot"></span>说明';
      explain.setAttribute("title", "显示 / 隐藏诱导与共轭的说明标注");
    }

    var utils = document.createElement("div");
    utils.className = "tc-utils";
    var explainPanel = explain && explain.parentNode;
    if (explainPanel){ explainPanel.classList.add("tc-explain"); utils.appendChild(explainPanel); }
    var cmap = document.getElementById("cmapSel");
    var cmapPanel = cmap && cmap.parentNode;
    if (cmapPanel) utils.appendChild(cmapPanel);

    var course = document.createElement("button");
    course.id = "tcCourse";
    course.className = "tc-course";
    course.type = "button";
    course.innerHTML = ICON_GRID + '<span>课程</span>';
    course.title = "返回课程中心";
    utils.appendChild(course);

    var proj = document.createElement("button");
    proj.id = "tcProjector";
    proj.className = "tc-proj";
    proj.type = "button";
    proj.innerHTML = ICON_PROJ;
    proj.title = "投影模式：放大课堂字号";
    proj.setAttribute("aria-pressed", "false");
    utils.appendChild(proj);

    var exit = document.createElement("button");
    exit.id = "tcExit";
    exit.className = "tc-proj";
    exit.type = "button";
    exit.innerHTML = ICON_EXIT;
    exit.title = "退出课堂模式，进入自由探索";
    exit.setAttribute("aria-label", "退出课堂模式");
    utils.appendChild(exit);

    topbar.appendChild(utils);
    var progress = document.createElement("div");
    progress.className = "tc-progress";
    progress.innerHTML = '<i id="tcProgressBar"></i>';
    topbar.appendChild(progress);

    refs.tcCourse = course;
    refs.tcProjector = proj;
    refs.tcExit = exit;
    course.addEventListener("click", function (){ openHub(); });
    proj.addEventListener("click", function (){ setProjector(!S.projector); });
    exit.addEventListener("click", exitToFree);
  }

  function setContext(text){
    var el = document.getElementById("tcContext");
    if (el) el.textContent = text;
  }
  function setTopProgress(pct){
    var bar = document.getElementById("tcProgressBar");
    if (bar) bar.style.width = Math.max(0, Math.min(100, pct)) + "%";
  }

  /* ---------- 底部仪器台 ---------- */
  function buildDock(){
    var dock = document.createElement("div");
    dock.id = "classDock";
    var legend = document.getElementById("legend");
    var bottom = document.getElementById("bottomBar");
    if (legend) dock.appendChild(legend);
    if (bottom) dock.appendChild(bottom);
    document.body.appendChild(dock);
    refs.dock = dock;

    var labels = { creatorBtn:"搭建", quantumBtn:"导入", crystalBtn:"晶体" };
    Object.keys(labels).forEach(function (id){
      var b = document.getElementById(id);
      if (!b) return;
      b.classList.add("dock-tool");
      b.removeAttribute("class");
      b.classList.add("panel", "dock-tool");
      if (!b.querySelector(".dt-label")){
        var span = document.createElement("span");
        span.className = "dt-label";
        span.textContent = labels[id];
        b.appendChild(span);
      }
    });
  }

  /* ---------- 课程中心 ---------- */
  function buildHub(){
    var hub = document.createElement("section");
    hub.id = "classroom";
    hub.setAttribute("aria-hidden", "true");
    hub.setAttribute("aria-label", "电子云课堂课程中心");
    var tagsHTML = "";
    AXON_TAGS.forEach(function (t){
      tagsHTML += '<button type="button" class="ch-tag' + (t.id === "all" ? " on" : "") + '" data-filter="' + t.id + '">' + t.label + '</button>';
    });
    var h = "";
    h += '<div class="ch-left">';
    h += '<button class="ch-logo" id="chLogo" type="button" aria-label="返回全部课程">';
    h += '<span class="ch-mark">' + ICON_ORBIT + '</span>';
    h += '<span class="ch-brandtext"><b>ELECTRON CLOUD</b><small>电子云课堂 / STRUCTURE LAB</small></span>';
    h += '</button>';
    h += '<div class="ch-tags" id="chTags" aria-label="课程筛选">' + tagsHTML + '</div>';
    h += '<div class="ch-list" id="chUnits" aria-label="课程列表"></div>';
    h += '</div>';
    h += '<div class="ch-topright">';
    h += '<button class="ch-exit" id="chExit" type="button" title="退出课堂模式，进入自由探索">' + ICON_EXIT + '<span>退出课堂</span></button>';
    h += '<button class="ch-proj" id="chProjector" type="button" aria-pressed="false" title="投影模式">' + ICON_PROJ + '</button>';
    h += '<div class="ch-counter" id="chCounter" title="下一课">01</div>';
    h += '</div>';
    h += '<div class="ch-stage" aria-hidden="true">';
    h += '<div class="ch-live"><i></i>LIVE / ELECTRON DENSITY</div>';
    h += '<div class="ch-note n1"><span><b>π CLOUD</b><br>ABOVE / BELOW PLANE</span><i></i></div>';
    h += '<div class="ch-note n2"><span><b>σ FRAME</b><br>C–C / C–H</span><i></i></div>';
    h += '<div class="ch-note n3"><span><b>RELATIVE ρ</b><br>BENZENE = 1.00</span><i></i></div>';
    h += '<div class="ch-name"><b>BENZENE</b><span>C₆H₆ / SEMI-QUANTITATIVE FIELD</span></div>';
    h += '<div class="ch-stage-foot">DRAG TO ORBIT · SCROLL TO ZOOM</div>';
    h += '</div>';
    h += '<div class="ch-about" id="chAbout">';
    h += '<section><h2>[info]</h2><p>8 节课 / 24 步 / 24 个检查点。学习进度保存在本机，可随时重置。</p></section>';
    h += '<section><h2>[aims]</h2><p>一本开放的有机电子结构视觉日志：从电子云到晶体周期，把诱导、共轭、芳香性与 α-H 酸性连成一条可观察的证据链。每个结论都留在电子云里。</p></section>';
    h += '<section><h2>[exploring]</h2><ul><li>ELECTRON CLOUDS</li><li>INDUCTION / CONJUGATION</li><li>AROMATICITY / α-H ACIDITY</li><li>CRYSTAL PERIODICITY</li><li>REAL CUBE / DFT DATA</li></ul></section>';
    h += '<section class="ch-connect"><h2>[connect]</h2>';
    h += '<button class="ch-link" id="chStart" type="button"><span id="chStartLabel">START -> LESSON 01</span><span>↗</span></button>';
    h += '<button class="ch-link" id="chExplore" type="button"><span>FREE LAB</span><span>↗</span></button>';
    h += '<button class="ch-link" id="chCrystal" type="button"><span>CRYSTAL LAB</span><span>↗</span></button>';
    h += '<button class="ch-link muted" id="chReset" type="button">RESET PROGRESS</button>';
    h += '<label class="ch-jump"><span>JUMP TO LESSON</span><select id="chJump" aria-label="选择课程"></select></label>';
    h += '</section>';
    h += '<div class="ch-foot-progress"><span id="chDoneText">0 / 8 COMPLETE</span><span class="bar"><i id="chDoneBar"></i></span><span class="ver">v' + CLASSROOM_VERSION + '</span></div>';
    h += '</div>';
    hub.innerHTML = h;
    document.body.appendChild(hub);

    refs.hub = hub;
    refs.chUnits = $("#chUnits", hub);
    refs.chTags = $("#chTags", hub);
    refs.chStart = $("#chStart", hub);
    refs.chStartLabel = $("#chStartLabel", hub);
    refs.chExplore = $("#chExplore", hub);
    refs.chCrystal = $("#chCrystal", hub);
    refs.chReset = $("#chReset", hub);
    refs.chDoneText = $("#chDoneText", hub);
    refs.chDoneBar = $("#chDoneBar", hub);
    refs.chProjector = $("#chProjector", hub);
    refs.chExit = $("#chExit", hub);
    refs.chLogo = $("#chLogo", hub);
    refs.chCounter = $("#chCounter", hub);
    refs.chJump = $("#chJump", hub);
    refs.chAbout = $("#chAbout", hub);

    refs.chStart.addEventListener("click", function (){
      var next = hubPick();
      startLesson(next.id, next.step);
    });
    refs.chExplore.addEventListener("click", function (){ leaveHub(true); });
    refs.chCrystal.addEventListener("click", function (){
      leaveHub(true);
      setTimeout(function (){
        var cb = document.getElementById("crystalBtn");
        if (cb) cb.click();
      }, 220);
    });
    refs.chReset.addEventListener("click", function (){
      if (!window.confirm("清除本机保存的全部课堂进度？此操作不可撤销。")) return;
      store.completed = {}; store.answers = {}; store.visited = {};
      store.lastLesson = null; store.lastStep = 0;
      saveStore(); renderHub();
      safeCall(toast, ["课堂进度已重置"]);
    });
    refs.chProjector.addEventListener("click", function (){ setProjector(!S.projector); });
    if (refs.chExit) refs.chExit.addEventListener("click", exitToFree);
    refs.chLogo.addEventListener("click", function (){
      hubFilter = "all";
      renderHub();
      if (refs.chUnits) refs.chUnits.scrollTop = 0;
    });
    if (refs.chTags){
      refs.chTags.addEventListener("click", function (e){
        var b = e.target.closest ? e.target.closest(".ch-tag") : null;
        if (!b) return;
        hubFilter = b.dataset.filter || "all";
        renderHub();
      });
    }
    if (refs.chJump){
      refs.chJump.addEventListener("change", function (){
        var id = refs.chJump.value;
        if (LESSON_BY_ID[id]) startLesson(id, 0);
      });
    }
  }
  function suggestedLesson(){
    if (store.lastLesson && LESSON_BY_ID[store.lastLesson] && !store.completed[store.lastLesson]){
      return { id: store.lastLesson, step: Math.max(0, Math.min(store.lastStep || 0, LESSON_BY_ID[store.lastLesson].steps.length - 1)) };
    }
    for (var i = 0; i < LESSON_ORDER.length; i++){
      if (!store.completed[LESSON_ORDER[i]]) return { id: LESSON_ORDER[i], step: 0 };
    }
    return { id: LESSON_ORDER[0], step: 0 };
  }

  function filteredLessons(){
    return CLASSROOM_LESSONS.filter(function (l){
      if (hubFilter === "all" || hubFilter === "method") return true;
      if (hubFilter === "dft") return l.id === "quantum";
      return l.id === hubFilter;
    });
  }

  function hubPick(){
    if (hubFilter !== "all" && hubFilter !== "method"){
      var id = hubFilter === "dft" ? "quantum" : hubFilter;
      if (LESSON_BY_ID[id]) return { id: id, step: 0 };
    }
    return suggestedLesson();
  }

  function renderHub(){
    if (!refs.hub) return;
    var lessons = filteredLessons();
    var html = "";
    lessons.forEach(function (l){
      var u = UNIT_BY_ID[l.unit] || { no: "" };
      var done = !!store.completed[l.id];
      var current = !done && store.lastLesson === l.id;
      var cls = "ch-card" + (done ? " done" : "") + (current ? " current" : "");
      html += '<button type="button" class="' + cls + '" data-lesson="' + l.id + '">';
      html += '<span class="ch-thumb"><span class="ch-orbit"></span><span class="ch-formula">' + (THUMB_FORMULA[l.id] || l.id.toUpperCase()) + '</span><span class="ch-thumb-unit">UNIT ' + u.no + ' / ' + l.minutes + ' MIN</span></span>';
      html += '<span class="ch-meta"><span class="left"><b>' + l.title + '</b><em>' + l.en + '</em></span><span class="right">' + pad(l.no) + ' / 08<br>' + (done ? "DONE" : (current ? "RESUME" : "OPEN")) + '</span></span>';
      html += '</button>';
    });
    refs.chUnits.innerHTML = html;
    $$(".ch-card", refs.chUnits).forEach(function (b){
      b.addEventListener("click", function (){
        var id = b.dataset.lesson;
        var step = 0;
        if (id === store.lastLesson && !store.completed[id] && store.lastStep) step = store.lastStep;
        startLesson(id, step);
      });
    });
    var n = completedCount();
    if (refs.chDoneText) refs.chDoneText.textContent = n + " / " + LESSON_ORDER.length + " COMPLETE";
    if (refs.chDoneBar) refs.chDoneBar.style.width = (n / LESSON_ORDER.length * 100) + "%";
    var next = hubPick();
    var lesson = LESSON_BY_ID[next.id];
    if (refs.chStartLabel && lesson){
      refs.chStartLabel.textContent = n >= LESSON_ORDER.length ? "REPLAY -> LESSON 01" : ((store.lastLesson === next.id ? "RESUME -> LESSON " : "START -> LESSON ") + pad(lesson.no));
    }
    if (refs.chCounter && lesson) refs.chCounter.textContent = pad(lesson.no);
    if (refs.chJump){
      var opts = "";
      CLASSROOM_LESSONS.forEach(function (l){
        opts += '<option value="' + l.id + '">' + pad(l.no) + ' — ' + l.title + '</option>';
      });
      refs.chJump.innerHTML = opts;
      if (lesson) refs.chJump.value = lesson.id;
    }
    if (refs.chTags){
      $$(".ch-tag", refs.chTags).forEach(function (b){
        b.classList.toggle("on", b.dataset.filter === hubFilter);
      });
    }
  }
  function hideIntro(){
    if (introHidden) return;
    introHidden = true;
    var intro = document.getElementById("intro");
    if (!intro) return;
    try { intro.click(); } catch (e){}
    intro.classList.add("out");
    intro.style.display = "none";
  }

  function openHub(opts){
    opts = opts || {};
    if (S.hub) return;
    if (S.lessonId){
      store.lastStep = S.step;
      saveStore();
    }
    closePanels();
    S.hub = true;
    S.lessonId = null;
    S.step = 0;
    S.complete = false;
    document.body.classList.remove("lesson-mode");
    document.body.classList.add("classroom-open");
    if (refs.rail) refs.rail.setAttribute("aria-hidden", "true");
    if (refs.hub){
      refs.hub.classList.add("open");
      refs.hub.setAttribute("aria-hidden", "false");
    }
    if (opts.initial) hideIntro();
    resetStageView();
    setStageOffset(true);
    renderHub();
    setContext("课程中心");
    document.title = "电子云课堂 · 课程中心";
    setTimeout(function (){ if (refs.chStart) refs.chStart.focus({ preventScroll: true }); }, 320);
  }

  function leaveHub(showToast){
    if (!S.hub) return;
    S.hub = false;
    if (refs.hub){
      refs.hub.classList.remove("open");
      refs.hub.setAttribute("aria-hidden", "true");
    }
    document.body.classList.remove("classroom-open");
    setStageOffset(false);
    setContext("自由探索 · 实验台");
    document.title = "Electron Cloud · 有机化合物电子效应可视化";
    if (showToast) safeCall(toast, ["已进入自由探索：选择底部样本，或点击分子中的碳替换基团"]);
  }

  function exitToFree(){
    if (S.hub){
      leaveHub(false);
      safeCall(toast, ["已退出课堂模式，进入自由探索"]);
      return;
    }
    if (!S.lessonId) return;
    store.lastStep = S.step;
    saveStore();
    closePanels();
    S.lessonId = null;
    S.step = 0;
    S.complete = false;
    document.body.classList.remove("lesson-mode", "classroom-open");
    if (refs.rail) refs.rail.setAttribute("aria-hidden", "true");
    setStageOffset(false);
    setContext("自由探索 · 实验台");
    document.title = "Electron Cloud · 有机化合物电子效应可视化";
    safeCall(toast, ["已退出课堂模式，进入自由探索"]);
  }

  /* ---------- 课堂侧栏 ---------- */
  function buildRail(){
    var rail = document.createElement("aside");
    rail.id = "lessonRail";
    rail.setAttribute("aria-hidden", "true");
    rail.setAttribute("aria-label", "当前课程步骤");
    rail.setAttribute("tabindex", "-1");
    var h = "";
    h += '<div class="lr-head">';
    h += '<button class="lr-close" id="lrClose" type="button" aria-label="退出课堂，返回课程中心">✕</button>';
    h += '<div class="lr-crumb"><span id="lrUnit">单元 01 · 电子云的语言</span><span id="lrCount">01 / 08</span></div>';
    h += '<h2 id="lrTitle">电子云不是轨道</h2>';
    h += '<p class="lr-question" id="lrQuestion"></p>';
    h += '</div>';
    h += '<div class="lr-progress"><i id="lrBar"></i></div>';
    h += '<div class="lr-steps" id="lrSteps"></div>';
    h += '<div class="lr-scroll" id="lrBody"></div>';
    h += '<div class="lr-foot"><button class="lr-nav" id="lrPrev" type="button">← 上一步</button><span class="lr-pos" id="lrPos">1 / 3</span><button class="lr-nav primary" id="lrNext" type="button">下一步 →</button></div>';
    rail.innerHTML = h;
    document.body.appendChild(rail);
    refs.rail = rail;
    refs.lrUnit = $("#lrUnit", rail);
    refs.lrCount = $("#lrCount", rail);
    refs.lrTitle = $("#lrTitle", rail);
    refs.lrQuestion = $("#lrQuestion", rail);
    refs.lrBar = $("#lrBar", rail);
    refs.lrSteps = $("#lrSteps", rail);
    refs.lrBody = $("#lrBody", rail);
    refs.lrPos = $("#lrPos", rail);
    refs.lrPrev = $("#lrPrev", rail);
    refs.lrNext = $("#lrNext", rail);
    $("#lrClose", rail).addEventListener("click", function (){ openHub(); });
    refs.lrPrev.addEventListener("click", prevStep);
    refs.lrNext.addEventListener("click", nextStep);
  }

  function startLesson(id, step, opts){
    opts = opts || {};
    var lesson = LESSON_BY_ID[id];
    if (!lesson) return false;
    if (S.hub) leaveHub(false);
    closePanels();
    document.body.classList.remove("classroom-open");
    document.body.classList.add("lesson-mode");
    S.hub = false;
    S.lessonId = id;
    S.step = Math.max(0, Math.min(step || 0, lesson.steps.length - 1));
    S.complete = false;
    store.lastLesson = id;
    store.lastStep = S.step;
    saveStore();
    if (refs.rail) refs.rail.setAttribute("aria-hidden", "false");
    if (opts.initial) hideIntro();
    resetStageView();
    setStageOffset(true);
    setContext("第 " + pad(lesson.no) + " 课 · " + lesson.title);
    document.title = lesson.title + " · 电子云课堂";
    renderStep(true);
    setTimeout(function (){
      if (refs.rail) refs.rail.focus({ preventScroll: true });
    }, 260);
    return true;
  }

  function goStep(index){
    var lesson = LESSON_BY_ID[S.lessonId];
    if (!lesson) return;
    S.step = Math.max(0, Math.min(index, lesson.steps.length - 1));
    S.complete = false;
    store.lastStep = S.step;
    saveStore();
    renderStep(true);
  }

  function renderStep(enter){
    var lesson = LESSON_BY_ID[S.lessonId];
    if (!lesson || !refs.rail) return;
    var unit = UNIT_BY_ID[lesson.unit] || { no:"", title:"" };
    refs.lrUnit.textContent = "单元 " + unit.no + " · " + unit.title;
    refs.lrCount.textContent = pad(lesson.no) + " / " + pad(CLASSROOM_LESSONS.length);
    refs.lrTitle.textContent = lesson.title;
    refs.lrQuestion.textContent = lesson.question;
    var toneMap = { cyan:"#7fe7ff", violet:"#7fe7ff", copper:"#7fe7ff", teal:"#7fe7ff" };
    refs.rail.style.setProperty("--lr-accent", toneMap[lesson.tone] || "#b25f2f");
    var pct = ((S.step + (S.complete ? 1 : 0)) / lesson.steps.length) * 100;
    refs.lrBar.style.width = Math.max(8, Math.min(100, pct)) + "%";
    setTopProgress(((S.step + (S.complete ? 1 : 0)) / lesson.steps.length) * 100);
    if (!S.complete){
      store.visited[answerKey(lesson.id, S.step)] = 1;
      saveStore();
    }
    renderStepChips();
    if (S.complete){ renderComplete(); return; }
    var step = lesson.steps[S.step];
    var html = "";
    html += '<div class="lr-kicker">步骤 ' + pad(S.step + 1) + ' / ' + pad(lesson.steps.length) + '</div>';
    html += '<h3>' + step.title + '</h3>';
    if (S.step === 0 && lesson.goals && lesson.goals.length){
      html += '<div class="lr-goals"><span class="k">本课目标 · GOALS</span><ul>';
      lesson.goals.forEach(function (g){ html += '<li>' + g + '</li>'; });
      html += '</ul></div>';
    }
    html += '<div class="lr-body"><p>' + step.body + '</p></div>';
    if (step.observe){
      html += '<div class="lr-observe"><span class="k">观察 · OBSERVE</span><p>' + step.observe + '</p></div>';
    }
    if (step.try){
      html += '<div class="lr-try"><span class="k">试一试 · TRY</span><p>' + step.try + '</p></div>';
    }
    if (step.setup && step.setup.crystal){
      html += '<div class="lr-launch"><button type="button" id="lrLaunchCrystal">打开晶体实验室 · ' + step.setup.crystal + ' →</button><p>全屏打开；看完点右上角 ✕ 返回课堂，再完成检查点。</p></div>';
    }
    if (step.setup && step.setup.colormap){
      html += '<div class="lr-cmap"><span class="k">色图 · COLORMAP</span><div class="lr-cmap-btns">';
      var cmapLabels = { axon:"AXON", plasma:"Plasma", inferno:"Inferno", viridis:"Viridis", coolwarm:"Cool-Warm", ice:"Cyan" };
      Object.keys(cmapLabels).forEach(function (k){
        var on = (step.setup.colormap || SETTINGS.colormap) === k ? " on" : "";
        html += '<button type="button" class="lr-cmap-btn' + on + '" data-cmap="' + k + '">' + cmapLabels[k] + '</button>';
      });
      html += '</div></div>';
    }
    if (step.quiz){
      html += quizHTML(step.quiz, lesson.id, S.step);
    }
    refs.lrBody.innerHTML = html;
    refs.lrBody.scrollTop = 0;
    bindQuiz(step.quiz, lesson.id, S.step);
    var lc = document.getElementById("lrLaunchCrystal");
    if (lc) lc.addEventListener("click", function (){
      if (step.setup && step.setup.crystal) openCrystalSetup(step.setup.crystal);
    });
    $$(".lr-cmap-btn", refs.lrBody).forEach(function (b){
      b.addEventListener("click", function (){
        safeCall(setColormap, [b.dataset.cmap]);
        syncCmapButtons();
      });
    });
    syncCmapButtons();
    refs.lrPos.textContent = (S.step + 1) + " / " + lesson.steps.length;
    refs.lrPrev.disabled = S.step === 0;
    refs.lrNext.textContent = S.step === lesson.steps.length - 1 ? "完成本课 →" : "下一步 →";
    refs.lrNext.classList.add("primary");
    if (enter) runSetup(step.setup);
  }

  function renderStepChips(){
    var lesson = LESSON_BY_ID[S.lessonId];
    if (!lesson || !refs.lrSteps) return;
    var html = "";
    lesson.steps.forEach(function (st, i){
      var seen = !!store.visited[answerKey(lesson.id, i)];
      var a = answerFor(lesson.id, i);
      var cls = "lr-step";
      if (seen) cls += " seen";
      if (a && a.correct) cls += " ok";
      if (i === S.step && !S.complete) cls += " active";
      html += '<button type="button" class="' + cls + '" data-step="' + i + '"><span class="n">' + pad(i + 1) + '</span><span class="t">' + st.title + '</span></button>';
    });
    refs.lrSteps.innerHTML = html;
    $$(".lr-step", refs.lrSteps).forEach(function (b){
      b.addEventListener("click", function (){ goStep(parseInt(b.dataset.step, 10)); });
    });
  }

  function quizHTML(q, lessonId, stepIndex){
    var saved = answerFor(lessonId, stepIndex);
    var html = "";
    html += '<div class="lr-quiz" id="lrQuiz">';
    html += '<div class="lr-qhead"><span class="k">检查点 · CHECKPOINT</span><span class="pts">选一个答案</span></div>';
    html += '<p class="lr-q">' + q.q + '</p>';
    q.options.forEach(function (opt, i){
      var cls = "lr-opt";
      if (saved){
        if (i === saved.choice) cls += saved.correct ? " correct" : " wrong";
      }
      html += '<button type="button" class="' + cls + '" data-opt="' + i + '"><span class="k">' + String.fromCharCode(65 + i) + '</span><span>' + opt + '</span></button>';
    });
    var fbCls = "lr-feedback";
    if (saved) fbCls += " show";
    if (saved && !saved.correct) fbCls += " bad";
    html += '<div class="' + fbCls + '" id="lrFeedback" role="status" aria-live="polite">';
    if (saved){
      html += '<b>' + (saved.correct ? "回答正确。" : "再想一想。") + '</b>' + q.explain;
    }
    html += '</div></div>';
    return html;
  }

  function bindQuiz(q, lessonId, stepIndex){
    if (!q || !refs.lrBody) return;
    $$(".lr-opt", refs.lrBody).forEach(function (b){
      b.addEventListener("click", function (){
        answerQuiz(parseInt(b.dataset.opt, 10));
      });
    });
  }

  function answerQuiz(choice){
    var lesson = LESSON_BY_ID[S.lessonId];
    if (!lesson) return;
    var step = lesson.steps[S.step];
    var q = step.quiz;
    if (!q) return;
    var key = answerKey(lesson.id, S.step);
    var prev = store.answers[key];
    if (prev && prev.correct) return;
    var correct = choice === q.answer;
    store.answers[key] = { choice: choice, correct: correct };
    saveStore();
    if (!refs.lrBody) return;
    $$(".lr-opt", refs.lrBody).forEach(function (b){
      b.classList.remove("sel", "correct", "wrong");
      if (parseInt(b.dataset.opt, 10) === choice) b.classList.add(correct ? "correct" : "wrong");
    });
    var fb = document.getElementById("lrFeedback");
    if (fb){
      fb.classList.add("show");
      fb.classList.toggle("bad", !correct);
      fb.innerHTML = "<b>" + (correct ? "回答正确。" : "再想一想。") + "</b>" + q.explain;
      try { fb.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e){}
    }
    renderStepChips();
    if (correct) safeCall(toast, ["检查点通过"]);
  }

  function syncCmapButtons(){
    var current = (typeof SETTINGS !== "undefined" && SETTINGS.colormap) || "plasma";
    $$(".lr-cmap-btn").forEach(function (b){
      b.classList.toggle("on", b.dataset.cmap === current);
    });
  }

  function runSetup(setup){
    if (!setup) return;
    closePopover();
    if (typeof cubeMode !== "undefined" && cubeMode) safeCall(exitCubeMode);
    if (setup.creator) safeCall(toggleCreator, [true]); else safeCall(toggleCreator, [false]);
    if (setup.quantum) safeCall(toggleQuantumPanel, [true]); else safeCall(toggleQuantumPanel, [false]);
    if (setup.molecule) safeCall(selectMolecule, [setup.molecule]);
    if (setup.mode) safeCall(setMode, [setup.mode]);
    if (setup.quality) safeCall(setQuality, [setup.quality, false]);
    if (setup.colormap) safeCall(setColormap, [setup.colormap]);
    syncCmapButtons();
    if (setup.creatorLoad === "benzene"){
      safeCall(toggleCreator, [true]);
      setTimeout(function (){
        var b = document.getElementById("crLoadBz");
        if (b) b.click();
      }, 160);
    }
    if (setup.acidExample){
      safeCall(toggleCreator, [true]);
      setTimeout(function (){
        try { acidLoadExample(setup.acidExample); } catch (e){}
        var cr = document.getElementById("creator");
        if (cr) cr.classList.add("acid-focus");
      }, 220);
    } else {
      var cr0 = document.getElementById("creator");
      if (cr0 && !setup.creatorLoad) cr0.classList.remove("acid-focus");
    }
    if (setup.info){
      setTimeout(function (){
        var b = document.querySelector('.fx-badge[data-g="' + setup.info + '"]');
        if (b) b.click();
      }, 480);
    }
  }

  function openCrystalSetup(name){
    var btn = document.getElementById("crystalBtn");
    if (!btn) return;
    setTimeout(function (){
      try { btn.click(); } catch (e){}
      if (!name) return;
      setTimeout(function (){
        var sel = document.getElementById("cl-template");
        if (!sel) return;
        var opt = Array.prototype.slice.call(sel.options).filter(function (o){
          return (o.textContent || "").indexOf(name) >= 0;
        })[0];
        if (!opt) return;
        sel.value = opt.value;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
        setTimeout(function (){
          var load = document.getElementById("cl-load-template");
          if (load && !load.disabled) load.click();
        }, 160);
      }, 700);
    }, 260);
  }

  function nextStep(){
    var lesson = LESSON_BY_ID[S.lessonId];
    if (!lesson) return;
    if (S.complete){
      var idx = LESSON_ORDER.indexOf(lesson.id);
      if (idx >= 0 && idx < LESSON_ORDER.length - 1) startLesson(LESSON_ORDER[idx + 1], 0);
      else openHub();
      return;
    }
    if (S.step >= lesson.steps.length - 1){
      completeLesson();
      return;
    }
    goStep(S.step + 1);
  }

  function prevStep(){
    var lesson = LESSON_BY_ID[S.lessonId];
    if (!lesson) return;
    if (S.complete){
      S.complete = false;
      renderStep(false);
      return;
    }
    if (S.step > 0) goStep(S.step - 1);
  }

  function completeLesson(){
    var lesson = LESSON_BY_ID[S.lessonId];
    if (!lesson) return;
    var last = lesson.steps[lesson.steps.length - 1];
    if (last.quiz){
      var a = answerFor(lesson.id, lesson.steps.length - 1);
      if (!a || !a.correct){
        safeCall(toast, ["先完成最后一个检查点，再结束本课"]);
        var box = document.getElementById("lrQuiz");
        if (box) box.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
    }
    store.completed[lesson.id] = Date.now();
    store.lastStep = S.step;
    saveStore();
    S.complete = true;
    closePanels();
    setStageOffset(true);
    renderStep(false);
    renderHub();
    safeCall(toast, ["第 " + pad(lesson.no) + " 课完成 · 进度已保存"]);
  }

  function renderComplete(){
    var lesson = LESSON_BY_ID[S.lessonId];
    if (!lesson || !refs.lrBody) return;
    var idx = LESSON_ORDER.indexOf(lesson.id);
    var next = idx >= 0 && idx < LESSON_ORDER.length - 1 ? LESSON_BY_ID[LESSON_ORDER[idx + 1]] : null;
    var html = "";
    html += '<div class="lr-complete">';
    html += '<div class="lr-stamp">✓</div>';
    html += '<span class="lr-kicker">LESSON COMPLETE</span>';
    html += '<h3>本课完成</h3>';
    html += '<p style="font-size:10.5px;line-height:1.8;color:#5b6672;margin:2px 0 0">第 ' + pad(lesson.no) + ' 课 · ' + lesson.title + '</p>';
    html += '<div class="lr-takeaway"><span class="k">带走这一句</span>' + lesson.takeaway + '</div>';
    html += '<div class="lr-complete-actions">';
    if (next) html += '<button class="lr-nav primary" type="button" id="lrNextLesson">下一课：' + next.title + ' →</button>';
    else html += '<button class="lr-nav primary" type="button" id="lrNextLesson">回到课程中心 →</button>';
    html += '<button class="lr-nav" type="button" id="lrBackCourse">返回课程目录</button>';
    html += '</div>';
    html += '<button class="lr-review" type="button" id="lrReview">重新查看本课步骤</button>';
    html += '</div>';
    refs.lrBody.innerHTML = html;
    refs.lrBody.scrollTop = 0;
    refs.lrPos.textContent = "已完成";
    refs.lrPrev.disabled = false;
    refs.lrPrev.textContent = "← 复习上一步";
    refs.lrNext.textContent = next ? "下一课 →" : "返回课程";
    var nextBtn = document.getElementById("lrNextLesson");
    if (nextBtn) nextBtn.addEventListener("click", function (){
      if (next) startLesson(next.id, 0);
      else openHub();
    });
    var backBtn = document.getElementById("lrBackCourse");
    if (backBtn) backBtn.addEventListener("click", function (){ openHub(); });
    var review = document.getElementById("lrReview");
    if (review) review.addEventListener("click", function (){ S.complete = false; goStep(0); });
  }

  /* ---------- 相机舞台偏移 ---------- */
  function resetStageView(){
    try {
      var c = [0, 0, 0];
      if (typeof cubeMode !== "undefined" && !cubeMode && typeof moleculeCenterOfMass === "function" && currentMol){
        c = moleculeCenterOfMass(currentMol);
      }
      camera.position.set(c[0], c[1] + 0.6, c[2] + 11);
      if (typeof controls !== "undefined" && controls.target){
        controls.target.set(c[0], c[1], c[2]);
        controls.update();
      }
    } catch (e){}
  }

  function setStageOffset(on){
    try {
      var w = window.innerWidth, h = window.innerHeight;
      if (on) {
        var lessonMode = document.body.classList.contains("lesson-mode");
        if (!lessonMode && w <= 900){
          camera.zoom = 0.48;
          var hubY = Math.max(0, h / 2 - 180);
          camera.setViewOffset(w, h, 0, hubY, w, h);
        } else if (lessonMode && w <= 900){
          var railH = Math.max(338, h * 0.54);
          var visibleCenter = (56 + (h - railH)) / 2;
          var yShift = Math.max(0, h / 2 - visibleCenter);
          camera.zoom = 0.58;
          camera.setViewOffset(w, h, 0, yShift, w, h);
        } else {
          camera.zoom = 1;
          var railWidth = document.body.classList.contains("projector") ? 430 : 374;
          var panelOpen = false;
          if (lessonMode && w > 900){
            var cp = document.getElementById("creator");
            var qp = document.getElementById("quantumPanel");
            panelOpen = !!((cp && cp.classList.contains("show")) || (qp && qp.classList.contains("show")));
          }
          var stageW = lessonMode ? Math.max(200, w - railWidth - (panelOpen ? 378 : 0)) : (w * 0.5);
          var fit = stageW / (lessonMode ? 700 : 760);
          camera.zoom = Math.min(1, Math.max(0.62, fit));
          var x = lessonMode ? -(railWidth / 2 + (panelOpen ? 189 : 0)) : 0;
          camera.setViewOffset(w, h, x, 0, w, h);
        }
      } else {
        camera.zoom = w <= 900 ? 0.7 : 1;
        camera.clearViewOffset();
      }
      camera.updateProjectionMatrix();
    } catch (e){}
  }

  /* ---------- 投影模式 ---------- */
  function setProjector(on){
    S.projector = !!on;
    store.projector = S.projector;
    saveStore();
    document.body.classList.toggle("projector", S.projector);
    syncProjector();
    if (S.lessonId && !S.hub) setStageOffset(true);
  }
  function syncProjector(){
    [refs.tcProjector, refs.chProjector].forEach(function (b){
      if (!b) return;
      b.setAttribute("aria-pressed", S.projector ? "true" : "false");
      b.classList.toggle("on", S.projector);
    });
  }

  /* ---------- 开关面板 / 全局事件 ---------- */
  function closePanels(){
    var cr = document.getElementById("creator");
    if (cr) cr.classList.remove("acid-focus");
    safeCall(toggleCreator, [false]);
    safeCall(toggleQuantumPanel, [false]);
    if (typeof closePopover === "function") closePopover();
    var ic = document.getElementById("infoCard");
    if (ic) ic.classList.remove("show");
  }

  function bindGlobal(){
    document.addEventListener("keydown", function (e){
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      var lab = document.getElementById("crystalLab");
      if (lab && lab.classList.contains("open")) return;
      if (e.key === "Escape"){
        if (S.hub){ e.preventDefault(); leaveHub(false); }
        else if (S.lessonId){ e.preventDefault(); openHub(); }
        return;
      }
      if (!S.lessonId || S.hub) return;
      if (e.key === "ArrowRight"){ e.preventDefault(); nextStep(); }
      if (e.key === "ArrowLeft"){ e.preventDefault(); prevStep(); }
    });
    window.addEventListener("resize", function (){
      if (S.hub || S.lessonId) setStageOffset(true);
      else setStageOffset(false);
    });
    try {
      var mo = new MutationObserver(function (){
        if (S.lessonId && !S.hub) setStageOffset(true);
      });
      ["creator", "quantumPanel"].forEach(function (id){
        var el = document.getElementById(id);
        if (el) mo.observe(el, { attributes: true, attributeFilter: ["class"] });
      });
    } catch (e){}
  }

  /* ---------- 初始化 ---------- */
  function init(){
    var style = document.createElement("style");
    style.id = "classroomStyles";
    style.textContent = CLASSROOM_CSS;
    document.head.appendChild(style);

    loadStore();
    S.projector = !!store.projector;
    buildChrome();
    buildDock();
    buildHub();
    buildRail();
    document.body.classList.toggle("projector", S.projector);
    syncProjector();
    bindGlobal();

    var params = new URLSearchParams(location.search);
    var lessonParam = params.get("lesson");
    var free = params.get("free") === "1" || params.get("classroom") === "0";
    var hasAcid = params.has("acid");
    if (lessonParam && LESSON_BY_ID[lessonParam]){
      hideIntro();
      startLesson(lessonParam, 0, { initial: true });
    } else if (free || hasAcid){
      setContext("自由探索 · 实验台");
      document.title = "Electron Cloud · 有机化合物电子效应可视化";
      setStageOffset(false);
    } else {
      openHub({ initial: true });
    }
    renderHub();
  }

  return {
    init: init,
    openHub: openHub,
    startLesson: function (id, step){ return startLesson(id, step || 0); },
    nextStep: nextStep,
    prevStep: prevStep,
    toFree: exitToFree,
    setProjector: setProjector,
    resetProgress: function (){
      store.completed = {}; store.answers = {}; store.visited = {};
      store.lastLesson = null; store.lastStep = 0; saveStore(); renderHub();
    },
    getState: function (){
      return {
        hub: S.hub,
        lessonId: S.lessonId,
        step: S.step,
        complete: S.complete,
        projector: S.projector,
        completed: Object.keys(store.completed),
        answers: Object.keys(store.answers).length
      };
    },
    lessons: CLASSROOM_LESSONS,
    units: CLASSROOM_UNITS
  };
})();
window.Classroom = Classroom;
