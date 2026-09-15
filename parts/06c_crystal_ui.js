/* Crystal Lab owns its DOM, scientific state, requests and renderer. */
const CrystalLab = (() => {
  const style=document.createElement('style');
  style.textContent=`
/* Crystal Lab — unified with Electron Cloud design language (tokens from :root) */
#crystalBtn{width:40px;height:40px;flex:0 0 40px;border-radius:50%;padding:0;display:grid;place-items:center;color:#9ddccf;cursor:pointer;transition:all .18s}
#crystalBtn:hover{border-color:#9ddccf;box-shadow:0 0 18px #9ddccf22}
#crystalLab{box-sizing:border-box;position:fixed;inset:0;z-index:70;display:none;padding:0;border:0;border-radius:0;background:#04060a;color:var(--ink);font:12px/1.6 "SF Pro Display","SF Pro Text",-apple-system,"PingFang SC","Segoe UI",system-ui,sans-serif;overflow:hidden;color-scheme:dark;user-select:none;-webkit-font-smoothing:antialiased}
#crystalLab.open{display:block;animation:clOpen .3s cubic-bezier(.22,.9,.32,1)}
#crystalLab *{box-sizing:border-box}
#crystalLab button,#crystalLab input,#crystalLab select{font:inherit;color:inherit}
#crystalLab :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
/* ---------- top bar ---------- */
#crystalLab .cl-top{display:flex;align-items:center;gap:14px;padding:10px 16px;border-bottom:1px solid var(--stroke);background:linear-gradient(180deg,rgba(18,28,44,.92),rgba(9,13,21,.85));backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2)}
#crystalLab .cl-mark{width:34px;height:34px;flex:none;display:grid;place-items:center;color:#9ddccf;border:1px solid #9ddccf55;border-radius:10px;background:rgba(157,220,207,.08)}
#crystalLab .cl-mark svg{width:20px;height:20px}
#crystalLab .cl-titlewrap{min-width:0}
#crystalLab h2{font-size:15px;font-weight:600;letter-spacing:.1em;color:#eaf6ff;margin:0;line-height:1.2}
#crystalLab .cl-eyebrow{font-size:10px;letter-spacing:.18em;color:var(--dim);margin-top:2px}
#crystalLab .cl-top-right{margin-left:auto;display:flex;align-items:center;gap:12px}
#crystalLab .cl-engine{display:inline-flex;align-items:center;gap:7px;font-size:10px;letter-spacing:1px;color:var(--dim)}
#crystalLab .cl-engine i{width:7px;height:7px;border-radius:50%;background:var(--faint);transition:background .3s,box-shadow .3s}
#crystalLab .cl-engine[data-ready=yes] i{background:#9fe0b0;box-shadow:0 0 8px rgba(159,224,176,.7)}
#crystalLab .cl-engine[data-ready=load] i{background:var(--accent);animation:clPulse 1s infinite}
#crystalLab .cl-engine[data-ready=no] i{background:#5b6678}
@keyframes clPulse{50%{opacity:.3}}
@keyframes clOpen{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}
@keyframes clClose{from{opacity:1;transform:none}to{opacity:0;transform:translateY(8px) scale(.99)}}
#crystalLab.cl-closing{animation:clClose .16s ease-in forwards;pointer-events:none}
@media (prefers-reduced-motion:reduce){#crystalLab.open,#crystalLab.cl-closing{animation:none}}
#crystalLab .cl-close{width:30px;height:30px;padding:0;display:grid;place-items:center;border-radius:8px;border:1px solid var(--stroke);background:transparent;color:var(--dim);cursor:pointer;font-size:13px;line-height:1}
#crystalLab .cl-close:hover{color:#eaf6ff;border-color:rgba(124,199,255,.45)}
/* ---------- layout ---------- */
#crystalLab .cl-layout{display:grid;grid-template-columns:320px minmax(0,1fr);height:calc(100% - 56px)}
#crystalLab .cl-side{overflow:auto;scrollbar-width:thin;scrollbar-color:#2c3d57 transparent;padding:6px 0 16px;border-right:1px solid var(--stroke);background:linear-gradient(180deg,rgba(10,15,24,.7),rgba(7,10,16,.55))}
#crystalLab section.cl-pane{padding:15px 16px;border-bottom:1px solid var(--stroke)}
#crystalLab .cl-pane h3{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:600;letter-spacing:.16em;color:#cfe0f5;margin:0 0 12px}
#crystalLab .cl-pane h3 .cl-idx{width:22px;height:22px;flex:none;border-radius:50%;display:inline-grid;place-items:center;background:rgba(9,15,26,.95);border:1px solid rgba(124,199,255,.4);color:var(--accent);font:600 11px/1 ui-monospace,SFMono-Regular,monospace;letter-spacing:0}
#crystalLab .cl-pane h3 .cl-t{font-size:11px;font-weight:600;letter-spacing:.14em;color:#d6e4f6}
#crystalLab .cl-pane h3 .cl-chip{margin-left:auto;font:9px/1.7 ui-monospace,SFMono-Regular,monospace;color:var(--faint);border:1px solid rgba(163,182,214,.16);border-radius:20px;padding:1px 8px;letter-spacing:.3px;white-space:nowrap;flex:none;transition:all .2s}
#crystalLab .cl-pane h3 .cl-chip.done{color:#9fe0b0;border-color:rgba(159,224,176,.45)}
#crystalLab .cl-pane h3 .cl-chip.now{color:#0a1420;background:var(--accent);border-color:transparent;font-weight:600}
#crystalLab .cl-pane h3 .cl-chip.run{color:#ffd9a8;border-color:rgba(255,179,92,.55);animation:clPulse 1.2s infinite}
#crystalLab .cl-guide{list-style:none;margin:2px 0 0;padding:0;display:flex;flex-direction:column;gap:7px}
#crystalLab .cl-guide li{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--stroke);border-radius:10px;padding:8px 10px;background:rgba(255,255,255,.02)}
#crystalLab .cl-guide li .n{width:20px;height:20px;flex:none;border-radius:50%;display:grid;place-items:center;font:600 10px/1 ui-monospace,SFMono-Regular,monospace;color:var(--faint);border:1px solid rgba(163,182,214,.28);background:rgba(7,11,18,.6)}
#crystalLab .cl-guide li h5{margin:0;font-size:11px;font-weight:600;color:#d6e4f6;letter-spacing:.3px}
#crystalLab .cl-guide li p{margin:2px 0 0;font-size:10px;color:var(--dim);letter-spacing:.3px;line-height:1.55}
#crystalLab .cl-guide li.on{border-color:rgba(124,199,255,.45);background:rgba(124,199,255,.06)}
#crystalLab .cl-guide li.on .n{color:#0a1420;background:var(--accent);border-color:transparent}
#crystalLab .cl-guide li.done .n{color:#9fe0b0;border-color:rgba(159,224,176,.55)}
#crystalLab .cl-guide li.run{border-color:rgba(255,179,92,.4)}
#crystalLab .cl-guide li.run .n{color:#ffd9a8;border-color:rgba(255,179,92,.6)}
#crystalLab .cl-guide-title{font-size:11px;font-weight:600;letter-spacing:.1em;color:#cfe0f5;margin:0 0 8px}
#crystalLab .cl-pane h3 .cl-state{margin-left:auto;font:10px ui-monospace,monospace;color:var(--dim);letter-spacing:.05em}
#crystalLab label.cl-field{display:flex;flex-direction:column;gap:4px;color:var(--dim);font-size:10px;letter-spacing:.5px;margin:0 0 9px}
#crystalLab label.cl-field em{font-style:normal;color:var(--faint);font-weight:400}
#crystalLab .cl-row{display:flex;gap:8px;align-items:flex-end}
#crystalLab .cl-row>*{flex:1;min-width:0}
#crystalLab .cl-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
#crystalLab .cl-actions>button{flex:1;white-space:nowrap}
#crystalLab select,#crystalLab input:not([type=checkbox]):not([type=range]){width:100%;min-width:0;background:#0b1320;border:1px solid var(--stroke);border-radius:8px;padding:7px 8px;color:#d9e6f7;font-size:12px;outline:none;transition:border-color .15s,background .15s;height:32px}
#crystalLab select:focus,#crystalLab input:not([type=checkbox]):not([type=range]):focus{border-color:rgba(124,199,255,.55);background:#0e1726}
#crystalLab select option{background:#0d1622;color:#d9e6f7}
#crystalLab input[type=range]{accent-color:var(--accent);width:100%;height:3px;margin:5px 0}
#crystalLab input[type=checkbox]{accent-color:var(--accent);vertical-align:-2px;margin-right:6px}
#crystalLab input[type=number]{font-variant-numeric:tabular-nums}
#crystalLab .dshell-btn,#crystalLab .dshell-btnGhost{border-radius:8px;padding:7px 12px;font-size:11px;letter-spacing:1px;font-family:inherit;cursor:pointer;transition:all .15s;white-space:nowrap}
#crystalLab .dshell-btnGhost{border:1px solid rgba(163,182,214,.22);background:transparent;color:var(--dim)}
#crystalLab .dshell-btnGhost:hover{color:#eaf6ff;border-color:rgba(124,199,255,.45)}
#crystalLab .cl-wide{width:100%}
#crystalLab .cl-btnrow{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}
#crystalLab .cl-muted{font-size:9px;color:var(--faint);letter-spacing:.5px;line-height:1.7;margin:7px 0 0;overflow-wrap:anywhere}
#crystalLab .cl-muted a{color:#7fb8e8;text-decoration:none}
#crystalLab .cl-muted a:hover{text-decoration:underline}
#crystalLab .cl-warn{font-size:10px;color:var(--amber);line-height:1.6;margin:7px 0 0}
#crystalLab .cl-setup{margin-top:9px;padding:10px 11px;border:1px solid rgba(124,199,255,.3);border-radius:10px;background:rgba(11,19,32,.75)}
#crystalLab .cl-setup ol{margin:0;padding-left:16px;font-size:10px;color:var(--dim);line-height:1.75}
#crystalLab .cl-setup code{display:block;margin:8px 0 6px;padding:7px 8px;border-radius:8px;background:#0b1320;border:1px solid var(--stroke);color:#cfe6ff;font:10px/1.6 ui-monospace,SFMono-Regular,monospace;overflow-wrap:anywhere;-webkit-user-select:all;user-select:all}
#crystalLab .cl-setup-row{display:flex;gap:6px;margin-top:8px}
#crystalLab .cl-setup-row>*{flex:1;text-align:center}
#crystalLab .cl-setup a.dshell-btnGhost{display:block;text-decoration:none;line-height:1.6}
#crystalLab .cl-setup a.dshell-btnGhost[hidden]{display:none}
#crystalLab .cl-setup .cl-muted{margin-top:7px}
#crystalLab details{margin-top:10px;font-size:10px;color:var(--dim);line-height:1.7}
#crystalLab summary{cursor:pointer;color:#b9cfe6;letter-spacing:.5px}
#crystalLab details p{margin:6px 0;overflow-wrap:anywhere}
/* ---------- stage ---------- */
#crystalLab .cl-stagewrap{display:flex;flex-direction:row;align-items:stretch;min-height:0;height:100%;padding:12px 14px 14px;gap:12px}
#crystalLab .cl-canvasbox{flex:1;min-width:0;display:flex;align-items:center;justify-content:center}
#crystalLab .cl-viewportwrap{position:relative;flex:none;width:min(100%,calc(100vh - 128px));aspect-ratio:1/1;border-radius:14px;overflow:hidden;border:1px solid var(--stroke);background:radial-gradient(120% 90% at 50% 20%,#13233b 0%,#080d16 70%);box-shadow:inset 0 0 60px rgba(0,0,0,.4)}
#crystalLab .cl-viewport{position:absolute;inset:0;overflow:hidden}
#crystalLab .cl-viewport canvas{display:block;width:100%;height:100%;touch-action:none;outline:none}
#crystalLab .cl-headline{position:absolute;top:12px;left:14px;right:14px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;pointer-events:none}
#crystalLab .cl-headline .cl-left{min-width:0}
#crystalLab .cl-formula{font-size:20px;font-weight:650;letter-spacing:.02em;color:#eef6ff;text-shadow:0 1px 12px rgba(0,0,0,.55);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#crystalLab .cl-meta{font-size:10px;color:#aebdd1;letter-spacing:.4px;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#crystalLab .cl-hint{text-align:right;font-size:10px;color:#8fa2bb;line-height:1.8;letter-spacing:.4px}
#crystalLab .cl-hint span{display:block;font-size:9px;color:#5f7189}
#crystalLab .cl-tools{position:absolute;left:14px;right:14px;bottom:12px;display:flex;justify-content:space-between;align-items:flex-end;gap:10px;pointer-events:none}
#crystalLab .cl-legendbox{display:flex;flex-direction:column;gap:4px;min-width:0;max-width:62%}
#crystalLab .cl-legend{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:11px;color:#c8d9ec;background:rgba(7,11,18,.62);border:1px solid var(--stroke);border-radius:10px;padding:6px 10px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
#crystalLab .cl-legend i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;vertical-align:-1px}
#crystalLab .cl-caption{font-size:9px;color:var(--faint);letter-spacing:.5px;line-height:1.7}
#crystalLab .cl-fit{pointer-events:auto}
/* ---------- results bench ---------- */
#crystalLab .cl-bench{width:min(430px,34vw);flex:0 0 auto;display:flex;flex-direction:column;min-height:0;background:rgba(9,13,21,.78);border:1px solid var(--stroke);border-radius:14px;overflow:hidden;backdrop-filter:blur(12px) saturate(1.1);-webkit-backdrop-filter:blur(12px) saturate(1.1)}
#crystalLab .cl-inspect{flex:none;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:9px 14px;border-bottom:1px solid var(--stroke)}
#crystalLab .cl-inspect label{font-size:10px;color:var(--dim);letter-spacing:.5px}
#crystalLab .cl-inspect select{width:auto;min-width:180px;height:28px;padding:3px 8px;font-size:11px}
#crystalLab .cl-mono{font:11px/1.6 ui-monospace,SFMono-Regular,monospace;font-variant-numeric:tabular-nums;color:#bcd6f2;letter-spacing:.3px}
#crystalLab .cl-neighbor{color:var(--dim);font-size:10px;letter-spacing:.3px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-left:auto}
#crystalLab .cl-results{flex:1;min-height:0;overflow:auto;padding:12px 14px 10px;scrollbar-width:thin;scrollbar-color:#2c3d57 transparent}
#crystalLab .cl-results h4{font-size:11px;font-weight:600;letter-spacing:.16em;color:#cfe0f5;margin:0 0 10px;display:flex;align-items:center;gap:10px}
#crystalLab .cl-results h4 span{font-size:10px;color:var(--faint);letter-spacing:.3px;font-weight:400}
#crystalLab .cl-empty{font-size:10px;color:var(--dim);line-height:1.8;letter-spacing:.3px}
#crystalLab .cl-empty .cl-quick{margin-top:10px}
#crystalLab .cl-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:4px 0 12px}
#crystalLab .cl-metric{border:1px solid var(--stroke);border-radius:10px;padding:8px 10px;background:rgba(255,255,255,.02)}
#crystalLab .cl-metric small{display:block;font-size:9px;color:var(--faint);letter-spacing:.5px;margin-bottom:4px}
#crystalLab .cl-metric b{display:block;font:600 17px/1.4 ui-monospace,SFMono-Regular,monospace;color:#e8f3ff;font-variant-numeric:tabular-nums}
#crystalLab .cl-ctl{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:6px 0 2px}
#crystalLab .cl-ctl label{font-size:10px;color:var(--dim);letter-spacing:.5px}
#crystalLab .cl-ctl .cl-field{flex:1;min-width:150px;margin:0}
#crystalLab .cl-check{display:inline-flex;align-items:center;font-size:10px;color:var(--dim);letter-spacing:.4px;margin-right:14px;cursor:pointer}
#crystalLab .cl-note{font-size:9px;color:var(--faint);letter-spacing:.4px;line-height:1.7;margin:8px 0 0}
#crystalLab .cl-status{flex:none;margin-top:0;border-top:1px solid var(--stroke);padding:8px 14px 6px;font-size:10px;letter-spacing:.4px;color:var(--dim);min-height:22px;display:flex;align-items:center;gap:8px}
#crystalLab .cl-status .dot{width:6px;height:6px;border-radius:50%;flex:none;background:var(--faint)}
#crystalLab .cl-status[data-tone=success]{color:#b8e6c4}
#crystalLab .cl-status[data-tone=success] .dot{background:#9fe0b0}
#crystalLab .cl-status[data-tone=error]{color:#ffc1b8}
#crystalLab .cl-status[data-tone=error] .dot{background:#ff9a8f}
#crystalLab .cl-counting{font-size:9px;color:var(--faint);letter-spacing:.4px;line-height:1.7;margin-top:3px}
/* ---------- responsive ---------- */
@media(max-width:900px){
  #crystalLab .cl-layout{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr);height:calc(100% - 56px);overflow:auto}
  #crystalLab .cl-side{border-right:0;border-bottom:1px solid var(--stroke)}
  #crystalLab .cl-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}
  #crystalLab .cl-stagewrap{flex-direction:column;overflow:visible}
  #crystalLab .cl-canvasbox{width:100%}
  #crystalLab .cl-viewportwrap{width:min(100%,calc(100vh - 300px))}
  #crystalLab .cl-bench{width:100%;flex:none;max-height:46vh}
  #crystalLab .cl-results{flex:1 1 auto;max-height:34vh}
}
@media(max-width:560px){
  #crystalBtn{width:36px;height:36px;flex-basis:36px}
  #crystalLab .cl-top{flex-wrap:wrap;padding:8px 10px}
  #crystalLab .cl-hint{display:none}
}

/* ---------- A 档扩展：驻点提示 / 参考态 / 组分扫描 / DFT 导出 ---------- */
#crystalLab .cl-saddle{display:block;margin:0 0 10px;padding:8px 10px;border:1px solid rgba(255,179,92,.4);border-radius:10px;background:rgba(255,179,92,.08);color:#ffd9a8;font-size:10px;line-height:1.7;letter-spacing:.3px}
#crystalLab .cl-refrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:4px 0 2px}
#crystalLab .cl-refrow .cl-mono{font-size:10px;white-space:normal;overflow-wrap:anywhere}
#crystalLab .cl-sublabel{font-size:10px;font-weight:600;letter-spacing:.14em;color:#cfe0f5;margin:12px 0 8px}
#crystalLab .cl-btn3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:4px}
#crystalLab .cl-list{margin-top:10px;border:1px solid var(--stroke);border-radius:10px;padding:8px;background:rgba(255,255,255,.015);overflow-x:auto;max-width:100%;scrollbar-width:thin;scrollbar-color:#2c3d57 transparent}
#crystalLab .cl-list .cl-cap{font-size:10px;color:#b8e6c4;letter-spacing:.3px;margin:0 0 4px;line-height:1.6}
#crystalLab .cl-list .cl-cap.err{color:#ffb3a8}
#crystalLab .cl-list-table{width:100%;min-width:560px;border-collapse:collapse;font-size:10px;margin:4px 0 8px}
#crystalLab .cl-list-table th{color:var(--faint);font-weight:500;text-align:left;letter-spacing:.4px;padding:3px 6px;border-bottom:1px solid var(--stroke);white-space:nowrap}
#crystalLab .cl-list-table td{padding:4px 6px;border-bottom:1px solid rgba(163,182,214,.08);color:#cfe0f5;font-variant-numeric:tabular-nums;white-space:nowrap}
#crystalLab .cl-list-table tr.run td{color:#9fd8ff}
#crystalLab .cl-list-table tr.ok td{color:#b8e6c4}
#crystalLab .cl-list-table tr.err td{color:#ffb3a8}
#crystalLab .cl-list-table td.el{font-weight:600;color:#eef6ff}
#crystalLab .cl-batch{margin-top:10px;padding:10px;border:1px dashed rgba(124,199,255,.38);border-radius:12px;background:rgba(124,199,255,.045)}
#crystalLab select[multiple]{height:auto;min-height:132px;padding:6px}
#crystalLab select[multiple] option{padding:2px 4px}

`;
  document.head.appendChild(style);
  const icon='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/><path d="m7.5 4.5 9 5v10M7.5 19.5v-10l9-5" opacity=".5"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/></svg>';
  const entry=document.createElement('button');entry.id='crystalBtn';entry.className='panel';entry.title='Crystal Lab · 晶体实验室';entry.setAttribute('aria-label','晶体实验室');entry.innerHTML=icon;
  document.getElementById('quantumBtn').after(entry);
  const lab=document.createElement('section');lab.id='crystalLab';lab.setAttribute('aria-labelledby','cl-title');lab.setAttribute('aria-hidden','true');
  lab.innerHTML=`
  <header class="cl-top">
    <div class="cl-mark">${icon}</div>
    <div class="cl-titlewrap"><h2 id="cl-title">晶体实验室</h2><div class="cl-eyebrow">周期结构 · 局部弛豫</div></div>
    <div class="cl-top-right">
      <span class="cl-engine"><i></i><span id="cl-engine-dot">离线</span></span>
      <button class="cl-close" id="cl-close" aria-label="退出晶体实验室">✕</button>
    </div>
  </header>
  <div class="cl-layout">
    <aside class="cl-side">
      <section class="cl-pane">
        <h3 data-step="1"><span class="cl-idx">1</span><span class="cl-t">结构参数</span><span class="cl-chip"></span></h3>
                <div class="cl-sublabel" style="margin-top:2px">晶型与模板</div>
          <label class="cl-field">晶体模板<select id="cl-template"><option value="">选择常见化合物…</option></select></label>
        <button id="cl-load-template" class="dshell-btnGhost cl-wide" disabled>载入模板 · 1 × 1 × 1</button>
        <p id="cl-template-note" class="cl-muted"></p>
        <label class="cl-field">晶体结构<select id="cl-kind"></select></label>
        <div class="cl-row">
          <label class="cl-field">A 位 / 主体元素<select id="cl-el-a"></select></label>
          <label class="cl-field" id="cl-b-field">B 位元素<select id="cl-el-b"></select></label>
          <label class="cl-field" id="cl-c-field" hidden>C 位元素<select id="cl-el-c"></select></label>
        </div>
        <div class="cl-row">
                  <div class="cl-sublabel" style="margin-top:12px">晶格与超胞</div>
          <label class="cl-field">晶格常数 a · Å<input id="cl-a" type="number" min="1" max="20" step=".01" value="2.88"></label>
          <label class="cl-field" id="cl-ratio-field" hidden>c / a<input id="cl-ratio" type="number" step=".001" value="1.632993"></label>
          <button id="cl-regenerate" class="dshell-btnGhost cl-auto" title="按当前参数重新生成初始猜测结构，清除掺杂、空位和弛豫结果">生成</button>
        </div>
        <p id="cl-prototype-note" class="cl-muted"></p>
        <div class="cl-row">
          <label class="cl-field">超胞 x<input id="cl-nx" type="number" value="3" min="1" max="8"></label>
          <label class="cl-field">y<input id="cl-ny" type="number" value="3" min="1" max="8"></label>
          <label class="cl-field">z<input id="cl-nz" type="number" value="3" min="1" max="8"></label>
        </div>
        <div class="cl-actions"><button id="cl-build" class="dshell-btn cl-wide">生成晶体</button></div>
        <div class="cl-btnrow">
          <button id="cl-import" class="dshell-btnGhost">导入结构</button>
          <button id="cl-json" class="dshell-btnGhost">导出项目</button>
          <button id="cl-xyz" class="dshell-btnGhost cl-wide">XYZ</button>
        </div>
        <input id="cl-file" type="file" accept=".json,.cif,.vasp,.poscar,.xyz,.extxyz" hidden>
        <p class="cl-muted">晶格常数为初始猜测，可调整 · 上限 512 原子</p>
      </section>
      <section class="cl-pane">
        <h3 data-step="2"><span class="cl-idx">2</span><span class="cl-t">位点与掺杂</span><span class="cl-chip"></span></h3>
        <div class="cl-row">
                  <div class="cl-sublabel" style="margin-top:2px">单原子编辑</div>
          <label class="cl-field">替换元素<select id="cl-dopant"></select></label>
          <label class="cl-field">子晶格<select id="cl-site"><option value="A">A 位</option><option value="B">B 位</option><option value="all">全部位点</option></select></label>
        </div>
        <div class="cl-actions">
          <button id="cl-substitute" class="dshell-btnGhost">替换选中原子</button>
          <button id="cl-vacancy" class="dshell-btnGhost">移除选中原子</button>
        </div>
        <div class="cl-row" style="margin-top:4px">
                  <div class="cl-sublabel" style="margin-top:12px">随机掺杂</div>
          <label class="cl-field">随机数量<input id="cl-count" type="number" min="1" max="512" value="1"></label>
          <label class="cl-field">随机种子<input id="cl-seed" type="number" step="1" value="42"></label>
        </div>
        <div class="cl-actions"><button id="cl-random" class="dshell-btnGhost cl-wide">按位点随机替换</button></div>
        <div class="cl-sublabel" style="margin-top:12px">批量替换弛豫</div>
        <div class="cl-actions" style="margin-top:4px"><button id="cl-batch-enter" class="dshell-btnGhost cl-wide" disabled>批量替换弛豫（多原子逐个弛豫）…</button></div>
        <div id="cl-batch" class="cl-batch" hidden>
<p class="cl-muted">两种批量弛豫：A) 多个原子 → 同一种替换元素；B) 一个原子 → 多种替换元素。每轮都从当前结构重建、独立弛豫，完成一个即按单个弛豫一样显示在右侧并累计到列表；可导出 CSV。ΔE 为 MACE 近似，非形成能。</p>
          <label class="cl-field">批量模式<select id="cl-batch-mode"><option value="many">多个原子 → 一种替换元素</option><option value="one">一个原子 → 多种替换元素</option></select></label>
          <div id="cl-batch-many">
            <label class="cl-field">候选原子（多选，或按住 Cmd/Ctrl 点击模型原子）<select id="cl-batch-atoms" multiple size="7"></select></label>
            <div class="cl-actions">
              <button id="cl-batch-all" class="dshell-btnGhost">全选</button>
              <button id="cl-batch-none" class="dshell-btnGhost">清空</button>
            </div>
            <p class="cl-muted">「替换元素」取 02 栏顶部的选择。</p>
          </div>
          <div id="cl-batch-one" hidden>
            <label class="cl-field">目标原子<select id="cl-batch-target"></select></label>
            <label class="cl-field">替换元素（逗号分隔）<input id="cl-batch-elements" value="Co,Fe,Mn,Cr" spellcheck="false"></label>
            <p class="cl-muted">也可直接点击模型中的某个原子来指定目标。</p>
          </div>
          <div class="cl-actions">
            <button id="cl-batch-run" class="dshell-btn cl-wide" disabled>开始批量弛豫</button>
            <button id="cl-batch-cancel" class="dshell-btnGhost cl-wide" hidden disabled>停止（当前步后）</button>
          </div>
                    <div id="cl-batch-list" class="cl-list" hidden>
            <p id="cl-batch-cap" class="cl-cap"></p>
            <table class="cl-list-table">
              <thead><tr><th>原子</th><th>替换</th><th>E 终 · eV</th><th>ΔE · eV/atom</th><th>体积 · Å³</th><th>步数</th><th>最大力 · eV/Å</th><th>状态</th></tr></thead>
              <tbody id="cl-batch-body"></tbody>
            </table>
            <button id="cl-batch-csv" class="dshell-btnGhost cl-wide" hidden>导出 CSV</button>
          </div>
        </div>
        <p id="cl-composition" class="cl-muted"></p>
      </section>
      <section class="cl-pane">
        <h3 data-step="3"><span class="cl-idx">3</span><span class="cl-t">结构弛豫</span><span class="cl-chip"></span></h3>
                <div class="cl-sublabel" style="margin-top:2px">计算设置</div>
          <label class="cl-field">优化范围<select id="cl-relax-cell"><option value="fixed">原子位置 · 固定晶胞</option><option value="cell">原子位置 + 晶胞 · 零外压</option></select></label>
        <div class="cl-row">
          <label class="cl-field">力阈值 · eV/Å<input id="cl-fmax" type="number" min=".001" max=".5" step=".01" value=".03"></label>
          <label class="cl-field">最多步数<input id="cl-steps" type="number" min="1" max="500" value="100"></label>
        </div>
        <div class="cl-actions">
          <button id="cl-run" class="dshell-btn cl-wide" disabled>开始弛豫</button>
          <button id="cl-cancel" class="dshell-btnGhost" hidden>停止</button>
        </div>
        <button id="cl-detach" class="dshell-btnGhost cl-wide" style="margin-top:6px" hidden>放弃本地任务跟踪</button>
        <progress id="cl-progress" max="100" value="0" hidden></progress>
        <p id="cl-engine-label" class="cl-muted">正在连接本地计算引擎…</p>
        <p id="cl-compatibility" class="cl-warn" hidden></p>
        <button id="cl-deploy" class="dshell-btnGhost cl-wide" style="margin-top:8px" aria-expanded="false">一键部署引擎…</button>
        <div id="cl-deploy-panel" class="cl-setup" hidden>
          <ol>
            <li>下载对应系统的启动脚本（或在项目根目录的终端里运行下面的命令）。</li>
            <li>运行它：自动准备 Python 环境、安装固定版本依赖、启动 8080 页面与 8765 引擎，并等待模型就绪。</li>
            <li>脚本跑完回到本页，状态会自动刷新；「开始弛豫」可点击即代表引擎可用。</li>
          </ol>
          <div class="cl-setup-row">
            <a id="cl-deploy-download" class="dshell-btnGhost" href="tools/启动晶体实验室.command" download="启动晶体实验室.command">macOS / Linux 脚本</a>
            <a id="cl-deploy-download-win" class="dshell-btnGhost" href="tools/start-crystal-lab.bat" download="start-crystal-lab.bat">Windows 脚本 (.bat)</a>
          </div>
          <div class="cl-setup-row">
            <button id="cl-deploy-copy" class="dshell-btnGhost">复制命令</button>
          </div>
          <code id="cl-deploy-cmd">bash "tools/启动晶体实验室.command"</code>
          <p id="cl-deploy-note" class="cl-muted"></p>
        </div>
        <details><summary>计算引擎与适用范围</summary>
          <p>MACE-MPA-0 通用机器学习原子势 · 0 K 局部能量最小化。模型覆盖元素 ≠ 已验证任意合金；科研结论需针对体系验证。</p>
          <label class="cl-field">本地引擎地址<input id="cl-endpoint" value="http://127.0.0.1:8765" spellcheck="false"></label>
          <button id="cl-connect" class="dshell-btnGhost">重新连接</button>
          <p><a href="crystal-engine/README.md" target="_blank" rel="noopener">本地引擎安装说明</a> · <a href="https://github.com/ACEsuit/mace-foundations" target="_blank" rel="noopener">模型来源与许可证</a></p>
          <p>本引擎计算能量、力、应力与结构，不生成电子密度；真实电子场可经 Quantum Data 入口导入。</p>
        </details>
      </section>
      <section class="cl-pane">
        <h3 data-step="4"><span class="cl-idx">4</span><span class="cl-t">DFT 导出与验证</span><span class="cl-chip"></span></h3>
        <div class="cl-btn3">
          <button id="cl-export-poscar" class="dshell-btnGhost" disabled>POSCAR</button>
          <button id="cl-export-incar" class="dshell-btnGhost" disabled>INCAR</button>
          <button id="cl-export-kpoints" class="dshell-btnGhost" disabled>KPOINTS</button>
        </div>
        <p class="cl-muted">导出当前结构为 VASP 输入起点（POTCAR 按 POSCAR 物种顺序自行拼接；K 点与 ISMEAR 需按体系核对）。批量替换弛豫在「02 位点与掺杂」。外部跑完后，把 CHGCAR / CHG 经底部 Quantum Data 入口导入，查看 DFT 计算的真实电子密度——本工具不计算电子密度。</p>
      </section>
    </aside>
    <main class="cl-stagewrap">
      <div class="cl-canvasbox">
      <div class="cl-viewportwrap">
        <div id="cl-viewport" class="cl-viewport"></div>
        <div class="cl-headline">
          <div class="cl-left"><div id="cl-formula" class="cl-formula"></div><div id="cl-structure-label" class="cl-meta"></div></div>
          <div class="cl-hint">拖动旋转 · 点击选原子<span id="cl-boundary">周期边界 · 坐标单位 Å</span></div>
        </div>
        <div class="cl-tools">
          <div class="cl-legendbox"><div id="cl-legend" class="cl-legend"></div><div class="cl-caption">连线为几何近邻，不代表键级</div></div>
          <button id="cl-fit" class="dshell-btnGhost cl-fit">居中</button>
        </div>
      </div>
      </div>
      <div class="cl-bench">
        <div class="cl-inspect">
          <label for="cl-atom">选中原子</label>
          <select id="cl-atom"></select>
          <span id="cl-atom-label" class="cl-mono"></span>
          <span id="cl-neighbor" class="cl-neighbor"></span>
        </div>
        <div class="cl-results">
          <h4>结构比较<span id="cl-result-label">等待计算</span></h4>
          <div id="cl-empty" class="cl-empty">
            <h5 id="cl-guide-title" class="cl-guide-title"></h5>
            <ol id="cl-guide-list" class="cl-guide"></ol>
            <div class="cl-actions cl-quick"><button id="cl-quick-run" class="dshell-btn" disabled>计算当前结构</button></div>
            <p class="cl-note" style="margin:10px 0 0">右侧结果面板：能量差为同超胞弛豫能（MACE 近似，非形成能）；插值仅供结构比较，不代表动力学。</p>
          </div>
          <div id="cl-result" hidden>
            <p id="cl-saddle" class="cl-saddle" hidden></p>
            <div class="cl-metrics">
              <div class="cl-metric"><small>弛豫能量变化 · eV/atom</small><b id="cl-energy">—</b></div>
              <div class="cl-metric"><small>内部位移 RMS · Å</small><b id="cl-rms">—</b></div>
              <div class="cl-metric"><small>最大原子力 · eV/Å</small><b id="cl-force">—</b></div>
              <div class="cl-metric"><small>晶胞体积变化 · %</small><b id="cl-volume">—</b></div>
            </div>
            <div class="cl-ctl">
              <label class="cl-field">初始 → 弛豫后 <span id="cl-t-label">100%</span><input id="cl-t" type="range" min="0" max="1" step=".01" value="1"></label>
              <label class="cl-field">位移显示倍率<select id="cl-amp"><option value="1">1× · 真实比例</option><option value="5">5×</option><option value="10">10×</option><option value="25">25×</option></select></label>
              <label class="cl-field">着色<select id="cl-color"><option value="element">元素</option><option value="displacement">内部位移</option></select></label>
            </div>
            <div class="cl-ctl">
              <label class="cl-check"><input id="cl-ghosts" type="checkbox" checked>初始轮廓</label>
              <label class="cl-check"><input id="cl-arrows" type="checkbox" checked>位移箭头</label>
              <button id="cl-adopt" class="dshell-btnGhost">将结果作为新起点</button>
            </div>
            <div class="cl-refrow">
              <button id="cl-refset" class="dshell-btnGhost">存为参考</button>
              <button id="cl-refclear" class="dshell-btnGhost" hidden>清除参考</button>
              <span id="cl-refdesc" class="cl-mono"></span>
            </div>
            <p class="cl-note">插值仅供结构比较，不代表动力学；倍率只影响显示，数值为真实尺度；能量差为弛豫能，非缺陷形成能。</p>
            <details><summary>模型、应力与可复现记录</summary><p id="cl-provenance" class="cl-mono"></p></details>
          </div>
        </div>
        <div id="cl-status" class="cl-status" role="status" aria-live="polite"><span class="dot"></span><span>准备搭建晶体</span></div>
      </div>
    </main>
  </div>`;
;
  document.body.appendChild(lab);
  const $=id=>lab.querySelector(`#cl-${id}`), val=id=>$(id).value, num=id=>Number(val(id));
  const counting=document.createElement('div');counting.id='cl-counting';counting.className='cl-caption';$('legend').after(counting);
  const state={structure:null,source:'B2 · 3 × 3 × 3',selected:null,result:null,job:null,health:null,engineReach:null,endpoint:'http://127.0.0.1:8765',history:[],engineBusy:false,reference:null,batchActive:false,batchCancel:false};
  let visual=null, healthTimer=null, pollTimer=null, importBusy=false, closeTimer=null;
  const status=(message,tone='')=>{$('status').textContent=message;$('status').dataset.tone=tone;};
  const safely=fn=>async()=>{try{await fn();}catch(e){status(e.message||'操作失败','error');}};
  for(const id of ['el-a','el-b','el-c','dopant']) for(const symbol of CrystalCore.symbols){const o=document.createElement('option');o.value=symbol;o.textContent=symbol;$(id).appendChild(o);}
  $('el-a').value='Ni';$('el-b').value='Al';$('el-c').value='O';$('dopant').value='Co';
  for(const [kind,p] of Object.entries(CrystalCore.prototypes)){
    const option=document.createElement('option');option.value=kind;option.textContent=p.label;$('kind').append(option);
    const presets=CrystalTemplates.filter(t=>t.kind===kind);if(!presets.length)continue;
    const group=document.createElement('optgroup');group.label=p.label;
    for(const t of presets){const o=document.createElement('option');o.value=t.id;o.textContent=t.name;group.append(o);}$('template').append(group);
  }
  let loadedTemplate=null,currentU=.375;
  function templateNote(){
    const t=CrystalTemplates.find(t=>t.id===val('template'));
    $('template-note').textContent=t?`${t.name} · ${CrystalCore.prototypes[t.kind].label}：载入重建 1×1×1 单晶胞，清除当前编辑；参数为近似起始值。`:`${CrystalTemplates.length} 个模板 · ${new Set(CrystalTemplates.map(x=>x.kind)).size} 类晶型`;
    $('load-template').disabled=!!state.job||importBusy||!t;
  }
  function kindFields(){
    const p=CrystalCore.prototypes[val('kind')];
    const roles=p.ratio?p.ratio.length:1;
    $('b-field').hidden=roles<2;$('c-field').hidden=roles<3;
    $('ratio-field').hidden=p.system==='cubic';
    const note=$('prototype-note');note.replaceChildren();
    if(p.reference){if(p.ratio)note.append(`${p.ratio.join(' : ')} 位点配比 · `);const a=document.createElement('a');a.href=`https://aflow.org/p/${p.reference}/`;a.target='_blank';a.rel='noopener';a.textContent='晶型来源';note.append(a);}
  }
  templateNote();kindFields();
  const fmt=(x,n=4)=>Number.isFinite(x)?x.toFixed(n):'—';
  function busyControls(){
    const locked=!!state.job||importBusy||state.batchActive;
    for(const id of ['build','regenerate','substitute','vacancy','random','import','adopt','endpoint','file'])$(id).disabled=locked;
    $('load-template').disabled=locked||!val('template');
    const unsupportedElements=state.health?.status==='ready'?[...new Set(state.structure?.atoms.filter(a=>!state.health.supportedElements.includes(a.element)).map(a=>a.element)||[])]:[];
    const unsupported=unsupportedElements.length>0;
    $('run').disabled=locked||state.health?.status!=='ready'||unsupported;
    $('quick-run').disabled=$('run').disabled;
    $('run').title=unsupported?'模型不支持当前结构中的部分元素':'';
    $('compatibility').hidden=!unsupported;$('compatibility').textContent=unsupported?`当前模型不支持 ${unsupportedElements.join('、')}。结构仍可编辑和导出。`:'';
    $('cancel').hidden=!state.job;$('progress').hidden=!state.job;
    if(!state.job)$('detach').hidden=true;
    batchUi();
    $('engine-dot').textContent=state.health?.status==='ready'?'已连接':state.health?.status==='loading'?'加载中':state.engineReach?'来源被拒':'离线';
    const chip=lab.querySelector('.cl-engine');if(chip)chip.setAttribute('data-ready',state.health?.status==='ready'?'yes':state.health?.status==='loading'?'load':'no');
    stepSync();
  }
  function legend(){
    const box=$('legend');box.replaceChildren();
    if(state.result&&val('color')==='displacement'){
      box.textContent=`内部位移：0 Å（蓝） → ${fmt(CrystalCore.compare(state.result.initial,state.result.final).max)} Å（橙）`;return;
    }
    const counts=new Map();state.structure.atoms.forEach(a=>counts.set(a.element,(counts.get(a.element)||0)+1));
    for(const [symbol,count] of counts){const s=document.createElement('span'), dot=document.createElement('i');dot.style.background=`#${elementInfo(symbol).color.toString(16).padStart(6,'0')}`;s.append(dot,`${symbol} · ${count}`);box.append(s);}
  }
  function inspect(){
    const s=state.structure;if(!s)return;
    const index=s.atoms.findIndex(a=>a.id===state.selected);
    if(index<0){$('atom').value='';$('atom-label').textContent='';$('neighbor').textContent='';visual?.select(null);return;}
    const a=s.atoms[index];
    $('atom').value=a.id;
    $('atom-label').textContent=`${state.result?'弛豫后 · ':''}${a.site==='all'?'位点':a.site+' 位'} · (${a.position.map(x=>fmt(x,3)).join(', ')}) Å`;
    const ns=CrystalCore.neighbors(s,index,Math.min(10,Math.max(...s.cell.map(v=>Math.hypot(...v)))));
    const closest=ns[0];
    let message=closest?`最近邻 ${closest.element} · ${fmt(closest.distance)} Å · 周期镜像已计入`:'10 Å 范围内未找到近邻';
    if(state.result){
      const c=CrystalCore.compare(state.result.initial,state.result.final);
      if(closest){
        const b=state.result.initial,other=b.atoms[closest.index];
        const delta=other.position.map((x,j)=>x-b.atoms[index].position[j]);
        const before=Math.hypot(...(closest.index===index?CrystalCore.cartesian(closest.image,b.cell):CrystalCore.minimumImage(delta,b.cell,b.pbc)));
        message=`同一近邻 ${closest.element}：${fmt(before)} → ${fmt(closest.distance)} Å · Δ ${fmt(closest.distance-before)} Å`;
      }
      message+=` · 内部位移 ${fmt(c.magnitudes[index])} Å`;
    }
    $('neighbor').textContent=message;visual?.select(a.id);
  }
  function refresh(){
    const s=state.structure;if(!s)return;
    if(state.selected!==null&&!s.atoms.some(a=>a.id===state.selected))state.selected=s.atoms[0].id;
    const counts=new Map();s.atoms.forEach(a=>counts.set(a.element,(counts.get(a.element)||0)+1));
    $('formula').textContent=[...counts].map(([el,n])=>`${el}${String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[Number(d)])}`).join(' ');
    $('structure-label').textContent=`来源：${state.source} · ${s.atoms.length} 原子 · ${fmt(CrystalCore.volume(s.cell),2)} Å³`;
    $('structure-label').title=$('structure-label').textContent;
    const copies=CrystalCore.boundaryImages(state.result?.initial||s,0.25); // display slop: relaxed atoms near a face still get closed-cell mirrors
    const terms=[.125,.25,.5,1].map(weight=>{
      const count=copies.filter(copy=>copy.weight===weight).length;
      return count?`${count} × ${weight===1?'1':`1/${1/weight}`}`:null;
    }).filter(Boolean);
    counting.textContent=`${state.result?'初始晶胞镜像':'晶胞显示'} ${copies.length} 个球 · 折算 ${terms.join(' + ')} = ${s.atoms.length} 原子`;
    counting.title='周期边界补全仅用于显示：角/棱/面/内部按 1/8、1/4、1/2、1 折算；计算与导出只用独立原子。';
    const axes=['a','b','c'].filter((_,i)=>s.pbc[i]);$('boundary').textContent=`${axes.length?`${axes.join('/')} 周期`:'非周期结构'} · 坐标单位 Å`;
    $('relax-cell').querySelector('option[value="cell"]').disabled=axes.length!==3;
    if(axes.length!==3)$('relax-cell').value='fixed';
    $('atom').replaceChildren(...[['', '未选中原子'], ...s.atoms.map((a,i)=>[a.id, `${i+1} · ${a.element} · ${a.site}`])].map(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;return o;}));$('atom').value=state.selected||'';
    const sites=[...new Set(s.atoms.map(a=>a.site))].filter(x=>x!=='all'); const previous=val('site');
    $('site').replaceChildren(...[...sites,'all'].map(x=>{const o=document.createElement('option');o.value=x;o.textContent=x==='all'?'全部位点':`${x} 位`;return o;}));
    $('site').value=previous==='all'||sites.includes(previous)?previous:(sites[0]||'all');
    const dopant=val('dopant'),total=s.atoms.filter(a=>a.element===dopant).length;
    const eligible=s.atoms.filter(a=>val('site')==='all'||a.site===val('site'));
    const onSite=eligible.filter(a=>a.element===dopant).length;
    $('composition').textContent=`${dopant} 总原子分数 ${fmt(total/s.atoms.length*100,2)}%（${total}/${s.atoms.length}）；当前位点 ${fmt(eligible.length?onSite/eligible.length*100:0,2)}%（${onSite}/${eligible.length}）。`;
    $('empty').hidden=!!state.result;$('result').hidden=!state.result;
    $('result-label').textContent=state.result?(state.result.converged?'已收敛 · 0 K':'未收敛 · 可继续优化'):'等待计算';
    if(state.result)visual?.showComparison(state.result.initial,state.result.final);else visual?.setStructure(s);
    fillBatch();legend();inspect();guideSync();busyControls();
  }
  function edited(s,action){
    CrystalCore.validate(s);state.structure=s;state.result=null;state.history.push({action,at:new Date().toISOString()});
    $('t').value='1';$('amp').value='1';$('color').value='element';visual?.setOptions({t:1,amplification:1,color:'element'});refresh();
  }
  function build(){
    if(state.job||importBusy)throw Error('请等待当前任务结束后再生成结构');
    const repeats=['nx','ny','nz'].map(num);
    const roles=CrystalCore.prototypes[val('kind')].ratio?CrystalCore.prototypes[val('kind')].ratio.length:1;
    const settings={kind:val('kind'),a:num('a'),cOverA:num('ratio'),u:currentU,repeats,elementA:val('el-a'),elementB:val('el-b'),elementC:roles>=3?val('el-c'):undefined};
    const s=CrystalCore.build(settings);
    state.source=`${loadedTemplate?loadedTemplate.name+' · ':''}${val('kind')} · ${repeats.join(' × ')}`;state.history=[];
    state.selected=s.atoms[0].id;edited(s,`build ${JSON.stringify(settings)}; template=${loadedTemplate?.id||'custom'}; parameters=starting guess`);
    visual?.fit();status('晶体已生成：点击原子选位点，或按位点随机替换。','success');
  }
  function endpoint(){const u=new URL(val('endpoint'));if(u.protocol!=='http:'||!['localhost','127.0.0.1','[::1]'].includes(u.hostname)||u.username||u.password||u.pathname!=='/'||u.search||u.hash)throw Error('引擎地址必须是本机 HTTP 地址，例如 http://127.0.0.1:8765');return u.origin;}
  async function api(path,options={},base=state.endpoint){
    let response;try{response=await fetch(base+path,{...options,headers:options.body?{'Content-Type':'application/json'}:undefined,signal:AbortSignal.timeout(15000)});}catch{throw Error('无法连接本地计算引擎；请检查引擎是否启动及地址是否正确。');}
    let data;try{data=await response.json();}catch{throw Error('引擎返回了无法识别的数据');}
    if(!response.ok){const error=Error(data.error||`计算引擎错误 (${response.status})`);error.httpStatus=response.status;throw error;}return data;
  }
  async function probeEngine(base){
    try{await fetch(base+'/v1/health',{mode:'no-cors',cache:'no-store',signal:AbortSignal.timeout(4000)});return true;}
    catch{return false;}
  }
  function isWindows(){
    const nav=typeof navigator==='undefined'?null:navigator;
    const label=nav?((nav.userAgentData&&nav.userAgentData.platform)||nav.platform||nav.userAgent||''):'';
    return /win/i.test(label);
  }
  function launcherCommand(){
    return isWindows()?'tools\\start-crystal-lab.bat':'bash "tools/启动晶体实验室.command"';
  }
  function engineDiagnosis(){
    const origin=location.origin;
    if(state.engineReach){
      const portNote=['127.0.0.1','localhost','[::1]'].includes(location.hostname)&&location.port!=='8080'?'（端口不是 8080）':'';
      return `本地引擎在运行，但拒绝了本页地址：引擎只接受 http://127.0.0.1:8080 或 http://localhost:8080 发来的请求。当前页面 ${origin}${portNote}。请改用 python3 -m http.server 8080 --bind 127.0.0.1 打开本页；确需其他来源时给引擎加 --allow-origin ${origin}。`;
    }
    if(location.protocol==='file:')return '本地计算引擎未运行；当前页面还是用 file:// 打开的，即使引擎在跑也会被来源白名单拒绝。请先运行启动脚本，再从 http://127.0.0.1:8080 打开本页。';
    return `本地计算引擎未运行：浏览器不能自行启动本机进程。点上方「一键部署引擎…」下载并运行启动脚本，或在项目根目录执行 ${launcherCommand()}。`;
  }
  function scheduleHealth(){
    clearInterval(healthTimer);
    healthTimer=setInterval(()=>{if(lab.classList.contains('open'))connect();},state.health?.status==='ready'?12000:6000);
  }
  function syncDeploy(){
    const filePage=location.protocol==='file:';
    $('deploy-download').hidden=filePage;
    $('deploy-download-win').hidden=filePage;
    $('deploy-cmd').textContent=launcherCommand();
    const stateText=state.health?.status==='ready'?'当前状态：引擎已连接。':state.engineReach?'当前状态：引擎在运行但拒绝本页来源（见上方提示）。':'当前状态：引擎未运行。';
    const how=isWindows()
      ?'Windows：双击 start-crystal-lab.bat，或在 cmd 里执行上面的命令；它需要 Python 3.10–3.12（没有时用 winget 安装 3.12），批处理会调用 tools/start_crystal_lab.py。'
      :'macOS：在项目里双击 tools/启动晶体实验室.command，或执行上面的命令（从浏览器下载的副本可能被 Gatekeeper 拦截，命令行更稳）；Linux 用 bash 运行同一个 .command。';
    $('deploy-note').textContent=filePage
      ?`${stateText} 本页是 file:// 打开的，脚本无法从这里下载：请在项目根目录执行上面的命令，或直接打开仓库的 tools/ 目录运行启动脚本。`
      :`${stateText} ${how}加 stop 可停止服务。两种脚本共用同一个 Python 启动器，日志与 PID 写在仓库外的运行时目录。`;
  }
  async function connect(){
    if(state.engineBusy)return;state.engineBusy=true;
    let base=state.endpoint;
    try{
      if(!state.job){base=endpoint();state.endpoint=base;}
    }catch(e){state.health=null;state.engineReach=null;$('engine-label').textContent=e.message;state.engineBusy=false;busyControls();scheduleHealth();return;}
    try{
      const health=await api('/v1/health',{},base);
      state.health=health;state.engineReach=true;
      $('engine-label').textContent=health.status==='ready'?`${health.model.name} · ${health.model.device} · ${health.supportedElements.length} 种元素`:health.message||'正在加载模型…';
      $('deploy').textContent='引擎已连接 · 部署与排查';
    }catch(e){
      state.health=null;
      state.engineReach=await probeEngine(base);
      const failure=e.message||'连接失败';
      $('engine-label').textContent=/无法连接/.test(failure)?engineDiagnosis():`${failure}（${engineDiagnosis()}）`;
      $('deploy').textContent='一键部署引擎…';
      if(state.engineReach)$('deploy-panel').hidden=false;
    }finally{state.engineBusy=false;busyControls();scheduleHealth();}
  }
  function showResult(r){
    CrystalCore.validateResult(r);
    const c=CrystalCore.compare(r.initial,r.final);state.result=r;state.structure=CrystalCore.clone(r.final);
    $('energy').textContent=fmt((r.energyFinal-r.energyInitial)/r.final.atoms.length,5);$('rms').textContent=fmt(c.rms);$('force').textContent=fmt(r.maxForce);$('volume').textContent=fmt(c.volumeChange,3);
    $('saddle').hidden=true;
    const _smax=Array.isArray(r.stressGPa)?Math.max(...r.stressGPa.map(Math.abs)):0;
    if(r.converged&&r.steps===0&&_smax>2){
      $('saddle').hidden=false;
      $('saddle').textContent='⚠ 0 步收敛提示：结构可能停在高对称驻点（最大内部应力 '+fmt(_smax,1)+' GPa）。请先施加微扰（如移动或替换个别原子）再重试——0 步不代表已达平衡。';
    }
    $('provenance').textContent=`${r.model.name} · ${r.model.version} · ${r.model.device} · ${r.model.dtype} | 参数 SHA256 ${r.model.sha256}\n${r.steps} 步 · ${fmt(r.elapsedSeconds,1)} s | 应力 (xx yy zz yz xz xy) GPa: ${r.stressGPa.map(x=>fmt(x,3)).join(' ')} | E初=${fmt(r.energyInitial,6)} eV，E终=${fmt(r.energyFinal,6)} eV。完整设置、模型标识和计算帧保存在导出项目中。`;
    $('t').value='1';$('t-label').textContent='100%';$('amp').value='1';visual?.setOptions({t:1,amplification:1});refresh();visual?.fit();syncRef();
  }
  async function poll(){
    if(!state.job)return;const id=state.job;let deliveringResult=false;
    try{
      const j=await api(`/v1/jobs/${encodeURIComponent(id)}`);if(state.job!==id)return;
      $('detach').hidden=true;
      $('progress').value=j.step||0;
      if(j.status==='completed'){
        deliveringResult=true;state.job=null;showResult(j.result);status(j.result.converged?`弛豫完成，${j.result.steps} 步达到收敛标准。`:'已达到步数上限，尚未收敛；请勿将其作为收敛结果。',j.result.converged?'success':'');
      }else if(j.status==='cancelled'||j.status==='error'){
        state.job=null;status(j.message||(j.status==='cancelled'?'计算已停止；保留运行前的结构。':'计算失败'),'error');
      }else status(`计算中 · 第 ${j.step||0} 步 · 最大原子力 ${fmt(j.maxForce)} eV/Å · ${fmt(j.elapsedSeconds,0)} s`);
    }catch(e){
      if(state.job!==id&&!deliveringResult)return;
      if(e.httpStatus===404){state.job=null;status('任务已不存在（引擎可能重启）；原结构已保留。','error');}
      else{if(state.job)$('detach').hidden=false;status(`${e.message}${state.job?' 正在恢复连接；可停止跟踪以恢复编辑。':''}`,'error');}
    }
    busyControls();if(state.job)pollTimer=setTimeout(poll,1500);
  }
  async function run(){
    if(state.job)return;CrystalCore.validate(state.structure);
    const settings={fmax:num('fmax'),maxSteps:num('steps'),relaxCell:val('relax-cell')==='cell',pressureGPa:0};
    if(!Number.isFinite(settings.fmax)||settings.fmax<.001||settings.fmax>.5||!Number.isInteger(settings.maxSteps)||settings.maxSteps<1||settings.maxSteps>500)throw Error('力阈值范围为 0.001–0.5 eV/Å，最多步数为 1–500');
    state.job='submitting';busyControls();status('正在提交结构…');
    try{const j=await api('/v1/relax',{method:'POST',body:JSON.stringify({structure:state.structure,settings})});if(typeof j.id!=='string')throw Error('任务编号无效');state.job=j.id;$('progress').max=settings.maxSteps;$('progress').value=0;poll();}
    catch(e){state.job=null;busyControls();throw e;}
  }
  function download(name,text,type){
    const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=url;a.download=name;a.hidden=true;
    // Keep the link in the active workspace so the browser can save from this view.
    lab.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);status(`已请求保存 ${name}`,'success');
  }
  async function importFile(){
    const file=$('file').files[0];$('file').value='';if(!file)return;
    const ext=file.name.split('.').pop().toLowerCase(),limit=ext==='json'?64:2;
    if(file.size>limit*1024*1024)throw Error(`此文件须小于 ${limit} MiB`);
    importBusy=true;busyControls();status('正在解析结构…');
    try{
      const text=await file.text();let s,project=null;
      if(ext==='json'){
        project=JSON.parse(text);if(project.schemaVersion!==1)throw Error('不支持此项目版本；需要 Crystal Lab schemaVersion 1');s=project.structure;
        if(project.result){
          CrystalCore.validateResult(project.result);
          CrystalCore.validate(s);
          const shape=v=>[v.cell,v.pbc,v.atoms.map(a=>[a.id,a.element,a.site,a.position])];
          if(JSON.stringify(shape(s))!==JSON.stringify(shape(project.result.final)))throw Error('项目当前结构与计算结果不一致');
        }
        if(project.history&&(!Array.isArray(project.history)||project.history.length>10000||project.history.some(h=>typeof h.action!=='string'||h.action.length>4000||typeof h.at!=='string')))throw Error('项目历史记录无效');
      }
      else{const format=ext==='cif'?'cif':['vasp','poscar'].includes(ext)||file.name.toUpperCase()==='POSCAR'?'vasp':'extxyz';s=(await api('/v1/import',{method:'POST',body:JSON.stringify({format,text})})).structure;}
      CrystalCore.validate(s);state.source=typeof project?.source==='string'?project.source.slice(0,200):`导入 · ${file.name}`;
      state.history=project?.history||[];state.selected=s.atoms[0].id;edited(s,`import ${file.name}`);
      if(project?.result)showResult(project.result);
      visual?.fit();status(project?.result?'项目已恢复（结构/结果/模型记录）。':'结构已导入：保留晶胞与周期边界，可继续编辑。','success');
    }finally{importBusy=false;busyControls();}
  }
  /* ================= A 档扩展：参考态比较 / 0 步驻点提示 / 组分扫描 / DFT 导出 ================= */
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  function syncRef(){
    const d=$('refdesc');const hasRef=!!state.reference;
    $('refclear').hidden=!hasRef;
    if(!hasRef){d.textContent='';return;}
    const ref=state.reference;
    if(!state.result){d.textContent='参考已存：'+ref.label+'（等待下一次弛豫结果以比较）';return;}
    const r=state.result;
    const dE=r.energyFinal-ref.energyFinal;
    const dEa=dE/r.final.atoms.length;
    const sameN=r.final.atoms.length===ref.atoms;
    const dV=100*(CrystalCore.volume(r.final.cell)/ref.volumeFinal-1);
    const note=sameN?'':'（原子数不同：ΔE 仅按原子归一，不作替换能差）';
    const volPart=(ref.cellRelax&&!!r.settings&&r.settings.relaxCell)?(' · ΔV '+fmt(dV,2)+'%'):'';
    d.textContent='参考：'+ref.label+'。ΔE = '+fmt(dE,4)+' eV（'+fmt(dEa,5)+' eV/atom）'+volPart+note+' · MACE 近似，非形成能。';
  }
  function setReference(){
    if(!state.result)throw Error('请先完成一次弛豫，再把结果存为参考');
    const r=state.result;
    state.reference={label:CrystalCore.formulaSub(r.final)+' · '+fmt(r.energyFinal,5)+' eV · '+r.steps+' 步',
      energyFinal:r.energyFinal,atoms:r.final.atoms.length,volumeFinal:CrystalCore.volume(r.final.cell),
      cellRelax:!!(r.settings&&r.settings.relaxCell),at:new Date().toISOString()};
    syncRef();stepSync();status('已把本次结果存为参考：同超胞/同设置下后续弛豫可与它比较（非形成能）。','success');
  }
  function atomOptionText(a,i){return (i+1)+' · '+a.element+' · '+(a.site==='all'?'位点':a.site+' 位');}
  function stepSync(){
    const has=!!state.structure,res=!!state.result,busy=!!state.job||state.batchActive||importBusy;
    const table={
      1:{c:has?'done':'now',t:has?'✓ 完成':'待生成'},
      2:{c:!has?'off':busy?'run':'done',t:!has?'—':busy?'进行中':'可编辑'},
      3:{c:busy?'run':res?'done':'off',t:busy?'运行中…':res?'✓ 完成':'就绪'},
      4:{c:state.reference?'done':'off',t:state.reference?'已存参考':'导出'},
    };
    lab.querySelectorAll('.cl-pane h3').forEach(function(h3){
      const chip=h3.querySelector('.cl-chip');if(!chip)return;
      const st=table[Number(h3.dataset.step)]||{c:'off',t:''};
      chip.className='cl-chip '+(st.c||'');chip.textContent=st.t;
    });
  }
  function guideSync(){
    const list=$('guide-list'),title=$('guide-title');if(!list||!title)return;
    const s=state.structure,r=state.result,busy=!!state.job||state.batchActive;
    title.textContent=s?('弛豫工作流 · '+CrystalCore.formulaSub(s)):'弛豫工作流';
    const items=[
      {n:'1',t:'建立结构',d:s?(s.atoms.length+' 原子 · 胞体积 '+fmt(CrystalCore.volume(s.cell),1)+' Å³'):'先在左侧 01 生成或载入晶体',st:s?'done':'on'},
      {n:'2',t:'位点编辑 / 掺杂',d:'点击原子替换 / 移除，或进入批量模式多原子逐个弛豫',st:!s?'off':busy?'run':''},
      {n:'3',t:'弛豫',d:r?('上次 '+r.steps+' 步 · E 终 '+fmt(r.energyFinal,3)+' eV'):'点击下方按钮计算当前结构',st:busy?'run':r?'done':s?'on':''},
      {n:'4',t:'参考与 DFT 导出',d:state.reference?'已存参考：后续同超胞结果给出 ΔE':'存为参考后比较 ΔE；04 栏导出 VASP 输入',st:state.reference?'done':s?'':''},
    ];
    list.replaceChildren(...items.map(it=>{
      const li=document.createElement('li');li.className=it.st||'';
      li.innerHTML='<span class="n">'+it.n+'</span><div><h5>'+it.t+'</h5><p>'+it.d+'</p></div>';
      return li;
    }));
  }
    function fillBatch(){
    const s=state.structure;
    const multi=$('batch-atoms');
    if(multi){const keep=new Set();for(const o of multi.selectedOptions)keep.add(o.value);
      const frag=document.createDocumentFragment();
      if(s)s.atoms.forEach((a,i)=>{const o=document.createElement('option');o.value=a.id;o.textContent=atomOptionText(a,i);frag.append(o);});
      multi.replaceChildren(frag);for(const o of multi.options)o.selected=keep.has(o.value);}
    const single=$('batch-target');
    if(single){const prev=single.value;
      const frag2=document.createDocumentFragment();
      if(s)s.atoms.forEach((a,i)=>{const o=document.createElement('option');o.value=a.id;o.textContent=atomOptionText(a,i);frag2.append(o);});
      single.replaceChildren(frag2);
      if(![...single.options].some(o=>o.value===prev))single.value=(s&&s.atoms.length)?s.atoms[0].id:'';}
  }
  function toggleBatchAtom(id){
    const sel=$('batch-atoms');const o=sel&&[...sel.options].find(o=>o.value===id);
    if(!o)return;o.selected=!o.selected;batchUi();
  }
  function batchCount(){
    if(val('batch-mode')==='one')return val('batch-elements').split(/[,，\s]+/).filter(Boolean).length;
    return $('batch-atoms').selectedOptions.length;
  }
  function batchUi(){
    const mode=val('batch-mode');const many=mode!=='one';
    $('batch-many').hidden=!many;$('batch-one').hidden=many;
    const n=batchCount();
    const active=state.batchActive,locked=!!state.job||importBusy;
    $('batch-enter').textContent=$('batch').hidden?'批量替换弛豫（多原子逐个弛豫）…':'收起批量替换';
    $('batch-enter').disabled=locked||active||!state.structure;
    $('batch-cancel').hidden=!active;$('batch-cancel').disabled=!active;
    const modeOk=many?(n>0&&!!val('dopant')):(n>0&&!!val('batch-target'));
    $('batch-run').textContent=active?'批量弛豫中…':'开始批量弛豫（'+n+' 轮）';
    $('batch-run').disabled=locked||active||!state.structure||state.health?.status!=='ready'||!modeOk;
    for(const id of ['batch-all','batch-none'])$(id).disabled=locked||active||!many;
    for(const id of ['export-poscar','export-incar','export-kpoints'])$(id).disabled=locked||active||!state.structure;
  }
  async function batchRun(){
    if(state.job||state.batchActive||importBusy)return;
    const s=state.structure;if(!s)throw Error('请先生成或导入结构');
    if(state.health?.status!=='ready')throw Error('引擎未就绪，无法开始批量弛豫');
    const base=CrystalCore.clone(s);
    const mode=val('batch-mode');
    const experiments=[];
    if(mode==='one'){
      const id=val('batch-target');
      if(!id||!base.atoms.some(a=>a.id===id))throw Error('请选择目标原子（下拉或点击模型原子）');
      const els=[...new Set(val('batch-elements').split(/[,，\s]+/).map(x=>x.trim()).filter(Boolean))];
      if(!els.length)throw Error('请输入替换元素列表（逗号分隔）');
      for(const el of els)experiments.push({id:id,el:el});
    }else{
      const dopant=val('dopant');
      if(!CrystalCore.symbols.includes(dopant))throw Error('请选择有效的替换元素');
      for(const o of $('batch-atoms').selectedOptions)experiments.push({id:o.value,el:dopant});
      if(!experiments.length)throw Error('请先勾选原子，或在画布上按住 Cmd/Ctrl 点击模型原子');
    }
    const fmax=num('fmax'),maxSteps=num('steps');
    if(!Number.isFinite(fmax)||fmax<.001||fmax>.5||!Number.isInteger(maxSteps)||maxSteps<1||maxSteps>500)throw Error('力阈值范围为 0.001–0.5 eV/Å，最多步数为 1–500');
    const settings={fmax:fmax,maxSteps:maxSteps,relaxCell:val('relax-cell')==='cell',pressureGPa:0};
    const supported=state.health.supportedElements||[];
    const bad=[...new Set(experiments.map(x=>x.el))].filter(el=>!supported.includes(el));
    if(bad.length)throw Error('当前模型不支持替换元素：'+bad.join('、'));
    state.batchActive=true;state.batchCancel=false;
    const box=$('batch-list'),body=$('batch-body'),cap=$('batch-cap');
    box.hidden=false;body.replaceChildren();$('batch-csv').hidden=true;
    const rows=[];
    for(let k=0;k<experiments.length;k++){
      const item=experiments[k],id=item.id,el=item.el;
      const atom=base.atoms.find(a=>a.id===id);
      const label=atom?((k+1)+' · '+atom.element+' · '+(atom.site==='all'?'位点':atom.site+' 位')):id;
      const tr=document.createElement('tr');
      tr.innerHTML='<td class=el>'+label+'</td><td>→ '+el+'</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td class=st>排队</td>';
      body.append(tr);
      const row={id:id,el:el,label:label,tr:tr,data:null};rows.push(row);
      const mark=(cls,st)=>{tr.className=cls;tr.querySelector('.st').textContent=st;};
      if(state.batchCancel)break;
      if(!atom||atom.element===el){mark('err',!atom?'原子不存在':'已是 '+el);continue;}
      try{
        mark('run','提交…');
        cap.textContent='第 '+(k+1)+'/'+experiments.length+' · '+label+' → '+el+' …';
        const s2=CrystalCore.substitute(CrystalCore.clone(base),[id],el);
        let j=null;
        for(let attempt=0;attempt<30;attempt++){
          try{
            const resp=await api('/v1/relax',{method:'POST',body:JSON.stringify({structure:s2,settings:settings})});
            if(typeof resp.id!=='string')throw Error('任务编号无效');
            j=resp;break;
          }catch(err){
            if(!/already running|busy|忙/i.test(err.message||''))throw err;
            mark('run','引擎忙，等待空闲重试…');
            await sleep(2000);
          }
        }
        if(!j)throw Error('引擎持续忙碌：有其他任务在跑，请稍后再试');
        let done=false;
        while(!done){
          await sleep(1200);
          if(state.batchCancel){try{await api('/v1/jobs/'+encodeURIComponent(j.id),{method:'DELETE',body:'{}'});}catch(e){}mark('err','已停止');done=true;break;}
          const jr=await api('/v1/jobs/'+encodeURIComponent(j.id));
          if(jr.status==='completed'){CrystalCore.validateResult(jr.result);row.data={res:jr.result,s2:s2};mark('ok','已收敛');showResult(jr.result);done=true;break;}
          if(jr.status==='cancelled'||jr.status==='error'){mark('err',jr.message||jr.status);done=true;break;}
          mark('run','弛豫中 · 第 '+(jr.step||0)+' 步');status('批量 '+label+' → '+el+'：第 '+(jr.step||0)+' 步 · 力 '+fmt(jr.maxForce)+' eV/Å');
        }
      }catch(e){mark('err',e.message||'失败');}
      if(state.batchCancel)break;
    }
    state.batchCancel=false;
    renderBatch(rows);
    state.batchActive=false;
    const okN=rows.filter(r=>r.data).length;
    busyControls();
    status(okN?('批量完成：'+okN+'/'+rows.length+' 成功；主视图已切到最后一个结果，可导出 CSV。'):(rows.length?'批量未产生成功结果（检查引擎与元素支持）。':'批量已取消。'),okN===rows.length&&rows.length?'success':'error');
  }
  function renderBatch(rows){
    const done=rows.filter(r=>r.data);
    const cap=$('batch-cap');
    let baseE=null,baseNote='';
    if(done.length){
      const n0=done[0].data.s2.atoms.length;
      if(state.reference&&state.reference.atoms===n0){baseE=state.reference.energyFinal;baseNote='ΔE 相对已存参考（'+state.reference.label+'）';}
      else{if(state.reference)baseNote='参考原子数与当前结构不一致，ΔE 相对首行。';else baseNote='ΔE 相对首行。';}
      if(baseE===null)baseE=done[0].data.res.energyFinal;
      cap.textContent=baseNote+'  ·  MACE 近似，非形成能 ·  成功 '+done.length+'/'+rows.length;
      cap.className='cl-cap';
    }else{
      cap.textContent=rows.length?'批量未产生成功结果（检查引擎元素支持）。':'批量已取消，无数据。';
      cap.className='cl-cap err';
    }
    for(const r of rows){
      const tr=r.tr;
      if(!r.data){for(let k=2;k<=6;k++)tr.cells[k].textContent='—';tr.className='err';continue;}
      const res=r.data.res,n=res.final.atoms.length;
      tr.cells[2].textContent=fmt(res.energyFinal,5);
      tr.cells[3].textContent=(baseE!==null&&Number.isFinite(baseE))?fmt((res.energyFinal-baseE)/n,5):'—';
      tr.cells[4].textContent=fmt(CrystalCore.volume(res.final.cell),2);
      tr.cells[5].textContent=String(res.steps);
      tr.cells[6].textContent=fmt(res.maxForce,3);
      tr.className='ok';
    }
    $('batch-csv').hidden=false;
  }
  function batchExportCsv(){
    const rows=[...document.querySelectorAll('#cl-batch-body tr')].map(tr=>({
      atom:tr.cells[0]?tr.cells[0].textContent.trim():'',
      to:tr.cells[1]?tr.cells[1].textContent.trim():'',
      e:tr.cells[2]?tr.cells[2].textContent.trim():'',
      de:tr.cells[3]?tr.cells[3].textContent.trim():'',
      vol:tr.cells[4]?tr.cells[4].textContent.trim():'',
      steps:tr.cells[5]?tr.cells[5].textContent.trim():'',
      f:tr.cells[6]?tr.cells[6].textContent.trim():'',
      st:tr.cells[7]?tr.cells[7].textContent.trim():''}));
    if(!rows.length)throw Error('没有可导出的批量结果');
    const head='atom,replaced_with,E_final_eV,deltaE_per_atom_eV,volume_A3,steps,maxForce_eV_per_A,status';
    const body=rows.map(r=>[r.atom,r.to,r.e,r.de,r.vol,r.steps,r.f,r.st].join(',')).join('\n');
    download('crystal-batch.csv',head+'\n'+body,'text/csv');
  }
    $('refset').addEventListener('click',safely(setReference));
  $('refclear').addEventListener('click',()=>{state.reference=null;syncRef();stepSync();status('已清除参考。');});
  $('batch-enter').addEventListener('click',()=>{const box=$('batch');const opening=box.hidden;box.hidden=!opening;batchUi();status(opening?'批量模式已开启：A) 多原子 → 一种替换元素（勾选或按住 Cmd/Ctrl 点模型原子）；B) 一个原子 → 多种替换元素。':'已退出批量模式。',opening?'success':'');});
  $('batch-mode').addEventListener('change',batchUi);
  $('batch-atoms').addEventListener('change',batchUi);
  $('batch-target').addEventListener('change',batchUi);
  $('batch-elements').addEventListener('input',batchUi);
  $('batch-all').addEventListener('click',()=>{for(const o of $('batch-atoms').options)o.selected=true;batchUi();});
  $('batch-none').addEventListener('click',()=>{for(const o of $('batch-atoms').options)o.selected=false;batchUi();});
  $('batch-run').addEventListener('click',safely(batchRun));
  $('batch-cancel').addEventListener('click',()=>{state.batchCancel=true;$('batch-cancel').disabled=true;status('正在停止：当前计算步结束后停止。','error');});
  $('batch-csv').addEventListener('click',safely(batchExportCsv));
    $('export-poscar').addEventListener('click',safely(()=>{
    const s=state.structure;if(!s)throw Error('请先生成或导入结构');
    download('POSCAR',CrystalCore.toPOSCAR(s),'chemical/x-vasp-poscar');
    status('已请求保存 POSCAR（'+CrystalCore.formulaPlain(s)+' · '+s.atoms.length+' 原子）；POTCAR 需按物种顺序自行拼接。','success');
  }));
  $('export-incar').addEventListener('click',safely(()=>{
    const s=state.structure;if(!s)throw Error('请先生成或导入结构');
    const cell=val('relax-cell')==='cell',fmax=num('fmax'),maxSteps=num('steps');
    const text='# Crystal Lab export — VASP 输入骨架（起始值，需按体系核对；未经校验）\n'
      +'SYSTEM    = '+CrystalCore.formulaPlain(s)+'\n'
      +'ENCUT     = 520\nPREC      = Accurate\nEDIFF     = 1E-6\n'
      +'EDIFFG    = -'+fmax.toFixed(3)+'\nIBRION    = 2\nISIF      = '+(cell?3:2)+'\nNSW       = '+maxSteps+'\n'
      +'ISMEAR    = 0\nSIGMA     = 0.05\nLREAL     = Auto\nLORBIT    = 11\n'
      +'LWAVE     = .FALSE.\nLCHARG    = .TRUE.\n'
      +'# 金属需核对 K 点密度；绝缘体/半导体可改 ISMEAR = -5\n';
    download('INCAR',text,'text/plain');
    status('已请求保存 INCAR（EDIFFG='+fmax.toFixed(3)+'，ISIF='+(cell?3:2)+'，NSW='+maxSteps+'）。','success');
  }));
    $('export-kpoints').addEventListener('click',safely(()=>{
    if(!state.structure)throw Error('请先生成或导入结构');
    download('KPOINTS','# k-mesh（起始值）：超胞越大可越稀；金属/小胞需加密\n0\nGamma\n4 4 4\n0 0 0\n','text/plain');
    status('已请求保存 KPOINTS。','success');
  }));

  $('template').addEventListener('change',templateNote);
  $('load-template').addEventListener('click',safely(()=>{
    if(state.job||importBusy)throw Error('请等待当前任务结束后再载入模板');
    const t=CrystalTemplates.find(t=>t.id===val('template'));if(!t)return;
    $('kind').value=t.kind;kindFields();$('el-a').value=t.elementA;if(t.elementB)$('el-b').value=t.elementB;if(t.elementC)$('el-c').value=t.elementC;$('a').value=t.a;$('ratio').value=t.cOverA??Math.sqrt(8/3);currentU=t.u!==undefined?t.u:(CrystalCore.prototypes[t.kind].u??.375);
    for(const id of ['nx','ny','nz'])$(id).value='1';loadedTemplate=t;kindFields();build();
    status(`${t.name} 已载入：近似起始值，可扩胞/掺杂/弛豫。`,'success');
  }));
  $('kind').addEventListener('change',()=>{loadedTemplate=null;currentU=CrystalCore.prototypes[val('kind')].u??.375;kindFields();});
  for(const id of ['el-a','el-b','el-c','a','ratio'])$(id).addEventListener('input',()=>{loadedTemplate=null;});
  $('build').addEventListener('click',safely(build));
  $('regenerate').addEventListener('click',safely(()=>{build();status('已恢复初始猜测结构；掺杂/空位/弛豫结果已清除。','success');}));
  $('substitute').addEventListener('click',safely(()=>{if(!state.selected)throw Error('请先点击选中一个原子');edited(CrystalCore.substitute(state.structure,[state.selected],val('dopant')),`replace ${state.selected} with ${val('dopant')}`);status('已替换选中原子；重新弛豫查看结构响应。','success');}));
  $('vacancy').addEventListener('click',safely(()=>{if(!state.selected)throw Error('请先点击选中一个原子');edited(CrystalCore.remove(state.structure,state.selected),`vacancy ${state.selected}`);status('已创建空位。','success');}));
  $('random').addEventListener('click',safely(()=>{const ids=CrystalCore.randomIds(state.structure,val('site'),num('count'),num('seed'),val('dopant'));edited(CrystalCore.substitute(state.structure,ids,val('dopant')),`replace ${ids.join(',')} with ${val('dopant')}; seed=${num('seed')}`);state.selected=ids[0];inspect();status(`已替换 ${ids.length} 个位点，随机种子 ${num('seed')}。`,'success');}));
  for(const id of ['dopant','site'])$(id).addEventListener('change',refresh);
  $('atom').addEventListener('change',()=>{state.selected=val('atom')||null;inspect();});
  $('run').addEventListener('click',safely(run));
  $('quick-run').addEventListener('click',safely(run));
  $('cancel').addEventListener('click',safely(async()=>{if(!state.job||state.job==='submitting')return;await api(`/v1/jobs/${encodeURIComponent(state.job)}`,{method:'DELETE',body:'{}'});status('已请求停止，等待当前计算步结束…');}));
  $('detach').addEventListener('click',()=>{state.job=null;clearTimeout(pollTimer);busyControls();status('已恢复本地编辑（远端任务未取消）。');});
  $('connect').addEventListener('click',safely(connect));
  $('deploy').addEventListener('click',()=>{
    const panel=$('deploy-panel'),opening=panel.hidden;
    panel.hidden=!opening;$('deploy').setAttribute('aria-expanded',String(opening));
    if(opening)syncDeploy();
  });
  $('deploy-copy').addEventListener('click',safely(async()=>{
    const text=$('deploy-cmd').textContent.trim();let ok=false;
    try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);ok=true;}}catch{}
    if(!ok){const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();try{ok=document.execCommand('copy');}catch{}area.remove();}
    status(ok?'已复制启动命令；在项目根目录的终端里粘贴执行。':'复制失败，请手动选中命令复制。',ok?'success':'error');
  }));
  $('import').addEventListener('click',()=>$('file').click());$('file').addEventListener('change',safely(importFile));
  $('json').addEventListener('click',safely(()=>download('crystal-lab.json',JSON.stringify({schemaVersion:1,exportedAt:new Date().toISOString(),source:state.source,structure:state.structure,history:state.history,result:state.result},null,2),'application/json')));
  $('xyz').addEventListener('click',safely(()=>download('crystal.extxyz',CrystalCore.toXYZ(state.structure),'chemical/x-xyz')));
  $('fit').addEventListener('click',()=>visual?.fit());
  function display(){visual?.setOptions({t:num('t'),amplification:num('amp'),color:val('color'),ghosts:$('ghosts').checked,arrows:$('arrows').checked});$('t-label').textContent=`${Math.round(num('t')*100)}%`;legend();}
  for(const id of ['t','amp','color','ghosts','arrows'])$(id).addEventListener('input',display);
  $('adopt').addEventListener('click',safely(()=>{edited(CrystalCore.clone(state.structure),'adopt relaxed structure');status('已将弛豫结果设为新起点（后续比较以此为准）。','success');}));
  function open(){
    if(closeTimer){clearTimeout(closeTimer);closeTimer=null;}
    lab.classList.remove('cl-closing');lab.classList.add('open');lab.setAttribute('aria-hidden','false');
    if(!visual){visual=createCrystalRenderer($('viewport'),(id,mod)=>{
      if(id===undefined||id===null)return;
      const batchOpen=!$('batch').hidden;
      if(batchOpen&&val('batch-mode')==='one'){state.selected=id;$('batch-target').value=id;$('batch-target').dispatchEvent(new Event('change'));inspect();return;}
      if(batchOpen&&mod){state.selected=id;toggleBatchAtom(id);inspect();return;}
      state.selected=state.selected===id?null:id;inspect();
    });if(!state.structure)build();else refresh();visual.fit();}
    visual.setOptions({active:true});visual.resize();connect();scheduleHealth();
  }
  function close(){
    if(!lab.classList.contains('open')||lab.classList.contains('cl-closing'))return;
    lab.classList.add('cl-closing');lab.setAttribute('aria-hidden','true');
    visual?.setOptions({active:false});clearInterval(healthTimer);entry.focus();
    if(closeTimer)clearTimeout(closeTimer);
    closeTimer=setTimeout(()=>{lab.classList.remove('open','cl-closing');closeTimer=null;},170);
  }
  entry.addEventListener('click',safely(open));
  $('close').addEventListener('click',close);
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&lab.classList.contains('open')){event.preventDefault();close();}});
  return {isOpen:()=>lab.classList.contains('open')};
})();
