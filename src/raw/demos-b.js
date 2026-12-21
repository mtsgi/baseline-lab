var DEMOS_B = {"css-scope":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("@scope の中だけ見出しが青緑になり、スコープ外の見出しには影響しません。"))
   +'<style>@scope (.dm24-scope-a){ h4{color:#0b7285} } @scope (.dm24-scope-b){ h4{color:#d92d20} }</style>'
   +'<div class="dm24-cols"><div class="dm-panel dm24-scope-a"><h4 style="margin:0 0 6px">コンポーネントAの見出し</h4><p style="margin:0;color:var(--muted)">@scope (.dm24-scope-a) の中</p></div>'
   +'<div class="dm-panel dm24-scope-b"><h4 style="margin:0 0 6px">コンポーネントBの見出し</h4><p style="margin:0;color:var(--muted)">@scope (.dm24-scope-b) の中</p></div></div>'
   +'<div class="out">@scope (.card) to (.card-body) { h2 { color: #0b7285; } }</div>';
},
"text-wrap-balance":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("見出しの行の長さが均等にそろい、最後の行だけ短くなることがありません。"))
   +'<div class="controls"><label class="ctl">幅 <input type="range" id="tw-range" min="220" max="560" value="380"></label>'
   +'<button class="btn" id="tw-toggle" type="button">'+icon("swap")+'balance を切り替え</button></div>'
   +'<div class="dm-panel"><h3 id="tw-h" style="margin:0;text-wrap:balance">Webプラットフォームは毎月のように進化し続けています</h3></div>'
   +'<div class="out" id="tw-out">text-wrap: balance</div>';
  var h=document.getElementById("tw-h"),on=true;
  document.getElementById("tw-range").addEventListener("input",function(e){ h.style.maxWidth=e.target.value+"px"; });
  h.style.maxWidth="380px";
  document.getElementById("tw-toggle").addEventListener("click",function(){
    on=!on; h.style.textWrap=on?"balance":"wrap";
    document.getElementById("tw-out").textContent="text-wrap: "+(on?"balance":"wrap（通常）");
  });
},
"css-property":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("グラデーションの角度 --angle が型付きで補間され、滑らかに回転します。"))
   +'<style>@property --dm24-angle{syntax:"<angle>";initial-value:0deg;inherits:false}</style>'
   +'<div class="controls"><button class="btn" id="cp-btn" type="button"'+(ok?"":" disabled")+'>'+icon("refresh")+'角度をアニメーション</button></div>'
   +'<div class="dm24-conic" id="cp-box">--angle</div>'
   +'<div class="out">@property --angle { syntax: \'&lt;angle&gt;\'; } + transition: --angle 1.2s;</div>';
  var box=document.getElementById("cp-box"),deg=0;
  document.getElementById("cp-btn").addEventListener("click",function(){
    deg+=180; box.style.setProperty("--dm24-angle",deg+"deg");
  });
},
"font-size-adjust":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("font-size-adjust を付けると、フォールバックフォントでも文字の見かけの大きさがそろいます。"))
   +'<div class="controls"><label class="ctl">font-size-adjust <input type="range" id="fsa-range" min="30" max="80" value="50"></label><span id="fsa-val">0.50</span></div>'
   +'<div class="dm24-cols"><div class="dm-panel"><div style="color:var(--muted);font-size:.85rem">serif（調整なし）</div><p class="dm24-fsa" style="font-family:Georgia,serif">Baseline Lab 2024</p></div>'
   +'<div class="dm-panel"><div style="color:var(--muted);font-size:.85rem">sans-serif（調整あり）</div><p class="dm24-fsa" id="fsa-p" style="font-family:Arial,sans-serif">Baseline Lab 2024</p></div></div>'
   +'<div class="out" id="fsa-out">font-size-adjust: 0.5</div>';
  var p=document.getElementById("fsa-p");
  function upd(e){
    var v=(e.target.value/100).toFixed(2);
    p.style.fontSizeAdjust=v;
    document.getElementById("fsa-val").textContent=v;
    document.getElementById("fsa-out").textContent="font-size-adjust: "+v+"（x-height比をそろえる）";
  }
  document.getElementById("fsa-range").addEventListener("input",upd);
  p.style.fontSizeAdjust="0.5";
},
"relative-color":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("基準色から、明度や彩度を変えた派生色のパレットがCSSだけで生成されます。"))
   +'<div class="controls"><label class="ctl">基準色 <input type="color" id="rc-color" value="#3366cc"></label></div>'
   +'<div class="dm24-swatches" id="rc-row"></div>'
   +'<div class="out">hsl(from var(--brand) h s calc(l - 15%)) など</div>';
  var row=document.getElementById("rc-row");
  var variants=[["基準","var(--brand)"],["明るく","hsl(from var(--brand) h s calc(l + 20%))"],
    ["暗く","hsl(from var(--brand) h s calc(l - 15%))"],["淡く","hsl(from var(--brand) h calc(s / 2) calc(l + 25%))"],
    ["鮮やかに","hsl(from var(--brand) h calc(s + 30%) l)"]];
  function render(c){
    row.style.setProperty("--brand",c);
    row.innerHTML=variants.map(function(v){
      return '<div class="dm24-swatch" style="background:'+v[1]+'"><span>'+v[0]+"</span></div>";
    }).join("");
  }
  document.getElementById("rc-color").addEventListener("input",function(e){ render(e.target.value); });
  render("#3366cc");
},
"scrollbar-styling":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("スクロールバーが細くなり、指定した色で表示されます。"))
   +'<div class="controls"><button class="btn" id="sb-toggle" type="button">'+icon("swap")+'scrollbar-width / color を切り替え</button></div>'
   +'<div class="dm24-scroll" id="sb-box">'+Array.from({length:14},function(_,i){return "<p style=\"margin:0 0 10px\">項目 "+(i+1)+" — スクロールしてバーの見た目を確認してください。</p>";}).join("")+"</div>"
   +'<div class="out" id="sb-out">scrollbar-width: auto</div>';
  var box=document.getElementById("sb-box"),on=false;
  document.getElementById("sb-toggle").addEventListener("click",function(){
    on=!on;
    box.style.scrollbarWidth=on?"thin":"auto";
    box.style.scrollbarColor=on?"#0b7285 transparent":"auto";
    document.getElementById("sb-out").textContent=on?"scrollbar-width: thin; scrollbar-color: #0b7285 transparent":"scrollbar-width: auto";
  });
},
"interpolate-size":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("パネルが height: 0 から height: auto へ滑らかに開閉します。"))
   +'<style>:root{interpolate-size:allow-keywords}</style>'
   +'<div class="controls"><button class="btn" id="is-btn" type="button">'+icon("chevrons")+'パネルを開閉</button></div>'
   +'<div class="dm24-accordion" id="is-panel"><div style="padding:18px"><b>アコーディオンの中身</b><p style="margin:8px 0 0;color:var(--muted)">max-height のハックなしに、中身の高さ（auto）へ遷移します。内容が増えても速度は自然です。</p></div></div>'
   +'<div class="out">interpolate-size: allow-keywords; transition: height .45s; height: auto;</div>';
  var panel=document.getElementById("is-panel"),open=false;
  document.getElementById("is-btn").addEventListener("click",function(){
    open=!open; panel.style.height=open?"auto":"0px";
  });
},
"page-margin-boxes":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("印刷・PDF出力時に、余白へカスタムヘッダーと「ページ番号 / 総ページ数」が入ります。"))
   +'<div class="dm24-page"><div class="dm24-page-head">Baseline Lab レポート</div>'
   +'<div class="dm24-page-body"><b>印刷ページのプレビュー（イメージ）</b><p style="color:var(--muted)">実際の出力はブラウザの印刷機能から行います。@page のマージンボックスが余白の内容を決めます。</p></div>'
   +'<div class="dm24-page-foot"><span></span><span>2 / 5 ページ</span></div></div>'
   +'<div class="out">@page { @top-center { content: \'Baseline Lab レポート\'; } @bottom-right { content: counter(page) \' / \' counter(pages); } }</div>';
},
"ruby-css":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ルビ（ふりがな）の揃え方が ruby-align の指定どおりに変わります。"))
   +'<div class="controls"><label class="ctl">ruby-align <select id="rb-sel"><option>space-around</option><option>center</option><option>start</option><option>space-between</option></select></label></div>'
   +'<div class="dm-panel" style="font-size:1.6rem;line-height:2.2"><ruby id="rb-ruby" style="ruby-align:space-around">東京都<rt>とうきょうと</rt></ruby>の<ruby style="ruby-align:space-around">Web開発<rt>ウェブかいはつ</rt></ruby></div>'
   +'<div class="out" id="rb-out">ruby-align: space-around</div>';
  document.getElementById("rb-sel").addEventListener("change",function(e){
    document.querySelectorAll("#rb-ruby, .dm-panel ruby").forEach(function(r){ r.style.rubyAlign=e.target.value; });
    document.getElementById("rb-out").textContent="ruby-align: "+e.target.value;
  });
},
"css-zoom":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("カード全体（レイアウト含む）が zoom の倍率で拡大縮小されます。"))
   +'<div class="controls"><label class="ctl">zoom <input type="range" id="zm-range" min="50" max="200" value="100"></label><span id="zm-val">1.00</span></div>'
   +'<div class="dm-panel" id="zm-card" style="max-width:320px"><b>zoom 対象のカード</b><p style="margin:6px 0 0;color:var(--muted)">transform と違い、周囲のレイアウトも追従します。</p></div>'
   +'<div class="out" id="zm-out">zoom: 1</div>';
  var card=document.getElementById("zm-card");
  document.getElementById("zm-range").addEventListener("input",function(e){
    var v=(e.target.value/100);
    card.style.zoom=v;
    document.getElementById("zm-val").textContent=v.toFixed(2);
    document.getElementById("zm-out").textContent="zoom: "+v.toFixed(2);
  });
},
"box-decoration-break":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("複数行にまたがるハイライトの各行に、背景と角丸とパディングが複製されます。"))
   +'<div class="controls"><button class="btn" id="bd-toggle" type="button">'+icon("swap")+'clone / slice を切り替え</button></div>'
   +'<div class="dm-panel" style="max-width:420px;font-size:1.1rem;line-height:1.9"><span class="dm24-mark" id="bd-mark">このハイライトは行をまたいでも、各行できれいに閉じるように装飾されます。</span></div>'
   +'<div class="out" id="bd-out">box-decoration-break: clone</div>';
  var mark=document.getElementById("bd-mark"),clone=true;
  document.getElementById("bd-toggle").addEventListener("click",function(){
    clone=!clone;
    mark.style.boxDecorationBreak=clone?"clone":"slice";
    mark.style.webkitBoxDecorationBreak=clone?"clone":"slice";
    document.getElementById("bd-out").textContent="box-decoration-break: "+(clone?"clone":"slice");
  });
},
"css-nesting":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("入れ子ルールの後に書かれた素の宣言も有効になり、背景色が付きます。"))
   +'<style>.dm24-nest{color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:20px;&:hover{color:#0b7285}background:var(--panel2)}</style>'
   +'<div class="dm24-nest"><b>ネスティングのカード</b><p style="margin:6px 0 0;color:var(--muted)">ホバーで文字色が変わり、入れ子の後の background 宣言も効いています。</p></div>'
   +'<div class="out">.card { color: ...; &amp;:hover { ... } background: ...; }</div>';
},
"starting-style":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ポップオーバーがフェード＋拡大しながら現れ、閉じるときもアニメーションします。"))
   +'<style>.dm24-pop{border:1px solid var(--line);border-radius:14px;padding:20px;background:var(--panel);color:var(--ink);opacity:0;scale:.92;transition:opacity .3s,scale .3s,display .3s allow-discrete,overlay .3s allow-discrete}.dm24-pop:popover-open{opacity:1;scale:1}@starting-style{.dm24-pop:popover-open{opacity:0;scale:.92}}</style>'
   +'<div class="controls"><button class="btn" type="button" popovertarget="ss-pop">'+icon("play")+'ポップオーバーを開く</button></div>'
   +'<div id="ss-pop" class="dm24-pop" popover><b>@starting-style のデモ</b><p style="margin:6px 0 0;color:var(--muted)">display: none からの出現でもアニメーションします。外側をクリックすると閉じます。</p></div>'
   +'<div class="out">transition: opacity .3s, display .3s allow-discrete; @starting-style { ... }</div>';
},
"scroll-snap-events":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("カルーセルをスクロールしてスナップすると、scrollsnapchange が発火して現在位置が表示されます。"))
   +'<div class="dm24-snap" id="sn-box">'+["#2f6fed","#0b7285","#e05d00","#7c3aed"].map(function(c,i){
      return '<div class="dm24-snap-item" style="background:'+c+'" data-i="'+(i+1)+'">スライド '+(i+1)+"</div>";}).join("")+"</div>"
   +'<div class="out" id="sn-out">横にスクロールしてください（scrollsnapchange を待機中）</div>';
  var box=document.getElementById("sn-box"),out=document.getElementById("sn-out");
  box.addEventListener("scrollsnapchange",function(e){
    var t=e.snapTargetInline;
    out.textContent="scrollsnapchange: スライド "+(t?t.dataset.i:"?")+" にスナップしました";
  });
  box.addEventListener("scrollsnapchanging",function(e){
    var t=e.snapTargetInline;
    if(t) out.textContent="scrollsnapchanging: スライド "+t.dataset.i+" へ向かっています…";
  });
},
"popover-api":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ボタンでポップオーバーがトップレイヤーに開き、外側クリックやEscで閉じます。"))
   +'<div class="controls"><button class="btn" type="button" popovertarget="po-menu">'+icon("message")+'メニューを開く</button>'
   +'<button class="btn" id="po-toast-btn" type="button">'+icon("play")+'トーストを表示</button></div>'
   +'<div id="po-menu" popover class="dm24-menu"><b>ポップオーバーメニュー</b><p style="margin:6px 0 0;color:var(--muted)">ライトディスミス対応。Escでも閉じます。</p></div>'
   +'<div id="po-toast" popover="manual" class="dm24-menu">保存しました</div>'
   +'<div class="out">&lt;button popovertarget="menu"&gt; / &lt;div id="menu" popover&gt;</div>';
  document.getElementById("po-toast-btn").addEventListener("click",function(){
    var t=document.getElementById("po-toast");
    if(typeof t.showPopover==="function"){ t.showPopover(); setTimeout(function(){ try{t.hidePopover();}catch(e){} },1800); }
  });
},
"declarative-shadow-dom":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("template shadowrootmode からシャドウツリーが構築され、内部スタイルが隔離されます。"))
   +'<div class="controls"><button class="btn" id="ds-btn" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'宣言的に描画</button></div>'
   +'<div class="dm-panel" id="ds-host"><span style="color:var(--muted)">ボタンを押すと、HTMLだけでシャドウDOMが構築されます。</span></div>'
   +'<div class="out" id="ds-out">&lt;template shadowrootmode="open"&gt; ... &lt;/template&gt;</div>';
  document.getElementById("ds-btn").addEventListener("click",function(){
    var host=document.getElementById("ds-host");
    host.setHTMLUnsafe('<my-card><template shadowrootmode="open"><style>p{color:#0b7285;font-weight:800;margin:0}</style><p>シャドウDOMの中身（スタイルは隔離）</p></template></my-card>');
    var card=host.querySelector("my-card");
    document.getElementById("ds-out").textContent="shadowRoot: "+(card&&card.shadowRoot?"構築されました":"構築できませんでした");
  });
},
"exclusive-details":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("同じ name の details は同時に1つだけ開き、他は自動で閉じます。"))
   +'<div class="dm24-faq">'
   +'<details name="dm24-faq" open><summary>Baselineとは何ですか？</summary><p>主要ブラウザすべてで使える機能の目安です。</p></details>'
   +'<details name="dm24-faq"><summary>name属性の役割は？</summary><p>同じnameのグループ内で、開けるのは1つだけになります。</p></details>'
   +'<details name="dm24-faq"><summary>JavaScriptは必要ですか？</summary><p>不要です。ブラウザが排他制御を行います。</p></details></div>'
   +'<div class="out">&lt;details name="faq"&gt; を並べるだけ</div>';
},
"switch-input":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("Safariではネイティブのスイッチとして描画されます。未対応環境では通常のチェックボックスになります。"))
   +'<div class="dm-panel" style="display:grid;gap:14px">'
   +'<label class="dm24-switch-row">通知を受け取る <input type="checkbox" switch checked style="accent-color:#0b7285"></label>'
   +'<label class="dm24-switch-row">ダークモード <input type="checkbox" switch style="accent-color:#7c3aed"></label></div>'
   +'<div class="out" id="sw-out">&lt;input type="checkbox" switch&gt;</div>';
  el.querySelectorAll('input[switch]').forEach(function(input){
    input.addEventListener("change",function(){
      document.getElementById("sw-out").textContent=input.parentElement.textContent.trim()+": "+(input.checked?"オン":"オフ");
    });
  });
},
"details-content":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("details が flex レイアウトになり、::details-content に背景や角丸が付きます。"))
   +'<style>.dm24-dc{display:flex;gap:16px;align-items:start}.dm24-dc::details-content{background:var(--panel2);border-radius:12px;padding:14px 16px;flex:1}.dm24-dc summary{font-weight:800;cursor:pointer;padding-top:14px}</style>'
   +'<details class="dm24-dc" open><summary>詳細を見る</summary><p style="margin:0;color:var(--muted)">summary と本文が横並びになり、本文側（::details-content）に装飾が付いています。</p></details>'
   +'<div class="out">details { display: flex; } details::details-content { ... }</div>';
},
"show-picker":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("カスタムボタンから、ネイティブの日付／セレクトピッカーが開きます。"))
   +'<div class="controls"><button class="btn" id="sp-date-btn" type="button"'+(ok?"":" disabled")+'>'+icon("calendar")+'日付を選ぶ</button>'
   +'<input type="date" id="sp-date" aria-label="日付">'
   +'<button class="btn" id="sp-sel-btn" type="button"'+(ok?"":" disabled")+'>'+icon("chevrons")+'セレクトを開く</button>'
   +'<select id="sp-sel" aria-label="選択肢"><option>Chrome</option><option>Edge</option><option>Firefox</option><option>Safari</option></select></div>'
   +'<div class="out" id="sp-out">input.showPicker() / select.showPicker()</div>';
  function open(id){
    var t=document.getElementById(id),out=document.getElementById("sp-out");
    try{ t.showPicker(); out.textContent=id+" のピッカーを開きました"; }
    catch(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  }
  document.getElementById("sp-date-btn").addEventListener("click",function(){ open("sp-date"); });
  document.getElementById("sp-sel-btn").addEventListener("click",function(){ open("sp-sel"); });
},
"set-html-unsafe":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("setHTMLUnsafe() でシャドウDOMを含むHTMLが構築され、getHTML() で直列化できます。"))
   +'<div class="controls"><button class="btn" id="sh-btn" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'構築して直列化</button></div>'
   +'<div class="dm-panel" id="sh-host"><span style="color:var(--muted)">ボタンを押してください。</span></div>'
   +'<div class="out" id="sh-out">host.setHTMLUnsafe(...) / host.getHTML({ serializableShadowRoots: true })</div>';
  document.getElementById("sh-btn").addEventListener("click",function(){
    var host=document.getElementById("sh-host");
    host.setHTMLUnsafe('<my-card><template shadowrootmode="open"><style>p{color:#7c3aed;font-weight:800;margin:0}</style><p>シャドウDOMの中身</p></template></my-card>');
    var card=host.querySelector("my-card");
    document.getElementById("sh-out").textContent="getHTML() → "+card.getHTML({serializableShadowRoots:true});
  });
},
"custom-state":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("カスタム要素の :state(checked) に応じて、利用側CSSで見た目が変わります。"))
   +'<style>dm24-toggle{display:inline-block;padding:12px 22px;border-radius:999px;border:2px solid var(--line);font-weight:800;cursor:pointer;background:var(--panel);color:var(--ink)}dm24-toggle:state(checked){background:#0b7285;border-color:#0b7285;color:#fff}</style>'
   +'<div class="controls"><dm24-toggle id="cs-toggle" role="switch" aria-checked="false" tabindex="0">トグル</dm24-toggle></div>'
   +'<div class="out" id="cs-out">:state(checked) でスタイリング（クラスは使っていません）</div>';
  if(!customElements.get("dm24-toggle")){
    customElements.define("dm24-toggle",class extends HTMLElement{
      constructor(){ super(); this._internals=this.attachInternals(); this._checked=false; }
      set checked(v){ this._checked=v;
        if(v) this._internals.states.add("checked"); else this._internals.states.delete("checked");
        this.setAttribute("aria-checked",String(v)); }
      get checked(){ return this._checked; }
    });
  }
  var t=document.getElementById("cs-toggle");
  function flip(){
    t.checked=!t.checked;
    document.getElementById("cs-out").textContent="states: "+(t.checked?"checked を追加":"checked を削除");
  }
  t.addEventListener("click",flip);
  t.addEventListener("keydown",function(e){ if(e.key===" "||e.key==="Enter"){ e.preventDefault(); flip(); } });
},
"set-methods":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("2つのタグ集合の積・和・差が、Setの標準メソッドで計算されます。"))
   +'<div class="controls"><label class="ctl">集合A <input type="text" id="sm-a" value="CSS, JS, HTML" size="18"></label>'
   +'<label class="ctl">集合B <input type="text" id="sm-b" value="JS, Web API" size="18"></label>'
   +'<button class="btn" id="sm-btn" type="button"'+(ok?"":" disabled")+'>'+icon("calculator")+'計算する</button></div>'
   +'<div class="out" id="sm-out">intersection / union / difference を表示します</div>';
  function parse(id){ return new Set(document.getElementById(id).value.split(",").map(function(x){return x.trim();}).filter(Boolean)); }
  document.getElementById("sm-btn").addEventListener("click",function(){
    var a=parse("sm-a"),b=parse("sm-b");
    document.getElementById("sm-out").textContent=
      "intersection: ["+[...a.intersection(b)].join(", ")+"]\n"+
      "union: ["+[...a.union(b)].join(", ")+"]\n"+
      "difference (A-B): ["+[...a.difference(b)].join(", ")+"]\n"+
      "isDisjointFrom: "+a.isDisjointFrom(b);
  });
},
"promise-groupby":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("Object.groupBy() で一覧が分類され、Promise.withResolvers() のPromiseがボタンで解決されます。"))
   +'<div class="controls"><button class="btn" id="pg-btn" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'グループ化とPromise解決</button></div>'
   +'<div class="out" id="pg-out">ボタンを押してください</div>';
  document.getElementById("pg-btn").addEventListener("click",function(){
    var todos=[{title:"買い物",context:"家"},{title:"会議",context:"仕事"},{title:"掃除",context:"家"},{title:"レビュー",context:"仕事"}];
    var groups=Object.groupBy(todos,function(t){return t.context;});
    var r=Promise.withResolvers();
    r.promise.then(function(v){
      document.getElementById("pg-out").textContent=
        Object.keys(groups).map(function(k){return k+": "+groups[k].map(function(t){return t.title;}).join("、");}).join("\n")+
        "\nPromise.withResolvers() → "+v;
    });
    setTimeout(function(){ r.resolve("外部から解決されました"); },300);
  });
},
"arraybuffer-transfer":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("transfer() 後、元のバッファは detached になり byteLength が0になります。"))
   +'<div class="controls"><button class="btn" id="at-btn" type="button"'+(ok?"":" disabled")+'>'+icon("swap")+'バッファを移す</button></div>'
   +'<div class="out" id="at-out">const moved = buffer.transfer();</div>';
  document.getElementById("at-btn").addEventListener("click",function(){
    var buffer=new ArrayBuffer(1024);
    new Uint8Array(buffer)[0]=42;
    var moved=buffer.transfer();
    document.getElementById("at-out").textContent=
      "元のバッファ: byteLength="+buffer.byteLength+", detached="+buffer.detached+"\n"+
      "移した先: byteLength="+moved.byteLength+", 先頭バイト="+new Uint8Array(moved)[0];
  });
},
"resizable-arraybuffer":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("buffer.resize() でサイズが変わり、Uint8Arrayビューも追従します。"))
   +'<div class="controls"><label class="ctl">サイズ <input type="range" id="ra-range" min="4" max="64" step="4" value="8"'+(ok?"":" disabled")+'></label><span id="ra-val">8 bytes</span></div>'
   +'<div class="out" id="ra-out">new ArrayBuffer(8, { maxByteLength: 64 })</div>';
  if(!ok) return;
  var buffer=new ArrayBuffer(8,{maxByteLength:64});
  var view=new Uint8Array(buffer);
  document.getElementById("ra-range").addEventListener("input",function(e){
    buffer.resize(Number(e.target.value));
    document.getElementById("ra-val").textContent=e.target.value+" bytes";
    document.getElementById("ra-out").textContent="buffer.byteLength="+buffer.byteLength+" / view.length="+view.length+"（ビューが追従）";
  });
},
"wake-lock":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("Wake Lock を取得すると、画面が自動で暗くなりません。"))
   +'<div class="controls"><button class="btn" id="wl-btn" type="button"'+(ok?"":" disabled")+'>'+icon("smartphone")+'Wake Lock を取得</button></div>'
   +'<div class="out" id="wl-out">navigator.wakeLock.request(\'screen\')</div>';
  var lock=null,btn=document.getElementById("wl-btn"),out=document.getElementById("wl-out");
  btn.addEventListener("click",function(){
    if(lock){
      lock.release().then(function(){ lock=null; btn.innerHTML=icon("smartphone")+"Wake Lock を取得"; refreshIcons(); out.textContent="解放しました"; });
      return;
    }
    navigator.wakeLock.request("screen").then(function(l){
      lock=l; btn.innerHTML=icon("x")+"Wake Lock を解放"; refreshIcons();
      out.textContent="取得しました（画面はスリープしません）。タブを隠すと自動で解放されます。";
      l.addEventListener("release",function(){ if(lock===l){ lock=null; out.textContent="Wake Lock が解放されました"; } });
    }).catch(function(e){ out.textContent="取得できませんでした: "+e.name+": "+e.message+"（環境や権限による場合があります）"; });
  });
},
"webcodecs":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ImageDecoder で画像がデコードされ、canvasに描画されます。"))
   +'<div class="controls"><button class="btn" id="wc-btn" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'PNGを生成してデコード</button></div>'
   +'<canvas id="wc-canvas" width="320" height="140" style="max-width:100%;border:1px solid var(--line);border-radius:12px;background:var(--panel)"></canvas>'
   +'<div class="out" id="wc-out">ImageDecoder で PNG をデコードして描画します</div>';
  document.getElementById("wc-btn").addEventListener("click",function(){
    var out=document.getElementById("wc-out");
    var src=document.createElement("canvas"); src.width=320; src.height=140;
    var sctx=src.getContext("2d");
    var g=sctx.createLinearGradient(0,0,320,140);
    g.addColorStop(0,"#2f6fed"); g.addColorStop(1,"#0b7285");
    sctx.fillStyle=g; sctx.fillRect(0,0,320,140);
    sctx.fillStyle="#fff"; sctx.font="900 28px sans-serif"; sctx.fillText("WebCodecs",24,80);
    src.toBlob(function(blob){
      blob.arrayBuffer().then(function(buf){
        var decoder=new ImageDecoder({data:buf,type:"image/png"});
        return decoder.decode();
      }).then(function(result){
        var canvas=document.getElementById("wc-canvas");
        canvas.getContext("2d").drawImage(result.image,0,0);
        out.textContent="デコード成功: "+result.image.displayWidth+"×"+result.image.displayHeight+" の VideoFrame を描画しました";
        result.image.close();
      }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
    },"image/png");
  });
},
"request-video-frame-callback":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("動画フレームごとにコールバックが呼ばれ、メディア時刻が表示されます。"))
   +'<div class="controls"><button class="btn" id="rv-btn" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'再生してフレームを数える</button></div>'
   +'<video id="rv-video" width="320" height="180" muted playsinline style="max-width:100%;border-radius:12px;background:#10161f"></video>'
   +'<div class="out" id="rv-out">canvas の映像を video に流し、requestVideoFrameCallback で数えます</div>';
  document.getElementById("rv-btn").addEventListener("click",function(){
    var video=document.getElementById("rv-video"),out=document.getElementById("rv-out");
    var canvas=document.createElement("canvas"); canvas.width=320; canvas.height=180;
    var ctx=canvas.getContext("2d"),start=performance.now();
    function draw(){
      var t=(performance.now()-start)/1000;
      ctx.fillStyle="#10161f"; ctx.fillRect(0,0,320,180);
      ctx.fillStyle="#0b7285";
      ctx.beginPath(); ctx.arc(160+Math.sin(t*2)*90,90,34,0,Math.PI*2); ctx.fill();
      if(t<4) requestAnimationFrame(draw);
    }
    draw();
    video.srcObject=canvas.captureStream(30);
    video.play();
    var frames=0;
    function onFrame(now,metadata){
      frames++;
      out.textContent="フレーム数: "+frames+" / mediaTime: "+metadata.mediaTime.toFixed(2)+"s";
      if(metadata.mediaTime<3.8) video.requestVideoFrameCallback(onFrame);
      else { video.pause(); out.textContent+="（終了）"; }
    }
    video.requestVideoFrameCallback(onFrame);
  });
},
"fetchpriority":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("fetchpriority 属性で、画像の読み込み優先度をブラウザに伝えられます。"))
   +'<div class="controls"><label class="ctl">優先度 <select id="fp-sel"><option>high</option><option>auto</option><option>low</option></select></label></div>'
   +'<div class="dm24-cols"><div class="dm-panel"><div style="color:var(--muted);font-size:.85rem;margin-bottom:8px">ヒーロー画像</div><img id="fp-img" alt="グラデーションのサンプル画像" fetchpriority="high" style="width:100%;border-radius:10px" src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'320\' height=\'140\'%3E%3Cdefs%3E%3ClinearGradient id=\'g\' x1=\'0\' y1=\'0\' x2=\'1\' y2=\'1\'%3E%3Cstop offset=\'0\' stop-color=\'%232f6fed\'/%3E%3Cstop offset=\'1\' stop-color=\'%230b7285\'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=\'320\' height=\'140\' fill=\'url(%23g)\'/%3E%3C/svg%3E"></div>'
   +'<div class="dm-panel"><b>使い方</b><p style="margin:6px 0 0;color:var(--muted)">LCPになる画像には high、それ以外には low を付けると、ブラウザのスケジューリングを助けられます。</p></div></div>'
   +'<div class="out" id="fp-out">&lt;img fetchpriority="high"&gt;</div>';
  document.getElementById("fp-sel").addEventListener("change",function(e){
    var img=document.getElementById("fp-img");
    img.fetchPriority=e.target.value;
    document.getElementById("fp-out").textContent='img.fetchPriority = "'+img.fetchPriority+'"';
  });
},
"text-fragments":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("テキストフラグメント付きURLで開くと、対象テキストが ::target-text でハイライトされます。"))
   +'<style>::target-text{background:#fde68a;color:#7c2d12}</style>'
   +'<div class="dm-panel"><p style="margin:0">このページのURLに <code>#:~:text=重要な一文</code> を付けて開くと、<mark style="background:#fde68a;color:#7c2d12">重要な一文</mark> の部分がハイライトされて表示されます（このデモ内ではハッシュルーティングと競合するため、実際の遷移は行いません）。</p></div>'
   +'<div class="out">https://example.com/article#:~:text=重要な一文\n::target-text { background: #fde68a; }</div>';
},
"abort-signal-any":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("タイムアウト（3秒）とキャンセルボタンのどちらでも、処理が中断されます。"))
   +'<div class="controls"><button class="btn" id="aa-start" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'処理を開始（3秒でタイムアウト）</button>'
   +'<button class="btn" id="aa-cancel" type="button" disabled>'+icon("x")+'キャンセル</button></div>'
   +'<div class="out" id="aa-out">AbortSignal.any([timeout, cancel])</div>';
  var controller=null;
  document.getElementById("aa-start").addEventListener("click",function(){
    var out=document.getElementById("aa-out"),cancelBtn=document.getElementById("aa-cancel");
    controller=new AbortController();
    cancelBtn.disabled=false;
    out.textContent="処理中…（3秒待つか、キャンセルを押してください）";
    var signal=AbortSignal.any([AbortSignal.timeout(3000),controller.signal]);
    new Promise(function(resolve,reject){
      var timer=setTimeout(resolve,10000);
      signal.addEventListener("abort",function(){ clearTimeout(timer); reject(signal.reason); },{once:true});
    }).then(function(){ out.textContent="完了しました"; })
    .catch(function(e){ out.textContent="中断されました: "+e.name+"（"+(controller.signal.aborted?"キャンセルボタン":"タイムアウト")+"）"; })
    .finally(function(){ cancelBtn.disabled=true; });
  });
  document.getElementById("aa-cancel").addEventListener("click",function(){ if(controller) controller.abort(); });
},
"content-visibility":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("画面外のカードのレンダリングが省略され、長いリストでも初期表示が軽くなります。"))
   +'<div class="controls"><button class="btn" id="cv-toggle" type="button">'+icon("swap")+'content-visibility: auto を切り替え</button></div>'
   +'<div class="dm24-scroll" id="cv-box" style="height:240px">'
   +Array.from({length:30},function(_,i){
      return '<div class="dm24-cv-card" style="background:linear-gradient(135deg,hsl('+(i*47%360)+' 70% 45%),hsl('+(i*47%360+40)+' 70% 35%))">カード '+(i+1)+"</div>";}).join("")
   +'</div><div class="out" id="cv-out">content-visibility: auto（画面外は描画を省略）</div>';
  var on=true;
  document.getElementById("cv-toggle").addEventListener("click",function(){
    on=!on;
    el.querySelectorAll(".dm24-cv-card").forEach(function(c){ c.style.contentVisibility=on?"auto":"visible"; });
    document.getElementById("cv-out").textContent="content-visibility: "+(on?"auto":"visible");
  });
},
"intl-segmenter":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("日本語の文が単語単位に分割されます。"))
   +'<div class="controls"><label class="ctl">テキスト <input type="text" id="isg-text" value="今日は良い天気ですね" size="24"></label>'
   +'<label class="ctl">粒度 <select id="isg-gran"><option value="word">word（単語）</option><option value="grapheme">grapheme（書記素）</option><option value="sentence">sentence（文）</option></select></label>'
   +'<button class="btn" id="isg-btn" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'分割する</button></div>'
   +'<div class="out" id="isg-out">Intl.Segmenter(\'ja\', { granularity: \'word\' })</div>';
  document.getElementById("isg-btn").addEventListener("click",function(){
    var gran=document.getElementById("isg-gran").value;
    var segmenter=new Intl.Segmenter("ja",{granularity:gran});
    var parts=[...segmenter.segment(document.getElementById("isg-text").value)];
    if(gran==="word") parts=parts.filter(function(s){return s.isWordLike;});
    document.getElementById("isg-out").textContent=parts.map(function(s){return s.segment;}).join(" / ");
  });
},
"async-clipboard":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("HTMLとプレーンテキストの両形式でクリップボードへコピーできます。"))
   +'<div class="controls"><button class="btn" id="acp-btn" type="button"'+(ok?"":" disabled")+'>'+icon("copy")+'リッチテキストをコピー</button></div>'
   +'<div class="dm-panel"><b>Baseline Lab</b> — <span style="color:#0b7285">太字と色付き</span>のテキストをコピーします。貼り付け先で書式が保たれるか確認してください。</div>'
   +'<div class="out" id="acp-out">navigator.clipboard.write([new ClipboardItem({...})])</div>';
  document.getElementById("acp-btn").addEventListener("click",function(){
    var out=document.getElementById("acp-out");
    navigator.clipboard.write([new ClipboardItem({
      "text/html":new Blob(["<b>Baseline Lab</b> — <span style=\"color:#0b7285\">太字と色付き</span>"],{type:"text/html"}),
      "text/plain":new Blob(["Baseline Lab — 太字と色付き"],{type:"text/plain"})
    })]).then(function(){ out.textContent="コピーしました（text/html と text/plain の両形式）"; })
    .catch(function(e){ out.textContent="コピーできませんでした: "+e.name+": "+e.message+"（権限やフォーカス状態による場合があります）"; });
  });
},
"check-visibility":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("要素の表示状態（opacityやvisibility含む）が checkVisibility() で判定されます。"))
   +'<div class="controls"><label class="ctl">状態 <select id="cv2-sel"><option value="visible">通常表示</option><option value="opacity">opacity: 0</option><option value="hidden">visibility: hidden</option><option value="none">display: none</option></select></label>'
   +'<button class="btn" id="cv2-btn" type="button"'+(ok?"":" disabled")+'>'+icon("search")+'判定する</button></div>'
   +'<div class="dm-panel" id="cv2-target"><b>判定対象の要素</b></div>'
   +'<div class="out" id="cv2-out">element.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })</div>';
  var target=document.getElementById("cv2-target");
  document.getElementById("cv2-sel").addEventListener("change",function(e){
    target.style.cssText="";
    if(e.target.value==="opacity") target.style.opacity="0";
    if(e.target.value==="hidden") target.style.visibility="hidden";
    if(e.target.value==="none") target.style.display="none";
  });
  document.getElementById("cv2-btn").addEventListener("click",function(){
    document.getElementById("cv2-out").textContent=
      "checkVisibility() = "+target.checkVisibility()+
      " / checkOpacity+checkVisibilityCSS 付き = "+target.checkVisibility({checkOpacity:true,checkVisibilityCSS:true});
  });
},
"content-alt-text":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("生成コンテンツの★に「お気に入り」という代替テキストが付き、スクリーンリーダーで読み上げられます。"))
   +'<style>.dm24-fav::before{content:"★" / "お気に入り";color:#e8a100;margin-right:6px}.dm24-deco::before{content:"★" / "";color:#e8a100;margin-right:6px}</style>'
   +'<div class="dm24-cols"><div class="dm-panel"><span class="dm24-fav"></span>代替テキストあり（「お気に入り」と読み上げ）</div>'
   +'<div class="dm-panel"><span class="dm24-deco"></span>装飾として空の代替テキスト</div></div>'
   +'<div class="out">.fav::before { content: \'★\' / \'お気に入り\'; }</div>';
}
,
"speculation-rules":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("speculationrules スクリプトが受理され、対象URLのプリフェッチ／プリレンダリングが予約されます。"))
   +'<div class="controls"><button class="btn" id="sr-add" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'ルールを挿入する</button>'
   +'<button class="btn ghost" id="sr-remove" type="button" disabled>ルールを削除する</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">このページ自身へのプリフェッチルール（eagerness: conservative）を実際に挿入します。削除すると予約も取り消されます。</p>'
   +'<div class="out" id="sr-out">HTMLScriptElement.supports("speculationrules") = '+ok+"</div>";
  var script=null;
  document.getElementById("sr-add").addEventListener("click",function(){
    script=document.createElement("script");
    script.type="speculationrules";
    script.textContent=JSON.stringify({prefetch:[{urls:[location.pathname+"?speculation-demo=1"],eagerness:"conservative"}]});
    document.head.appendChild(script);
    document.getElementById("sr-remove").disabled=false;
    document.getElementById("sr-out").textContent="挿入しました:\n"+script.textContent;
  });
  document.getElementById("sr-remove").addEventListener("click",function(){
    if(script) script.remove(); script=null;
    this.disabled=true;
    document.getElementById("sr-out").textContent="ルールを削除しました（予約は取り消されます）。";
  });
},
"storage-buckets":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("navigator.storageBuckets.keys() が、作成済みバケット名の一覧を返します。"))
   +'<div class="controls"><button class="btn" id="sb-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'バケット一覧を取得する</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">読み取りのみで、バケットの作成やデータの書き込みは行いません。</p>'
   +'<div class="out" id="sb-out">navigator.storageBuckets.keys()</div>';
  document.getElementById("sb-run").addEventListener("click",function(){
    var out=document.getElementById("sb-out");
    navigator.storageBuckets.keys().then(function(names){
      out.textContent="keys() = "+JSON.stringify(names)+(names.length?"":"\n（このオリジンではまだバケットが作られていません）");
    },function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
},
"long-animation-frames":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("重い処理のあと、long-animation-frame エントリ（継続時間とスクリプト内訳）が報告されます。"))
   +'<div class="controls"><button class="btn" id="loaf-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'重いフレームを発生させる</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">約70msの同期処理を実行し、PerformanceObserver で long-animation-frame を観測します。</p>'
   +'<div class="out" id="loaf-out">PerformanceObserver({ type: "long-animation-frame" })</div>';
  if(!ok) return;
  var out=document.getElementById("loaf-out");
  try{
    var observer=new PerformanceObserver(function(list){
      list.getEntries().forEach(function(entry){
        out.textContent="duration: "+Math.round(entry.duration)+"ms"
          +"\nblockingDuration: "+Math.round(entry.blockingDuration||0)+"ms"
          +"\nscripts: "+(entry.scripts?entry.scripts.length:0)+" 件";
      });
    });
    observer.observe({type:"long-animation-frame",buffered:true});
  }catch(e){ out.textContent="観測を開始できませんでした: "+e.name+": "+e.message; }
  document.getElementById("loaf-run").addEventListener("click",function(){
    out.textContent="重い処理を実行中…";
    var end=performance.now()+70;
    while(performance.now()<end){ /* 意図的な同期処理 */ }
    out.textContent="処理が終わりました。エントリが届くとここに表示されます。";
  });
},
"websocket-stream":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("WebSocketStream が接続を試み、opened が解決または拒否されます。"))
   +'<div class="controls"><label class="ctl">接続先 <input type="text" id="wss-url" value="wss://example.com/socket" size="26"></label>'
   +'<button class="btn" id="wss-run" type="button"'+(ok?"":" disabled")+'>'+icon("plug")+'接続を試みる</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">実際に WebSocketStream を構築して接続を試みます。有効なWebSocketサーバーでない場合は、opened が拒否される様子を確認できます。</p>'
   +'<div class="out" id="wss-out">new WebSocketStream(url).opened</div>';
  document.getElementById("wss-run").addEventListener("click",function(){
    var out=document.getElementById("wss-out");
    var url=document.getElementById("wss-url").value.trim();
    out.textContent="接続中: "+url;
    try{
      var wss=new WebSocketStream(url);
      wss.opened.then(function(info){
        out.textContent="接続できました。extensions: "+(info.extensions||"（なし）")+" / protocol: "+(info.protocol||"（なし）");
        wss.close();
      },function(e){ out.textContent="接続できませんでした: "+e.name+": "+e.message; });
    }catch(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  });
},
"compute-pressure":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("PressureObserver がCPU負荷状態（nominal / fair / serious / critical）を報告します。"))
   +'<div class="controls"><button class="btn" id="cp-run" type="button"'+(ok?"":" disabled")+'>'+icon("gauge")+'CPU負荷を観測する</button>'
   +'<button class="btn ghost" id="cp-stop" type="button" disabled>観測を止める</button></div>'
   +'<div class="out" id="cp-out">new PressureObserver(callback).observe("cpu")</div>';
  var observer=null;
  document.getElementById("cp-run").addEventListener("click",function(){
    var out=document.getElementById("cp-out");
    try{
      observer=new PressureObserver(function(records){
        var r=records[records.length-1];
        out.textContent="source: "+r.source+"\nstate: "+r.state+"\ntime: "+Math.round(r.time)+"ms";
      });
      Promise.resolve(observer.observe("cpu",{sampleInterval:1000})).then(function(){
        out.textContent="観測中です。負荷状態が届くとここに表示されます。";
        document.getElementById("cp-stop").disabled=false;
      },function(e){ out.textContent="観測できませんでした: "+e.name+": "+e.message+"（権限ポリシーによる場合があります）"; });
    }catch(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  });
  document.getElementById("cp-stop").addEventListener("click",function(){
    if(observer) observer.disconnect();
    this.disabled=true;
    document.getElementById("cp-out").textContent="観測を止めました。";
  });
},
"sideways-writing-modes":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("左のラベルが横倒しのまま縦方向に配置されます（vertical-rl の直立とは異なります）。"))
   +'<div class="dm-promo-row">'
   +'<div class="dm-panel" style="display:flex;gap:14px;align-items:stretch;min-height:170px"><div style="writing-mode:sideways-rl;font-weight:900">sideways-rl ラベル</div><p style="margin:0;color:var(--muted)">横書きの文字がそのまま90度回転して並びます。レイアウト上の占有サイズも自動で計算されます。</p></div>'
   +'<div class="dm-panel" style="display:flex;gap:14px;align-items:stretch;min-height:170px"><div style="writing-mode:vertical-rl;font-weight:900">vertical-rl ラベル</div><p style="margin:0;color:var(--muted)">こちらは縦書きで、文字は直立したまま上から下へ並びます。</p></div>'
   +'</div><div class="out">.label { writing-mode: sideways-rl; }</div>';
},
"advanced-attr":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("data-w 属性の数値がそのままバーの幅（px）になります。"))
   +'<div class="controls"><label class="ctl">data-w <input type="range" id="aa-w" min="60" max="420" value="220"> <span class="mono" id="aa-w-v">220</span></label></div>'
   +'<style>.dm-promo-attrbar{height:44px;border-radius:10px;background:linear-gradient(90deg,#2f6fed,#0b7285);width:attr(data-w px, 120px);max-width:100%}</style>'
   +'<div class="dm-promo-attrbar" id="aa-bar" data-w="220"></div>'
   +'<div class="out" id="aa-out"></div>';
  var bar=document.getElementById("aa-bar");
  function render(){
    var v=document.getElementById("aa-w").value;
    document.getElementById("aa-w-v").textContent=v;
    bar.setAttribute("data-w",v);
    document.getElementById("aa-out").textContent='width: attr(data-w px, 120px);  /* data-w="'+v+'" */'
      +"\n計算済み width: "+getComputedStyle(bar).width+(ok?"":"\n※ 未対応のためフォールバック（120px）が使われています。");
  }
  document.getElementById("aa-w").addEventListener("input",render); render();
},
"dynamic-range-limit":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("dynamic-range-limit の切り替えで、HDRコンテンツの明るさの上限が変わります（HDR対応ディスプレイで差が見えます）。"))
   +'<div class="controls"><span class="ctl">dynamic-range-limit:</span>'
   +["standard","constrained","no-limit"].map(function(v,i){return '<button class="btn ghost" type="button" data-drl="'+v+'" aria-pressed="'+(i===1)+'">'+v+"</button>";}).join("")+"</div>"
   +'<div class="dm-promo-swatch" id="drl-box" style="background:linear-gradient(135deg,#fff7cc,#ffb703 45%,#fb8500);color:#5c2e00;dynamic-range-limit:constrained">HDRコンテンツの表示範囲</div>'
   +'<div class="out" id="drl-out"></div>';
  var box=document.getElementById("drl-box");
  function render(v){
    box.style.setProperty("dynamic-range-limit",v);
    document.getElementById("drl-out").textContent="dynamic-range-limit: "+v+";"
      +"\n計算済み: "+(getComputedStyle(box).getPropertyValue("dynamic-range-limit")||"（未対応）");
  }
  el.querySelectorAll("[data-drl]").forEach(function(b){
    b.addEventListener("click",function(){
      el.querySelectorAll("[data-drl]").forEach(function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true"); render(b.dataset.drl);
    });
  });
  render("constrained");
},
"built-in-ai":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("Translator / LanguageDetector / Summarizer の availability() が、利用可否（available / downloadable など）を返します。"))
   +'<div class="controls"><button class="btn" id="ai-run" type="button"'+(ok?"":" disabled")+'>'+icon("sparkle")+'利用可否を確認する</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">availability() の確認のみで、モデルのダウンロードや推論は実行しません。</p>'
   +'<div class="out" id="ai-out">Translator.availability({ sourceLanguage: "ja", targetLanguage: "en" })</div>';
  document.getElementById("ai-run").addEventListener("click",function(){
    var out=document.getElementById("ai-out");
    var checks=[];
    function add(name,fn){
      if(typeof fn!=="function"){ checks.push(name+": グローバルがありません"); return Promise.resolve(); }
      return Promise.resolve().then(fn).then(function(v){ checks.push(name+": "+v); },
        function(e){ checks.push(name+": エラー "+e.name+": "+e.message); });
    }
    Promise.all([
      add("Translator (ja→en)", typeof Translator!=="undefined"&&Translator.availability?function(){return Translator.availability({sourceLanguage:"ja",targetLanguage:"en"});}:null),
      add("LanguageDetector", typeof LanguageDetector!=="undefined"&&LanguageDetector.availability?function(){return LanguageDetector.availability();}:null),
      add("Summarizer", typeof Summarizer!=="undefined"&&Summarizer.availability?function(){return Summarizer.availability();}:null)
    ]).then(function(){ out.textContent=checks.join("\n"); });
  });
},
"interestfor":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ボタンにホバー／フォーカスすると、interest イベントとともにヒントが開きます。"))
   +'<div class="controls"><button class="btn" type="button" id="if-btn" interestfor="promo-interest-tip">ホバー／フォーカスしてみてください</button></div>'
   +'<div id="promo-interest-tip" popover="hint" class="dm24-menu">interestfor で開くヒントです</div>'
   +'<div class="out" id="if-out">&lt;button interestfor="tip"&gt;…&lt;/button&gt;</div>';
  var tip=document.getElementById("promo-interest-tip"), out=document.getElementById("if-out");
  ["interest","loseinterest"].forEach(function(name){
    tip.addEventListener(name,function(){ out.textContent=name+" イベントが発生しました。"; });
  });
},
"text-justify":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("inter-character では文字間に均等に余白が配られ、日本語の行末が揃います。"))
   +'<div class="controls"><span class="ctl">text-justify:</span>'
   +["inter-word","inter-character","auto"].map(function(v,i){return '<button class="btn ghost" type="button" data-tj="'+v+'" aria-pressed="'+(i===1)+'">'+v+"</button>";}).join("")+"</div>"
   +'<div class="dm-panel" id="tj-box" style="text-align:justify;text-justify:inter-character;max-width:520px">両端揃えの文章では、行の右端が揃うように余白が配分されます。日本語のように単語の区切りに空白がない文章では、文字の間に余白を配る方法が自然です。この段落で切り替えを試してください。</div>'
   +'<div class="out" id="tj-out"></div>';
  var box=document.getElementById("tj-box");
  function render(v){
    box.style.setProperty("text-justify",v);
    document.getElementById("tj-out").textContent="text-align: justify;\ntext-justify: "+v+";"
      +"\n計算済み: "+(getComputedStyle(box).getPropertyValue("text-justify")||"（未対応）");
  }
  el.querySelectorAll("[data-tj]").forEach(function(b){
    b.addEventListener("click",function(){
      el.querySelectorAll("[data-tj]").forEach(function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true"); render(b.dataset.tj);
    });
  });
  render("inter-character");
},
"media-lazy-loading":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("video / audio 要素の loading プロパティが \"lazy\" を返します。"))
   +'<div class="controls"><button class="btn" id="ml-run" type="button">'+icon("play")+'要素を作って確認する</button></div>'
   +'<div id="ml-stage"></div>'
   +'<div class="out" id="ml-out">&lt;video controls loading="lazy" src="movie.mp4"&gt;</div>';
  document.getElementById("ml-run").addEventListener("click",function(){
    var stage=document.getElementById("ml-stage");
    stage.innerHTML='<video controls loading="lazy" aria-label="遅延読み込みデモ用の動画要素" style="max-width:100%"></video>';
    var v=stage.querySelector("video");
    var a=document.createElement("audio"); a.setAttribute("loading","lazy");
    document.getElementById("ml-out").textContent=
      "video.loading = "+JSON.stringify(v.loading)+"\naudio.loading = "+JSON.stringify(a.loading)
      +(ok?"":"\n※ 未対応のため、属性は保持されても遅延読み込みは効きません。");
  });
},
"shadow-slot-assignment":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("宣言的シャドウDOMのスロットへ、slot.assign() で選んだ要素だけが表示されます。"))
   +'<div class="controls"><button class="btn" id="ss-a" type="button"'+(ok?"":" disabled")+'>項目Aを表示</button>'
   +'<button class="btn ghost" id="ss-b" type="button"'+(ok?"":" disabled")+'>項目Bを表示</button></div>'
   +'<div class="dm-panel" id="ss-host"></div>'
   +'<div class="out" id="ss-out">slot.assign(element)</div>';
  var host=document.getElementById("ss-host");
  host.innerHTML='<template shadowrootmode="open" shadowrootslotassignment="manual"><div style="border:1px dashed #8aa0b8;border-radius:10px;padding:14px"><slot></slot></div></template>'
    +'<p id="ss-item-a" style="margin:0;font-weight:800">項目A（手動で割り当て）</p>'
    +'<p id="ss-item-b" style="margin:0;font-weight:800">項目B（手動で割り当て）</p>';
  if(!ok || !host.shadowRoot) return;
  var slot=host.shadowRoot.querySelector("slot");
  function assign(id){
    var item=document.getElementById(id);
    try{
      slot.assign(item);
      document.getElementById("ss-out").textContent="slot.assign(document.getElementById(\""+id+"\")) を実行しました。";
    }catch(e){ document.getElementById("ss-out").textContent="エラー: "+e.name+": "+e.message; }
  }
  document.getElementById("ss-a").addEventListener("click",function(){assign("ss-item-a");});
  document.getElementById("ss-b").addEventListener("click",function(){assign("ss-item-b");});
  assign("ss-item-a");
},
"text-stream":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("Blob.textStream() が、テキストをチャンクごとに読み出します。"))
   +'<div class="controls"><button class="btn" id="ts-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'ストリームで読む</button></div>'
   +'<div class="out" id="ts-out">for await (const chunk of blob.textStream()) { … }</div>';
  document.getElementById("ts-run").addEventListener("click",function(){
    var out=document.getElementById("ts-out");
    var blob=new Blob(["Baseline Lab の textStream デモです。","テキストがチャンクごとに届きます。"],{type:"text/plain"});
    var reader=blob.textStream().getReader(), chunks=[];
    (function read(){
      reader.read().then(function(r){
        if(r.done){ out.textContent=chunks.length+" チャンクを読みました:\n"+chunks.join(""); return; }
        chunks.push(r.value); read();
      },function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
    })();
  });
},
"css-symbols":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("リストマーカーが ◆ ● ▲ の順に循環します。"))
   +'<div class="controls"><span class="ctl">symbols():</span>'
   +'<button class="btn ghost" type="button" data-sym="cyclic" aria-pressed="true">cyclic ◆●▲</button>'
   +'<button class="btn ghost" type="button" data-sym="fixed" aria-pressed="false">fixed ①②③</button></div>'
   +'<div class="dm-panel"><ul id="sym-list" class="dm-promo-list" style="list-style:symbols(cyclic \'◆\' \'●\' \'▲\')"><li>最初の項目</li><li>次の項目</li><li>さらに次の項目</li><li>循環して戻る項目</li></ul></div>'
   +'<div class="out" id="sym-out"></div>';
  var list=document.getElementById("sym-list");
  function render(kind){
    var value=kind==="fixed"?"symbols(fixed '①' '②' '③')":"symbols(cyclic '◆' '●' '▲')";
    list.style.setProperty("list-style",value);
    document.getElementById("sym-out").textContent="list-style: "+value+";"
      +"\n計算済み list-style-type: "+getComputedStyle(list).listStyleType;
  }
  el.querySelectorAll("[data-sym]").forEach(function(b){
    b.addEventListener("click",function(){
      el.querySelectorAll("[data-sym]").forEach(function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true"); render(b.dataset.sym);
    });
  });
  render("cyclic");
},
"margin-trim":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("margin-trim: block で、カード上下の子要素マージンが切り取られます。"))
   +'<div class="controls"><label class="ctl"><input type="checkbox" id="mt-toggle" checked style="width:20px;height:20px"> margin-trim: block</label></div>'
   +'<div class="dm-panel" id="mt-box" style="margin-trim:block"><p style="margin:28px 0;font-weight:800">上下に28pxのマージンを持つ段落です。</p><p style="margin:28px 0;color:var(--muted)">切り替えると、カードの上下の余白が変わります。</p></div>'
   +'<div class="out" id="mt-out"></div>';
  var box=document.getElementById("mt-box");
  function render(){
    var on=document.getElementById("mt-toggle").checked;
    box.style.setProperty("margin-trim",on?"block":"none");
    document.getElementById("mt-out").textContent="margin-trim: "+(on?"block":"none")+";"
      +"\nカードの高さ: "+Math.round(box.getBoundingClientRect().height)+"px"
      +(ok?"":"\n※ 未対応のため、切り替えても高さは変わりません。");
  }
  document.getElementById("mt-toggle").addEventListener("change",render); render();
},
"accent-color":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("バッジの背景が AccentColor、文字が AccentColorText になり、要素の accent-color に追従します。"))
   +'<div class="controls"><label class="ctl">accent-color <input type="color" id="ac-color" value="#7c3aed"></label>'
   +'<label class="ctl"><input type="checkbox" id="ac-check" checked style="width:22px;height:22px"> チェックボックス</label></div>'
   +'<div class="dm-panel" id="ac-wrap" style="accent-color:#7c3aed"><span id="ac-badge" style="display:inline-block;padding:10px 18px;border-radius:999px;font-weight:900;background:AccentColor;color:AccentColorText">AccentColor バッジ</span></div>'
   +'<div class="out" id="ac-out"></div>';
  var wrap=document.getElementById("ac-wrap"), badge=document.getElementById("ac-badge"), check=document.getElementById("ac-check");
  function render(){
    var c=document.getElementById("ac-color").value;
    wrap.style.accentColor=c; check.style.accentColor=c;
    document.getElementById("ac-out").textContent="accent-color: "+c+";\nbackground: AccentColor;  /* 計算済み: "+getComputedStyle(badge).backgroundColor+" */"
      +"\ncolor: AccentColorText;   /* 計算済み: "+getComputedStyle(badge).color+" */";
  }
  document.getElementById("ac-color").addEventListener("input",render); render();
},
"position-visibility":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("アンカーをスクロールで隠すと、ツールチップも自動で消えます。"))
   +'<div class="controls"><button class="btn" id="pv-scroll" type="button">'+icon("mouse")+'アンカーを隠す／戻す</button></div>'
   +'<style>.dm-promo-pv{position:relative;height:190px;overflow-y:auto;border:1px solid var(--line);border-radius:14px;background:var(--panel);padding:16px}'
   +'.dm-promo-pv-anchor{anchor-name:--promo-pv;margin-top:110px}'
   +'.dm-promo-pv-tip{position:absolute;position-anchor:--promo-pv;position-area:top;margin-bottom:8px;background:#10161f;color:#fff;border-radius:10px;padding:9px 14px;font-weight:800;position-visibility:anchor-visible}</style>'
   +'<div class="dm-promo-pv" id="pv-box"><p style="margin:0;color:var(--muted)">スクロール領域です。下のアンカーが見えている間だけツールチップが表示されます。</p>'
   +'<button class="btn dm-promo-pv-anchor" type="button">アンカー</button><div class="dm-promo-pv-tip">anchor-visible なツールチップ</div>'
   +'<div style="height:220px"></div></div>'
   +'<div class="out">position-visibility: anchor-visible;</div>';
  var box=document.getElementById("pv-box"), hidden=false;
  document.getElementById("pv-scroll").addEventListener("click",function(){
    hidden=!hidden;
    box.scrollTo({top:hidden?box.scrollHeight:0,behavior:"smooth"});
  });
},
"html-insertion-methods":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("appendHTML() がHTMLを挿入し、危険な要素・属性はサニタイズで除去されます。"))
   +'<div class="controls"><label class="ctl">挿入するHTML <input type="text" id="hi-input" size="34" value="&lt;strong&gt;太字の項目&lt;/strong&gt; &lt;a href=&quot;#&quot; onclick=&quot;return false&quot;&gt;危険なリンク&lt;/a&gt;"></label>'
   +'<button class="btn" id="hi-append" type="button"'+(ok?"":" disabled")+'>appendHTML()</button>'
   +'<button class="btn ghost" id="hi-before" type="button"'+(ok?"":" disabled")+'>beforeHTML()</button></div>'
   +'<div class="dm-panel"><ul id="hi-list" class="dm-promo-list"><li id="hi-first">既存の項目</li></ul></div>'
   +'<div class="out" id="hi-out">list.appendHTML(html)  /* 既定でサニタイズ */</div>';
  var list=document.getElementById("hi-list");
  function show(){
    document.getElementById("hi-out").textContent="挿入後の innerHTML:\n"+list.innerHTML;
  }
  document.getElementById("hi-append").addEventListener("click",function(){
    list.appendHTML("<li>"+document.getElementById("hi-input").value+"</li>"); show();
  });
  document.getElementById("hi-before").addEventListener("click",function(){
    document.getElementById("hi-first").beforeHTML("<li>"+document.getElementById("hi-input").value+"</li>"); show();
  });
},
"webtransport":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("WebTransport が接続を試み、ready が解決または拒否されます。"))
   +'<div class="controls"><label class="ctl">接続先 <input type="text" id="wt-url" value="https://example.com:4433/transport" size="30"></label>'
   +'<button class="btn" id="wt-run" type="button"'+(ok?"":" disabled")+'>'+icon("plug")+'接続を試みる</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">実際に WebTransport を構築して接続を試みます。WebTransport対応サーバーでない場合は、ready が拒否される様子を確認できます。</p>'
   +'<div class="out" id="wt-out">new WebTransport(url).ready</div>';
  document.getElementById("wt-run").addEventListener("click",function(){
    var out=document.getElementById("wt-out");
    var url=document.getElementById("wt-url").value.trim();
    out.textContent="接続中: "+url;
    try{
      var transport=new WebTransport(url);
      transport.ready.then(function(){
        out.textContent="接続できました。";
        transport.close();
      },function(e){ out.textContent="接続できませんでした: "+e.name+": "+e.message; });
    }catch(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  });
},
"streaming-fetch-upload":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ReadableStream をボディにした Request が構築でき、チャンクを順に読み出せます。"))
   +'<div class="controls"><button class="btn" id="sf-run" type="button"'+(ok?"":" disabled")+'>'+icon("upload")+'ストリームで送信データを組み立てる</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">実際に送信はせず、Request のボディストリームを読み戻して、生成しながら送れる形になっていることを確認します。</p>'
   +'<div class="out" id="sf-out">fetch(url, { method: "POST", body: stream, duplex: "half" })</div>';
  document.getElementById("sf-run").addEventListener("click",function(){
    var out=document.getElementById("sf-out");
    var parts=["chunk-1 ","chunk-2 ","chunk-3"];
    var stream=new ReadableStream({
      start:function(controller){
        var enc=new TextEncoder();
        parts.forEach(function(part){ controller.enqueue(enc.encode(part)); });
        controller.close();
      }
    });
    try{
      var request=new Request("https://example.com/upload",{method:"POST",body:stream,duplex:"half"});
      var reader=request.body.getReader(), received=[];
      (function read(){
        reader.read().then(function(r){
          if(r.done){
            out.textContent="Request を構築できました。ボディから読み戻した内容:\n"+received.join("")
              +"\n（fetch() に渡せば、この順序で生成しながら送信されます）";
            return;
          }
          received.push(new TextDecoder().decode(r.value)); read();
        },function(e){ out.textContent="読み取りエラー: "+e.name+": "+e.message; });
      })();
    }catch(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  });
},
"scoped-custom-element-registry":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("独立したレジストリに定義した要素が、シャドウツリー内だけで使えます。"))
   +'<div class="controls"><button class="btn" id="scr-run" type="button"'+(ok?"":" disabled")+'>'+icon("layers")+'スコープ付きレジストリで定義する</button></div>'
   +'<div class="dm-panel" id="scr-host">まだ定義していません</div>'
   +'<div class="out" id="scr-out">new CustomElementRegistry()</div>';
  document.getElementById("scr-run").addEventListener("click",function(){
    var out=document.getElementById("scr-out"), host=document.getElementById("scr-host");
    try{
      var registry=new CustomElementRegistry();
      registry.define("promo-badge",class extends HTMLElement{
        connectedCallback(){ this.textContent="スコープ付きレジストリの promo-badge"; this.style.fontWeight="900"; }
      });
      host.textContent="";
      var root=host.attachShadow({mode:"open",customElementRegistry:registry});
      root.innerHTML="<promo-badge></promo-badge>";
      out.textContent="registry.get(\"promo-badge\") = "+(registry.get("promo-badge")?"定義済み":"未定義")
        +"\ncustomElements.get(\"promo-badge\") = "+(customElements.get("promo-badge")?"定義済み":"未定義（グローバルは汚れていません）");
    }catch(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  });
},
"text-decoration-inset":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("スライダーで下線の左右の入り込み量が変わります。"))
   +'<div class="controls"><label class="ctl">text-decoration-inset <input type="range" id="tdi-range" min="-12" max="28" value="6"> <span class="mono" id="tdi-v">6px</span></label></div>'
   +'<div class="dm-panel"><span id="tdi-text" style="font-size:1.5rem;font-weight:900;text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:6px">下線の長さを調整するテキスト</span></div>'
   +'<div class="out" id="tdi-out"></div>';
  var text=document.getElementById("tdi-text");
  function render(){
    var v=document.getElementById("tdi-range").value;
    document.getElementById("tdi-v").textContent=v+"px";
    text.style.setProperty("text-decoration-inset",v+"px");
    document.getElementById("tdi-out").textContent="text-decoration-inset: "+v+"px;"
      +"\n計算済み: "+(getComputedStyle(text).getPropertyValue("text-decoration-inset")||"（未対応）");
  }
  document.getElementById("tdi-range").addEventListener("input",render); render();
},
"multi-color-mix":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("3色を一度に混ぜた色が表示されます（2色ずつの入れ子は不要です）。"))
   +'<div class="controls"><label class="ctl">色1 <input type="color" id="mc-1" value="#e03131"></label>'
   +'<label class="ctl">色2 <input type="color" id="mc-2" value="#1971c2"></label>'
   +'<label class="ctl">色3 <input type="color" id="mc-3" value="#2f9e44"></label></div>'
   +'<div class="dm-promo-row"><div class="dm-promo-swatch" id="mc-box" style="flex:1 1 220px">3色ミックス</div>'
   +'<div class="dm-promo-swatch" id="mc-two" style="flex:1 1 220px">2色ミックス（比較）</div></div>'
   +'<div class="out" id="mc-out"></div>';
  function render(){
    var c1=document.getElementById("mc-1").value,c2=document.getElementById("mc-2").value,c3=document.getElementById("mc-3").value;
    var box=document.getElementById("mc-box"), two=document.getElementById("mc-two");
    box.style.background="color-mix(in oklch, "+c1+" 50%, "+c2+" 30%, "+c3+" 20%)";
    two.style.background="color-mix(in oklch, "+c1+" 50%, "+c2+" 50%)";
    document.getElementById("mc-out").textContent="background: color-mix(in oklch, "+c1+" 50%, "+c2+" 30%, "+c3+" 20%);"
      +"\n計算済み: "+getComputedStyle(box).backgroundColor+(ok?"":"\n※ 未対応のため背景色が付きません。");
  }
  el.addEventListener("input",render); render();
},
"object-view-box":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("スライダーで画像の表示範囲（object-view-box）が切り抜かれます。"))
   +'<div class="controls"><label class="ctl">inset <input type="range" id="ovb-range" min="0" max="35" value="12"> <span class="mono" id="ovb-v">12%</span></label></div>'
   +'<div class="dm-panel" style="text-align:center"><img id="ovb-img" alt="色分けされたデモ画像" style="max-width:100%;height:220px;object-fit:cover;border-radius:12px"></div>'
   +'<div class="out" id="ovb-out"></div>';
  var img=document.getElementById("ovb-img");
  try{
    var svg='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360">'
      +'<rect width="640" height="360" fill="#1971c2"/><rect x="80" y="60" width="480" height="240" fill="#fab005"/>'
      +'<circle cx="320" cy="180" r="80" fill="#e03131"/><text x="320" y="192" font-size="36" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">view-box</text></svg>';
    img.src=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml"}));
  }catch(e){}
  function render(){
    var v=document.getElementById("ovb-range").value;
    document.getElementById("ovb-v").textContent=v+"%";
    img.style.setProperty("object-view-box","inset("+v+"%)");
    document.getElementById("ovb-out").textContent="object-view-box: inset("+v+"%);"
      +"\n計算済み: "+(getComputedStyle(img).getPropertyValue("object-view-box")||"（未対応）");
  }
  document.getElementById("ovb-range").addEventListener("input",render); render();
}
};