var DEMOS_A = {"temporal":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("2027-03-13T09:00[America/New_York] に {days:1} を加えると 2027-03-14T09:00（壁時計維持）、{hours:24} では 2027-03-14T10:00 になります。"))
   +'<div class="controls"><label class="ctl">開始日時 <input type="text" id="t-start" value="2027-03-13T09:00" size="17"></label>'
   +'<label class="ctl">タイムゾーン <select id="t-zone"><option>America/New_York</option><option>Asia/Tokyo</option><option>Europe/London</option><option>Australia/Sydney</option></select></label>'
   +'<button class="btn" id="t-run" type="button"'+(ok?"":" disabled")+'>'+icon("calculator")+'計算する</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">2027年3月14日は米国で夏時間が始まる日です。「1日後」と「24時間後」の違いを確認してください。</p>'
   +'<div class="out" id="t-out">'+(ok?"「計算する」を押してください。":"未対応のため実行できません。上の想定結果を参照してください。")+"</div>";
  if(!ok) return;
  function run(){
    var out=document.getElementById("t-out");
    try{
      var v=document.getElementById("t-start").value.trim();
      var z=document.getElementById("t-zone").value;
      var start=Temporal.ZonedDateTime.from(v+"["+z+"]");
      var byDay=start.add({days:1});
      var byHour=start.add({hours:24});
      var plain=Temporal.PlainDate.from(v.slice(0,10));
      out.textContent="開始:            "+start.toString()+"\n"
        +"add({ days: 1 }):  "+byDay.toString()+"  ← 壁時計の時刻を維持\n"
        +"add({ hours: 24 }): "+byHour.toString()+"  ← 正確に24時間後\n"
        +"PlainDate:         "+plain.toString()+"（タイムゾーンなしの日付）\n"
        +"今日（Asia/Tokyo）: "+Temporal.Now.plainDateISO("Asia/Tokyo").toString();
    }catch(e){ out.textContent="エラー: "+e.message; }
  }
  document.getElementById("t-run").addEventListener("click",run);
  run();
},
"css-function":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ベース色を白へ寄せた淡い色のスウォッチが3段階で表示されます。"))
   +'<div class="controls"><label class="ctl">ベース色 <input type="color" id="fn-color" value="#3366cc"></label>'
   +'<label class="ctl">白へ寄せる量 <input type="range" id="fn-amount" min="0" max="90" value="40"> <span class="mono" id="fn-amount-v">40%</span></label></div>'
   +'<div class="tint-row" id="fn-row"></div>'
   +'<div class="out" id="fn-out"></div>';
  var row=document.getElementById("fn-row");
  function render(){
    var c=document.getElementById("fn-color").value;
    var a=+document.getElementById("fn-amount").value;
    document.getElementById("fn-amount-v").textContent=a+"%";
    var steps=[Math.max(0,a-25),a,Math.min(95,a+25)];
    row.innerHTML=steps.map(function(s){
      return '<div class="tint-swatch" style="background:--demo-tint('+c+", "+s+'%)">--tint(color, '+s+"%)</div>";
    }).join("");
    document.getElementById("fn-out").textContent="@function --demo-tint(--c, --a: 40%) {\n  result: color-mix(in oklch, var(--c) var(--a), white);\n}\nbackground: --demo-tint("+c+", "+a+"%);"
      +(ok?"":"\n\n※ 未対応ブラウザでは背景色が付きません（代替色でごまかしていません）。");
  }
  el.addEventListener("input",render); render();
},
"css-if":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("バリアント切り替えで背景色が、密度切り替えで余白（padding）が変わります。"))
   +'<div class="controls"><span class="ctl">--variant:</span>'
   +'<button class="btn ghost" type="button" data-variant="info" aria-pressed="true">info</button>'
   +'<button class="btn ghost" type="button" data-variant="success" aria-pressed="false">success</button>'
   +'<button class="btn ghost" type="button" data-variant="danger" aria-pressed="false">danger</button>'
   +'<label class="ctl"><input type="checkbox" id="if-compact" style="width:20px;height:20px"> --density: compact</label></div>'
   +'<div class="if-box" id="if-box" style="--variant:info;--density:normal">if(style(--variant: …)) で色と余白が決まっています</div>'
   +'<div class="out" id="if-out"></div>';
  var box=document.getElementById("if-box");
  function render(){
    var cs=getComputedStyle(box);
    document.getElementById("if-out").textContent="--variant: "+box.style.getPropertyValue("--variant")
      +"\n--density: "+box.style.getPropertyValue("--density")
      +"\n計算済み padding-top: "+cs.paddingTop+" / background-color: "+cs.backgroundColor
      +(ok?"":"\n※ 未対応のためフォールバック値（26px / 青）が表示されています。");
  }
  el.querySelectorAll("[data-variant]").forEach(function(b){
    b.addEventListener("click",function(){
      el.querySelectorAll("[data-variant]").forEach(function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true");
      box.style.setProperty("--variant",b.dataset.variant); render();
    });
  });
  document.getElementById("if-compact").addEventListener("change",function(e){
    box.style.setProperty("--density",e.target.checked?"compact":"normal"); render();
  });
  render();
},
"css-random":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("星がランダムな角度・位置にばらけて表示され、再生成のたびに配置が変わります。"))
   +'<div class="controls"><button class="btn" id="rnd-again" type="button">'+icon("refresh")+'再生成する</button>'
   +'<span style="color:var(--muted);font-size:.92rem">要素を作り直すたびに random() が再評価されます</span></div>'
   +'<div class="star-field" id="rnd-field"></div>'
   +'<div class="out">.star {\n  rotate: random(-32deg, 32deg);\n  translate: random(-7px, 7px) random(-7px, 7px);\n}</div>';
  function render(){
    document.getElementById("rnd-field").innerHTML=
      Array.from({length:18},function(){return '<div class="star" aria-hidden="true">★</div>';}).join("");
  }
  document.getElementById("rnd-again").addEventListener("click",render);
  render();
},
"corner-shape":function(el,ok){
  var shapes=["squircle","bevel","scoop","notch","round","square"];
  el.innerHTML=(ok?"":unsupportedNote("角の形が squircle（滑らか）／bevel（面取り）／scoop（えぐり）／notch（切り欠き）に変わります。"))
   +'<div class="controls">'+shapes.map(function(s,i){
      return '<button class="btn ghost" type="button" data-shape="'+s+'" aria-pressed="'+(i===0)+'">'+s+"</button>";}).join("")
   +'<label class="ctl">border-radius <input type="range" id="cs-radius" min="0" max="80" value="36"> <span class="mono" id="cs-radius-v">36px</span></label></div>'
   +'<div class="corner-box" id="cs-box">corner-shape: squircle</div>'
   +'<div class="out" id="cs-out"></div>';
  var box=document.getElementById("cs-box"), shape="squircle";
  function render(){
    var r=document.getElementById("cs-radius").value;
    document.getElementById("cs-radius-v").textContent=r+"px";
    box.style.borderRadius=r+"px";
    box.style.cornerShape=shape;
    box.textContent="corner: "+r+"px "+shape;
    document.getElementById("cs-out").textContent=".box { corner: "+r+"px "+shape+"; }"
      +(ok?"":"\n※ 未対応のため border-radius の円弧のみが表示されています。");
  }
  el.querySelectorAll("[data-shape]").forEach(function(b){
    b.addEventListener("click",function(){
      el.querySelectorAll("[data-shape]").forEach(function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true"); shape=b.dataset.shape; render();
    });
  });
  document.getElementById("cs-radius").addEventListener("input",render);
  render();
},
"random-item":function(el,ok){
  var words=["買い物リスト","会議メモ","アイデア","TODO","旅行計画","レシピ","読書メモ","目標"];
  el.innerHTML=(ok?"":unsupportedNote("付箋ごとにパステルカラーがランダムに割り当てられ、貼り直すたびに配色が変わります。"))
   +'<div class="controls"><button class="btn" id="ri-again" type="button">'+icon("refresh")+'貼り直す</button>'
   +'<span style="color:var(--muted);font-size:.92rem">background: random-item(--pick element-scoped, …)</span></div>'
   +'<div class="note-wall" id="ri-wall"></div>'
   +'<div class="out">.sticky-note {\n  background: random-item(--pick element-scoped,\n    #fef3c7, #dbeafe, #dcfce7, #fce7f3, #e0e7ff, #ffedd5);\n}</div>';
  function render(){
    document.getElementById("ri-wall").innerHTML=words.map(function(w){
      return '<div class="sticky-note">'+esc(w)+"</div>";}).join("");
  }
  document.getElementById("ri-again").addEventListener("click",render);
  render();
},
"view-transitions":function(el,ok){
  var pages=[
    {title:"記事一覧ページ",body:"カードをクリックすると詳細ページへ遷移します。",bg:"linear-gradient(135deg,#2f6fed,#0b7285)"},
    {title:"記事詳細ページ",body:"同じ view-transition-name の要素がモーフィングします。",bg:"linear-gradient(135deg,#e05d00,#d92d20)"}
  ];
  el.innerHTML=(ok?"":unsupportedNote("ページ切り替え時にカードが滑らかにモーフィングします。"))
   +'<p style="margin:0 0 14px;color:var(--muted);font-size:.93rem">このデモは同一ドキュメント内のプレビューです。実際のクロスドキュメント版は、遷移元・遷移先の両ページに <code>@view-transition { navigation: auto; }</code> を書くだけで、通常のリンク遷移に同じ効果が付きます。</p>'
   +'<div class="controls"><button class="btn" id="vt-toggle" type="button">'+icon("swap")+'ページを切り替える</button></div>'
   +'<div class="vt-stage"><div class="vt-card" id="vt-card"></div></div>'
   +'<div class="out" id="vt-out"></div>';
  var idx=0, card=document.getElementById("vt-card");
  function paint(){
    card.style.background=pages[idx].bg;
    card.innerHTML=esc(pages[idx].title)+"<small>"+esc(pages[idx].body)+"</small>";
    document.getElementById("vt-out").textContent="表示中: "+pages[idx].title
      +(ok?"\nstartViewTransition で遷移をアニメーションしています。":"\n※ 未対応のため即時切り替えです。");
  }
  document.getElementById("vt-toggle").addEventListener("click",function(){
    var next=function(){ idx=1-idx; paint(); };
    if(ok && document.startViewTransition) document.startViewTransition(next); else next();
  });
  paint();
},
"media-pseudo":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("再生中は :playing チップと回転ディスクが、ミュート時は :muted チップが点灯します（JSのクラス付け替えなし）。"))
   +'<div class="media-wrap"><div class="media-disc" aria-hidden="true">♪</div>'
   +'<audio id="mp-audio" controls loop preload="auto" aria-label="デモ用トーン音声"></audio>'
   +'<div class="controls" style="margin:0"><button class="btn" id="mp-play" type="button">'+icon("play")+'再生 / 一時停止</button>'
   +'<button class="btn ghost" id="mp-mute" type="button">'+icon("volume")+'ミュート切替</button></div>'
   +'<div class="state-chips"><span class="state-chip chip-playing">:playing</span><span class="state-chip chip-paused">:paused</span>'
   +'<span class="state-chip chip-muted">:muted</span><span class="state-chip chip-seeking">:seeking</span></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.92rem">チップの点灯は <code>.media-wrap:has(audio:playing)</code> などCSSだけで制御しています。音声はこのページ内で生成したトーンです。</p></div>';
  var audio=document.getElementById("mp-audio");
  try{
    var sr=8000, dur=2, n=sr*dur, buf=new ArrayBuffer(44+n*2), v=new DataView(buf);
    function wstr(off,s){ for(var i=0;i<s.length;i++) v.setUint8(off+i,s.charCodeAt(i)); }
    wstr(0,"RIFF"); v.setUint32(4,36+n*2,true); wstr(8,"WAVEfmt "); v.setUint32(16,16,true);
    v.setUint16(20,1,true); v.setUint16(22,1,true); v.setUint32(24,sr,true); v.setUint32(28,sr*2,true);
    v.setUint16(32,2,true); v.setUint16(34,16,true); wstr(36,"data"); v.setUint32(40,n*2,true);
    for(var i=0;i<n;i++){ var t=i/sr; v.setInt16(44+i*2, Math.round(Math.sin(2*Math.PI*440*t)*9000), true); }
    audio.src=URL.createObjectURL(new Blob([buf],{type:"audio/wav"}));
  }catch(e){}
  document.getElementById("mp-play").addEventListener("click",function(){
    if(audio.paused) audio.play(); else audio.pause();
  });
  document.getElementById("mp-mute").addEventListener("click",function(){ audio.muted=!audio.muted; });
},
"typed-om":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("スライダーで幅を変えると、attributeStyleMap.set('width', CSS.px(n)) で適用され、computedStyleMap() が {value, unit} を返します。"))
   +'<div class="controls"><label class="ctl">幅 <input type="range" id="to-width" min="120" max="560" value="300"'+(ok?"":" disabled")+'> <span class="mono" id="to-width-v">300px</span></label></div>'
   +'<div class="typed-box" id="to-box" style="width:300px">Typed OM</div>'
   +'<div class="out" id="to-out"></div>';
  var box=document.getElementById("to-box");
  function render(){
    var w=+document.getElementById("to-width").value;
    document.getElementById("to-width-v").textContent=w+"px";
    if(!ok){
      document.getElementById("to-out").textContent="未対応のため実行できません。想定: computedStyleMap().get('width') → { value: "+w+", unit: 'px' }";
      return;
    }
    box.attributeStyleMap.set("width", CSS.px(w));
    var got=box.computedStyleMap().get("width");
    document.getElementById("to-out").textContent=
      "box.attributeStyleMap.set('width', CSS.px("+w+"));\n"
      +"box.computedStyleMap().get('width')\n"
      +"→ { value: "+got.value+", unit: '"+got.unit+"' }  // 文字列パース不要\n"
      +"2倍: "+got.multiply(2).toString();
  }
  document.getElementById("to-width").addEventListener("input",render);
  render();
},
"html-in-canvas":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("canvasの中にHTMLカードが描画され、文字の選択・コピーやページ内検索が効きます。"))
   +'<div class="controls"><label class="ctl">描画位置 X <input type="range" id="hc-x" min="0" max="260" value="40"></label>'
   +'<button class="btn" id="hc-draw" type="button"'+(ok?"":" disabled")+'>'+icon("paint")+'drawElementImage() で描画</button></div>'
   +'<canvas class="html-canvas" id="hc-canvas" width="640" height="300" content="drawable">'
   +'<div id="hc-card" drawable style="background:linear-gradient(135deg,#2f6fed,#0b7285);color:#fff;border-radius:16px;padding:22px;font-family:sans-serif">'
   +'<h2 style="margin:0 0 8px">選択できる見出し</h2><p style="margin:0">canvasの中でも本物のHTMLです。検索・翻訳・読み上げが効きます。</p></div>'
   +"</canvas>"
   +'<div class="out" id="hc-out">'+(ok?"「描画」ボタンを押してください。":"未対応のため描画できません。上のcanvasは空のままです（静的プレビューでごまかしていません）。")+"</div>";
  if(!ok) return;
  function draw(){
    var canvas=document.getElementById("hc-canvas");
    var ctx=canvas.getContext("2d");
    var card=document.getElementById("hc-card");
    var x=+document.getElementById("hc-x").value;
    try{
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.drawElementImage(card,x,50,360,180);
      document.getElementById("hc-out").textContent="ctx.drawElementImage(card, "+x+", 50, 360, 180);  // 実行成功";
    }catch(e){
      document.getElementById("hc-out").textContent="実行時エラー: "+e.name+": "+e.message;
    }
  }
  document.getElementById("hc-draw").addEventListener("click",draw);
  document.getElementById("hc-x").addEventListener("input",draw);
},
"web-install":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("navigator.install(manifestUrl) でブラウザ管理のインストールプロンプトが表示されます。"))
   +'<div class="controls"><label class="ctl">マニフェストURL <input type="text" id="wi-url" value="manifest.json" size="26"></label>'
   +'<button class="btn" id="wi-run" type="button"'+(ok?"":" disabled")+'>'+icon("download")+'navigator.install() を呼ぶ</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">実際にAPIを呼び出します。有効なWebアプリマニフェストが無いURLでは、ブラウザがエラーを返す様子も確認できます。宣言的な書き方は <code>&lt;install src="manifest.json"&gt;&lt;/install&gt;</code> です。</p>'
   +'<div class="out" id="wi-out">'+(ok?"ボタンを押すと navigator.install() を実行します。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("wi-run").addEventListener("click",function(){
    var url=document.getElementById("wi-url").value.trim();
    var out=document.getElementById("wi-out");
    out.textContent="navigator.install("+JSON.stringify(url)+") を実行中…";
    try{
      Promise.resolve(navigator.install(url)).then(function(r){
        out.textContent="成功: "+JSON.stringify(r);
      },function(e){
        out.textContent="エラー: "+e.name+": "+e.message+"\n（有効なマニフェストを持つPWAのURLを指定すると、インストールプロンプトが表示されます）";
      });
    }catch(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  });
},
"customizable-select":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ピッカー・チェックマーク・選択中表示までカスタムスタイルが適用されたドロップダウンになります。未対応でも通常のselectとして動作します。"))
   +'<div class="controls"><label class="ctl">ブラウザを選ぶ '
   +'<select class="cs-select" id="cs-select" aria-label="ブラウザを選ぶ">'
   +'<button><selectedcontent></selectedcontent></button>'
   +'<option value="chrome">🔵 Google Chrome 159</option>'
   +'<option value="edge">🟦 Microsoft Edge 159</option>'
   +'<option value="firefox">🟠 Mozilla Firefox 162</option>'
   +'<option value="safari">🧭 Apple Safari 27.3</option>'
   +"</select></label></div>"
   +'<div class="out" id="cs-out"></div>';
  var sel=document.getElementById("cs-select");
  function render(){
    document.getElementById("cs-out").textContent="change イベント: value = "+JSON.stringify(sel.value)
      +"\nappearance: base-select "+(ok?"が適用されています（::picker / ::checkmark / selectedcontent が有効）。":"は未対応のため、ネイティブのselect表示です。");
  }
  sel.addEventListener("change",render);
  render();
},
"scroll-driven":function(el,ok){
  var colors=["#2f6fed","#0b7285","#12805c","#e8a100","#e05d00","#d92d20","#7c3aed"];
  el.innerHTML=(ok?"":unsupportedNote("スクロールに連動して上部のプログレスバーが伸び、カードが出現アニメーションします。"))
   +'<p style="margin:0 0 12px;color:var(--muted);font-size:.93rem">下のボックスをスクロールしてください。プログレスバーは <code>animation-timeline: scroll()</code>、カードは <code>view()</code> で駆動しています（JSのスクロールリスナーなし）。</p>'
   +'<div class="sd-scroller" id="sd-scroller" tabindex="0" aria-label="スクロールデモ領域"><div class="sd-progress"></div><div class="sd-inner">'
   +colors.map(function(c,i){return '<div class="sd-card" style="background:'+c+'">セクション '+(i+1)+" / "+colors.length+"</div>";}).join("")
   +"</div></div>"
   +'<div class="out">.progress { animation: grow linear both; animation-timeline: scroll(); }\n.card { animation: fade-in linear both; animation-timeline: view();\n        animation-range: entry 0% entry 90%; }</div>';
},
"closedby-popover":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("closedby=\"any\" のダイアログは外側クリックで閉じ、popover=\"hint\" は他のポップオーバーを閉じずに表示されます。"))
   +'<div class="controls"><button class="btn" id="cb-open" type="button">'+icon("message")+'ダイアログを開く（closedby="any"）</button>'
   +'<button class="btn ghost" id="cb-hint-btn" type="button" popovertarget="cb-hint">'+icon("lightbulb")+'ヒントを表示（popover="hint"）</button></div>'
   +'<dialog class="demo-dialog" id="cb-dialog" closedby="any" aria-label="デモダイアログ">'
   +'<h3 style="margin-top:0">ライトディスミス対応ダイアログ</h3>'
   +'<p>ダイアログの外側をクリックすると閉じます。Escキーでも閉じられます。</p>'
   +'<form method="dialog"><button class="btn" type="submit">閉じる</button></form></dialog>'
   +'<div class="hint-pop" id="cb-hint" popover="hint">これは popover="hint" のヒント表示です。</div>'
   +'<div class="out" id="cb-out"></div>';
  var dlg=document.getElementById("cb-dialog");
  function render(msg){
    document.getElementById("cb-out").textContent=msg
      +"\ndialog.closedBy = "+JSON.stringify(dlg.closedBy)
      +(ok?"":"\n※ closedBy プロパティが無いため、外側クリックでは閉じません。");
  }
  document.getElementById("cb-open").addEventListener("click",function(){
    dlg.showModal(); render("ダイアログを開きました。外側をクリックしてみてください。");
  });
  dlg.addEventListener("close",function(){ render("ダイアログが閉じました。"); });
  render("準備完了。");
},
"heading-offset":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("入れ子の section ごとに headingoffset が加算され、h1 と書いても h2・h3 相当として扱われます。"))
   +'<div class="controls"><label class="ctl">外側の headingoffset '
   +'<select id="ho-offset"><option>0</option><option selected>1</option><option>2</option></select></label></div>'
   +'<div class="heading-demo"><section id="ho-outer" headingoffset="1"><h1>コンポーネントの見出し（h1と記述）</h1>'
   +'<section headingoffset="1"><h1>入れ子の見出し（h1と記述）</h1><p style="margin:0;color:var(--muted)">:heading 疑似クラスで色付けしています。</p></section>'
   +"</section></div>"
   +'<div class="out" id="ho-out"></div>';
  var outer=document.getElementById("ho-outer");
  function render(){
    var v=document.getElementById("ho-offset").value;
    outer.setAttribute("headingoffset",v);
    document.getElementById("ho-out").textContent=
      "outer.headingOffset = "+JSON.stringify(outer.headingOffset)
      +"\ninner.headingOffset = "+JSON.stringify(outer.querySelector("section").headingOffset)
      +(ok?"\n見出しレベルはオフセット分だけずれて解釈されます。":"\n※ 未対応のため headingOffset は undefined です。");
  }
  document.getElementById("ho-offset").addEventListener("change",render);
  render();
},
"border-area":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("グラデーションがボーダー領域だけに描かれ、内側は通常の背景になります。"))
   +'<div class="controls"><label class="ctl">ボーダー幅 <input type="range" id="ba-width" min="2" max="36" value="14"> <span class="mono" id="ba-width-v">14px</span></label>'
   +'<label class="ctl">グラデーション角度 <input type="range" id="ba-angle" min="0" max="360" value="135"> <span class="mono" id="ba-angle-v">135deg</span></label></div>'
   +'<div class="ba-card" id="ba-card"><div class="ba-inner">background-clip: border-area<br><small style="color:var(--muted)">ラッパー要素なしのグラデーションボーダー</small></div></div>'
   +'<div class="out" id="ba-out"></div>';
  var card=document.getElementById("ba-card");
  function render(){
    var w=document.getElementById("ba-width").value, a=document.getElementById("ba-angle").value;
    document.getElementById("ba-width-v").textContent=w+"px";
    document.getElementById("ba-angle-v").textContent=a+"deg";
    card.style.borderWidth=w+"px";
    card.style.background="linear-gradient("+a+"deg,#f43f5e,#8b5cf6,#06b6d4) border-box";
    card.style.backgroundClip="border-area";
    document.getElementById("ba-out").textContent=".card {\n  border: "+w+"px solid transparent;\n  background: linear-gradient("+a+"deg, #f43f5e, #8b5cf6, #06b6d4) border-box;\n  background-clip: border-area;\n}"
      +(ok?"":"\n※ 未対応のため、グラデーションが内側まで塗られて見えます。");
  }
  el.addEventListener("input",render); render();
},
"device-posture":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("折りたたみデバイスでは姿勢（folded / continuous）や画面セグメント情報が取得できます。Safariではフラグ配下のプレビューです。"))
   +'<div class="controls"><button class="btn" id="dp-check" type="button">'+icon("search")+'現在の環境を調べる</button></div>'
   +'<div class="out" id="dp-out">ボタンを押してください。</div>';
  document.getElementById("dp-check").addEventListener("click",function(){
    var lines=[];
    lines.push("'devicePosture' in navigator: "+("devicePosture" in navigator));
    if(navigator.devicePosture) lines.push("navigator.devicePosture.type: "+navigator.devicePosture.type);
    lines.push("matchMedia('(device-posture: folded)').matches: "+matchMedia("(device-posture: folded)").matches);
    lines.push("matchMedia('(device-posture: continuous)').matches: "+matchMedia("(device-posture: continuous)").matches);
    lines.push("matchMedia('(horizontal-viewport-segments: 2)').matches: "+matchMedia("(horizontal-viewport-segments: 2)").matches);
    if(window.viewport && window.viewport.segments) lines.push("window.viewport.segments: "+JSON.stringify(window.viewport.segments));
    else lines.push("window.viewport.segments: 利用不可");
    if(!ok) lines.push("\n※ この環境ではAPI自体が利用できません（セキュアコンテキスト・フラグ・ハードウェア要件に依存します）。");
    document.getElementById("dp-out").textContent=lines.join("\n");
  });
},
"css-carousel":function(el,ok){
  var colors=["#2f6fed","#0b7285","#12805c","#e05d00","#7c3aed"];
  el.innerHTML=(ok?"":unsupportedNote("カルーセルの左右に前後ボタン、下にドットマーカーがCSSだけで表示されます。"))
   +'<p style="margin:0 0 12px;color:var(--muted);font-size:.93rem">ボタンとドットは <code>::scroll-button()</code> と <code>::scroll-marker()</code> が生成しています（JSの同期処理なし）。</p>'
   +'<div class="dm-carousel" tabindex="0" aria-label="CSSカルーセルデモ">'
   +colors.map(function(c,i){return '<div style="background:'+c+'">スライド '+(i+1)+'</div>';}).join("")
   +'</div><div class="out">.carousel { scroll-marker-group: after; }\n.carousel::scroll-button(right) { content: "→"; }\n.item::scroll-marker:target-current { background: teal; }</div>';
},
"css-shape":function(el,ok){
  var shapes={
    "波形":"shape(from 0 0, line to 100% 0, curve to 100% 78% with 70% 100%, curve to 0 78% with 30% 56%, close)",
    "アーチ":"shape(from 0 100%, curve to 50% 0 with 0 20%, curve to 100% 100% with 100% 20%, close)",
    "ダイヤ":"shape(from 50% 0, line to 100% 50%, line to 50% 100%, line to 0 50%, close)"
  };
  el.innerHTML=(ok?"":unsupportedNote("要素が波形・アーチ・ダイヤの形にクリッピングされ、幅に追従します。"))
   +'<div class="controls">'+Object.keys(shapes).map(function(k,i){
      return '<button class="btn ghost" type="button" data-shape="'+k+'" aria-pressed="'+(i===0)+'">'+k+'</button>';}).join("")+'</div>'
   +'<div class="dm-shape" id="dm-shape-box">shape()</div><div class="out" id="dm-shape-out"></div>';
  var box=document.getElementById("dm-shape-box");
  function render(name){
    box.style.clipPath=shapes[name];
    document.getElementById("dm-shape-out").textContent="clip-path: "+shapes[name]+";"
      +(ok?"":"\n※ 未対応のためクリッピングされず、長方形のまま表示されています。");
  }
  el.querySelectorAll("[data-shape]").forEach(function(b){
    b.addEventListener("click",function(){
      el.querySelectorAll("[data-shape]").forEach(function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true"); render(b.dataset.shape);
    });
  });
  render("波形");
},
"reading-flow":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("reading-flow: flex-visual では、見た目の順序どおりにTabキーで移動できます。"))
   +'<div class="controls"><label class="ctl">reading-flow <select id="dm-rf"><option value="normal">normal（DOM順）</option><option value="flex-visual" selected>flex-visual（見た目順）</option></select></label></div>'
   +'<p style="margin:0 0 12px;color:var(--muted);font-size:.93rem">「保存」ボタンは <code>order: -1</code> で先頭に表示されていますが、DOMでは最後です。Tabキーで移動して、フォーカスの順序を確認してください。</p>'
   +'<div class="dm-reading" id="dm-rf-row">'
   +'<button class="btn ghost" type="button">キャンセル</button>'
   +'<button class="btn ghost" type="button">下書き</button>'
   +'<button class="btn" type="button" style="order:-1">保存（order:-1）</button></div>'
   +'<div class="out" id="dm-rf-out"></div>';
  var row=document.getElementById("dm-rf-row");
  function render(){
    var v=document.getElementById("dm-rf").value;
    row.style.readingFlow=v;
    document.getElementById("dm-rf-out").textContent=".row { display: flex; reading-flow: "+v+"; }"
      +(ok?"":"\n※ 未対応のため reading-flow は無視され、DOM順で移動します。");
  }
  document.getElementById("dm-rf").addEventListener("change",render);
  render();
},
"text-box-trim":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("右側は文字の上下の余白が切り取られ、背景色が文字にぴったり付きます。"))
   +'<div class="dm-trim-row">'
   +'<div class="dm-trim-box"><div class="big">見出し Ag</div><p style="margin:10px 0 0;color:var(--muted)">通常（行送りの余白あり）</p></div>'
   +'<div class="dm-trim-box"><div class="big trimmed">見出し Ag</div><p style="margin:10px 0 0;color:var(--muted)">text-box-trim: trim-both</p></div></div>'
   +'<div class="out">.heading {\n  text-box-trim: trim-both;\n  text-box-edge: cap alphabetic;\n}'
   +(ok?"":"\n※ 未対応のため左右とも同じ表示です。")+'</div>';
},
"sibling-functions":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("棒の高さが sibling-index()、幅が sibling-count() で決まります。項目数を変えると自動で再計算されます。"))
   +'<div class="controls"><label class="ctl">項目数 <input type="range" id="dm-sib-n" min="3" max="7" value="5"> <span class="mono" id="dm-sib-nv">5</span></label></div>'
   +'<div class="dm-bars" id="dm-sib-bars"></div>'
   +'<div class="out">.bar {\n  width: calc(100% / sibling-count());\n  height: calc(sibling-index() * 26px);\n}</div>';
  function render(){
    var n=+document.getElementById("dm-sib-n").value;
    document.getElementById("dm-sib-nv").textContent=n;
    var html="";
    for(var i=1;i<=n;i++) html+='<div>'+i+'</div>';
    document.getElementById("dm-sib-bars").innerHTML=html;
  }
  document.getElementById("dm-sib-n").addEventListener("input",render);
  render();
},
"css-progress":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("スライダーの値に応じて、progress() で計算した幅のメーターが伸縮します。"))
   +'<div class="controls"><label class="ctl">値 <input type="range" id="dm-prog-v" min="0" max="100" value="72"> <span class="mono" id="dm-prog-vv">72</span></label></div>'
   +'<div class="dm-meter"><i id="dm-prog-bar"></i></div><div class="out" id="dm-prog-out"></div>';
  var bar=document.getElementById("dm-prog-bar");
  function render(){
    var v=document.getElementById("dm-prog-v").value;
    document.getElementById("dm-prog-vv").textContent=v;
    bar.style.setProperty("--v",v);
    document.getElementById("dm-prog-out").textContent="width: calc(progress("+v+", 0, 100) * 100%);"
      +(ok?"":"\n※ 未対応のためメーターの幅は変わりません。");
  }
  document.getElementById("dm-prog-v").addEventListener("input",render);
  render();
},
"abs-sign":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("下のバーは abs() で常に正の長さになり、符号は sign() で判定されます。"))
   +'<div class="controls"><label class="ctl">--x <input type="range" id="dm-abs-x" min="-260" max="260" value="-160"> <span class="mono" id="dm-abs-xv">-160</span></label></div>'
   +'<div class="dm-abs-track" id="dm-abs-track"><div class="dm-abs-dot"></div></div>'
   +'<p style="margin:14px 0 6px;color:var(--muted);font-size:.92rem">abs(--x) の長さ:</p>'
   +'<div class="dm-abs-bar" id="dm-abs-bar"></div><div class="out" id="dm-abs-out"></div>';
  function render(){
    var x=document.getElementById("dm-abs-x").value;
    document.getElementById("dm-abs-xv").textContent=x;
    document.getElementById("dm-abs-track").style.setProperty("--x",x);
    document.getElementById("dm-abs-bar").style.setProperty("--x",x);
    document.getElementById("dm-abs-out").textContent="--x: "+x+"\ntranslate: calc(var(--x) * 1px) 0;  /* 点の位置 */\nwidth: calc(abs(var(--x)) * 1px);    /* 常に正の長さ */"
      +(ok?"":"\n※ 未対応のためバーの幅は計算されません。");
  }
  document.getElementById("dm-abs-x").addEventListener("input",render);
  render();
},
"anchor-positioning":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ツールチップがボタンの上に固定され、ボタンの移動に追従します。"))
   +'<div class="controls"><label class="ctl">ボタンの位置 <input type="range" id="dm-anchor-x" min="4" max="78" value="38"> <span class="mono" id="dm-anchor-xv">38%</span></label>'
   +'<button class="btn ghost" id="dm-anchor-toggle" type="button" aria-pressed="true">ツールチップ表示中</button></div>'
   +'<div class="dm-anchor-wrap"><button class="btn dm-anchor-btn" id="dm-anchor-btn" type="button">アンカー</button></div>'
   +'<div class="dm-anchor-tip" id="dm-anchor-tip">position-area: top</div>'
   +'<div class="out">.button { anchor-name: --btn; }\n.tooltip {\n  position: fixed;\n  position-anchor: --btn;\n  position-area: top;\n  position-try-fallbacks: flip-block;\n}'
   +(ok?"":"\n※ 未対応のためツールチップは固定位置に表示されません。")+'</div>';
  var btn=document.getElementById("dm-anchor-btn"), tip=document.getElementById("dm-anchor-tip");
  function render(){
    var x=document.getElementById("dm-anchor-x").value;
    document.getElementById("dm-anchor-xv").textContent=x+"%";
    btn.style.left=x+"%";
  }
  document.getElementById("dm-anchor-x").addEventListener("input",render);
  document.getElementById("dm-anchor-toggle").addEventListener("click",function(){
    var show=tip.style.display==="none";
    tip.style.display=show?"":"none";
    this.setAttribute("aria-pressed",String(show));
    this.textContent=show?"ツールチップ表示中":"ツールチップ非表示";
  });
  render();
},
"contrast-color":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("背景色に応じて、文字色が黒か白の読みやすい方に自動で切り替わります。"))
   +'<div class="controls"><label class="ctl">背景色 <input type="color" id="dm-cc-color" value="#f5c518"></label>'
   +'<span style="color:var(--muted);font-size:.92rem">明るい色と暗い色で試してみてください</span></div>'
   +'<div class="dm-contrast" id="dm-cc-box">contrast-color() で文字色を自動選択</div>'
   +'<div class="out" id="dm-cc-out"></div>';
  var box=document.getElementById("dm-cc-box");
  function render(){
    var c=document.getElementById("dm-cc-color").value;
    box.style.setProperty("--bgc",c);
    requestAnimationFrame(function(){
      document.getElementById("dm-cc-out").textContent="background: "+c+";\ncolor: contrast-color("+c+");  /* 計算結果: "+getComputedStyle(box).color+" */"
        +(ok?"":"\n※ 未対応のため文字色は白の固定です。");
    });
  }
  document.getElementById("dm-cc-color").addEventListener("input",render);
  render();
},
"scroll-state":function(el,ok){
  var rows="";
  for(var i=1;i<=8;i++) rows+='<p style="margin:0">セクション '+i+' — スクロールすると、上のヘッダーが張り付いた状態（stuck: top）になり、影が付きます。</p>';
  el.innerHTML=(ok?"":unsupportedNote("ヘッダーが張り付くと @container scroll-state(stuck: top) で影が付きます。"))
   +'<div class="dm-scrollstate" tabindex="0" aria-label="scroll-stateデモ領域"><div class="head">スティッキーヘッダー</div><div class="body">'+rows+'</div></div>'
   +'<div class="out">.scroller { container-type: scroll-state; }\n@container scroll-state(stuck: top) {\n  .header { box-shadow: 0 10px 24px rgb(0 0 0 / .22); }\n}'
   +(ok?"":"\n※ 未対応のため影は付きません。")+'</div>';
},
"gap-decorations":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("グリッドの隙間に、縦は実線・横は破線の罫線が描かれます。"))
   +'<div class="controls"><button class="btn" id="dm-gap-toggle" type="button" aria-pressed="true">gap decorations: ON</button></div>'
   +'<div class="dm-gap ruled" id="dm-gap-grid">'
   +[1,2,3,4,5,6].map(function(i){return '<div>項目 '+i+'</div>';}).join("")+'</div>'
   +'<div class="out" id="dm-gap-out"></div>';
  var grid=document.getElementById("dm-gap-grid");
  function render(){
    var on=grid.classList.contains("ruled");
    document.getElementById("dm-gap-out").textContent=on
      ? ".grid {\n  gap: 26px;\n  column-rule: 3px solid teal;\n  row-rule: 3px dashed orange;\n}"+(ok?"":"\n※ 未対応のため罫線は描かれません。")
      : "/* rule なし: 隙間はただの空白 */";
  }
  document.getElementById("dm-gap-toggle").addEventListener("click",function(){
    var on=grid.classList.toggle("ruled");
    this.setAttribute("aria-pressed",String(on));
    this.textContent="gap decorations: "+(on?"ON":"OFF");
    render();
  });
  render();
},
"text-fit":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("見出しがコンテナの幅いっぱいまで拡大し、幅を変えると追従します。"))
   +'<div class="controls"><label class="ctl">コンテナ幅 <input type="range" id="dm-tf-w" min="240" max="640" value="480"> <span class="mono" id="dm-tf-wv">480px</span></label>'
   +'<label class="ctl">モード <select id="dm-tf-mode"><option value="grow">grow</option><option value="shrink">shrink</option><option value="none">none</option></select></label></div>'
   +'<div class="dm-textfit-box" id="dm-tf-box"><div class="dm-textfit" id="dm-tf-text">ブラウザの新機能</div></div>'
   +'<div class="out" id="dm-tf-out"></div>';
  var box=document.getElementById("dm-tf-box"), text=document.getElementById("dm-tf-text");
  function render(){
    var w=document.getElementById("dm-tf-w").value, mode=document.getElementById("dm-tf-mode").value;
    document.getElementById("dm-tf-wv").textContent=w+"px";
    box.style.width="min("+w+"px, 100%)";
    text.style.fontSize=mode==="shrink"?"3rem":"1.6rem";
    text.style.textFit=mode;
    document.getElementById("dm-tf-out").textContent="text-fit: "+mode+";"
      +(ok?"":"\n※ 未対応のため文字サイズは自動調整されません。");
  }
  el.addEventListener("input",render); el.addEventListener("change",render);
  render();
},
"container-queries":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("コンテナの --theme を変えると、@container style() で内側のカードの配色が切り替わります。"))
   +'<div class="controls"><span class="ctl">--theme:</span>'
   +["light","dark","accent"].map(function(t,i){
      return '<button class="btn ghost" type="button" data-theme="'+t+'" aria-pressed="'+(i===1)+'">'+t+'</button>';}).join("")+'</div>'
   +'<div class="dm-container" id="dm-cq" style="--theme:dark"><div class="inner">コンテナの文脈で配色が決まるカード</div></div>'
   +'<div class="out" id="dm-cq-out"></div>';
  var wrap=document.getElementById("dm-cq");
  function render(){
    document.getElementById("dm-cq-out").textContent=".wrap { container-name: card; --theme: "+wrap.style.getPropertyValue("--theme")+"; }\n@container card style(--theme: dark) {\n  .card { background: #16202e; color: #fff; }\n}"
      +(ok?"":"\n※ 未対応のため配色は切り替わりません。");
  }
  el.querySelectorAll("[data-theme]").forEach(function(b){
    b.addEventListener("click",function(){
      el.querySelectorAll("[data-theme]").forEach(function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true");
      wrap.style.setProperty("--theme",b.dataset.theme); render();
    });
  });
  render();
},
"field-sizing":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("入力欄とテキストエリアが、内容の量に合わせて自動で伸縮します。"))
   +'<div style="display:grid;gap:14px">'
   +'<label class="ctl" style="align-items:start">名前 <input class="dm-field" type="text" value="むぎ" aria-label="名前（field-sizingデモ）"></label>'
   +'<textarea class="dm-field" aria-label="メモ（field-sizingデモ）">ここに入力すると、内容に合わせて高さが伸びます。改行して長くしてみてください。</textarea></div>'
   +'<div class="out">input, textarea {\n  field-sizing: content;\n}'
   +(ok?"":"\n※ 未対応のためサイズは固定です。")+'</div>';
},
"grid-lanes":function(el,ok){
  var items=[[120,"#2f6fed"],[190,"#0b7285"],[90,"#e05d00"],[160,"#7c3aed"],[110,"#12805c"],[210,"#d92d20"],[140,"#2563eb"],[100,"#b45309"],[170,"#0f766e"]];
  el.innerHTML=(ok?"":unsupportedNote("高さの違う項目がレーンに詰め込まれ、隙間なく並びます。"))
   +'<div class="controls"><button class="btn" id="dm-lanes-toggle" type="button" aria-pressed="true">display: grid-lanes</button></div>'
   +'<div class="dm-lanes masonry" id="dm-lanes">'
   +items.map(function(it,i){return '<div style="background:'+it[1]+';min-height:'+it[0]+'px">項目 '+(i+1)+'<br><small>'+it[0]+'px</small></div>';}).join("")
   +'</div><div class="out" id="dm-lanes-out"></div>';
  var wall=document.getElementById("dm-lanes");
  function render(){
    var on=wall.classList.contains("masonry");
    document.getElementById("dm-lanes-out").textContent=on
      ? ".wall {\n  display: grid-lanes;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}"+(ok?"":"\n※ 未対応のため通常のグリッドとして表示され、行の高さが揃います。")
      : ".wall { display: grid; }  /* 通常グリッド: 行ごとに高さが揃う */";
  }
  document.getElementById("dm-lanes-toggle").addEventListener("click",function(){
    var on=wall.classList.toggle("masonry");
    this.setAttribute("aria-pressed",String(on));
    this.textContent=on?"display: grid-lanes":"display: grid";
    render();
  });
  render();
},
"alpha-color":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("元の色の透明度だけを変えたスウォッチが並びます。"))
   +'<div class="controls"><label class="ctl">元の色 <input type="color" id="dm-alpha-color" value="#7c3aed"></label></div>'
   +'<div class="dm-alpha-row" id="dm-alpha-row"></div><div class="out" id="dm-alpha-out"></div>';
  var row=document.getElementById("dm-alpha-row");
  function render(){
    var c=document.getElementById("dm-alpha-color").value;
    row.innerHTML=[100,70,45,20].map(function(a){
      return '<div class="dm-alpha-swatch" style="background:alpha(from '+c+' / '+a+'%)">'+a+'%</div>';
    }).join("");
    document.getElementById("dm-alpha-out").textContent="background: alpha(from "+c+" / 45%);"
      +(ok?"":"\n※ 未対応のためスウォッチに色が付きません（代替色でごまかしていません）。");
  }
  document.getElementById("dm-alpha-color").addEventListener("input",render);
  render();
},
"search-text":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ページ内検索の一致箇所が黄色、現在の一致がオレンジでハイライトされます。"))
   +'<p style="margin:0 0 12px;color:var(--muted);font-size:.93rem">ブラウザのページ内検索（Ctrl+F / Cmd+F）で「ブラウザ」と検索してみてください。一致箇所の色が <code>::search-text</code> で変わります。</p>'
   +'<div class="dm-searchbox"><p style="margin:0">ブラウザの進化は速く、ブラウザごとに新機能の搭載時期が異なります。このサイトでは、ブラウザの新機能を実際に試せるデモで紹介しています。お使いのブラウザで検索すると、ブラウザという言葉がハイライトされます。</p></div>'
   +'<div class="out">::search-text { background: #fde68a; color: #7c2d12; }\n::search-text:current { background: #f97316; color: #fff; }'
   +(ok?"":"\n※ 未対応のため、検索ハイライトはブラウザ既定の色です。")+'</div>';
},
"focusgroup":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ツールバー全体が1つのTab停止になり、左右の矢印キーでボタンを移動できます。"))
   +'<p style="margin:0 0 12px;color:var(--muted);font-size:.93rem">Tabキーでツールバーに入り、左右の矢印キーで移動してみてください（<code>focusgroup="toolbar wrap"</code>）。</p>'
   +'<div class="dm-focusgroup" focusgroup="toolbar wrap" aria-label="書式ツールバー（focusgroupデモ）">'
   +["太字","斜体","下線","取り消し線","リンク"].map(function(t){
      return '<button class="btn ghost" type="button">'+t+'</button>';}).join("")
   +'</div><div class="out" id="dm-fg-out">focusgroup="toolbar wrap"'
   +(ok?"":"\n※ 未対応のため、各ボタンが個別のTab停止になります。")+'</div>';
  el.querySelector(".dm-focusgroup").addEventListener("focusin",function(e){
    document.getElementById("dm-fg-out").textContent="フォーカス中: "+e.target.textContent
      +(ok?"\n矢印キーで移動できます（端では反対側へ回り込みます）。":"\n※ 未対応のため矢印キーでは移動できません。");
  });
},
"single-axis-scroll":function(el,ok){
  var colors=["#2f6fed","#0b7285","#12805c","#e8a100","#e05d00","#d92d20","#7c3aed"];
  el.innerHTML=(ok?"":unsupportedNote("横方向だけスクロールでき、縦方向のスクロールバーや連鎖がありません。"))
   +'<p style="margin:0 0 12px;color:var(--muted);font-size:.93rem">下のレールを横にスクロールしてみてください。<code>overflow: scroll clip</code> で横軸だけがスクロール可能です。</p>'
   +'<div class="dm-rail" tabindex="0" aria-label="単一軸スクロールデモ">'
   +colors.map(function(c,i){return '<div style="background:'+c+'">カード '+(i+1)+'</div>';}).join("")
   +'</div><div class="out">.rail {\n  overflow: scroll clip;  /* 横: scroll / 縦: clip */\n}'
   +(ok?"":"\n※ 未対応のため通常の overflow として扱われます。")+'</div>';
},
"promise-try":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("同期例外・非同期エラー・成功の3ケースが、すべて同じ .then / .catch で処理されます。"))
   +'<div class="controls"><button class="btn" id="dm-pt-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'3ケースを実行</button></div>'
   +'<div class="out" id="dm-pt-out">'+(ok?"ボタンを押してください。":"未対応のため実行できません。")+'</div>';
  if(!ok) return;
  document.getElementById("dm-pt-run").addEventListener("click",function(){
    var out=document.getElementById("dm-pt-out"), lines=[];
    var cases=[
      ["同期で成功",function(){ return "OK"; }],
      ["同期で例外",function(){ throw new Error("同期エラー"); }],
      ["非同期で失敗",function(){ return Promise.reject(new Error("非同期エラー")); }]
    ];
    var chain=Promise.resolve();
    cases.forEach(function(c){
      chain=chain.then(function(){
        return Promise.try(c[1]).then(
          function(v){ lines.push(c[0]+": then → "+v); },
          function(e){ lines.push(c[0]+": catch → "+e.message); }
        );
      });
    });
    chain.then(function(){ out.textContent=lines.join("\n"); });
  });
},
"regexp-escape":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("「C++ (入門)」のような特殊文字を含むキーワードが、そのまま検索できます。"))
   +'<div class="controls"><label class="ctl">キーワード <input type="text" id="dm-re-kw" value="C++ (入門)" size="16"></label>'
   +'<label class="ctl">対象文 <input type="text" id="dm-re-text" value="C++ (入門) の本と C の本" size="24"></label>'
   +'<button class="btn" id="dm-re-run" type="button"'+(ok?"":" disabled")+'>'+icon("search")+'検索</button></div>'
   +'<div class="out" id="dm-re-out">'+(ok?"「検索」を押してください。":"未対応のため実行できません。")+'</div>';
  if(!ok) return;
  function run(){
    var kw=document.getElementById("dm-re-kw").value, text=document.getElementById("dm-re-text").value;
    var escaped=RegExp.escape(kw);
    var re=new RegExp(escaped,"g");
    var matches=text.match(re);
    document.getElementById("dm-re-out").textContent=
      "RegExp.escape("+JSON.stringify(kw)+") → "+JSON.stringify(escaped)
      +"\n対象文: "+text
      +"\n一致: "+(matches?matches.length+" 件":"なし");
  }
  document.getElementById("dm-re-run").addEventListener("click",run);
  run();
},
"json-source":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("大きな整数 12345678901234567890 が、精度落ちなしに往復変換されます。"))
   +'<div class="controls"><button class="btn" id="dm-json-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'往復変換する</button></div>'
   +'<div class="out" id="dm-json-out">'+(ok?"ボタンを押してください。":"未対応のため実行できません。想定: 通常のJSON.parseでは 12345678901234567000 に丸められます。")+'</div>';
  if(!ok) return;
  document.getElementById("dm-json-run").addEventListener("click",function(){
    var src='{"id":12345678901234567890,"price":0.123456789012345678}';
    var plain=JSON.parse(src);
    var kept=JSON.parse(src,function(k,v,ctx){
      return (k==="id"||k==="price") ? JSON.rawJSON(ctx.source) : v;
    });
    document.getElementById("dm-json-out").textContent=
      "入力: "+src
      +"\n通常の parse → stringify: "+JSON.stringify(plain)+"  ← 精度が落ちる"
      +"\nsource保持 → stringify:   "+JSON.stringify(kept)+"  ← そのまま"
      +"\nJSON.isRawJSON(kept.id): "+JSON.isRawJSON(kept.id);
  });
},
"intl-duration":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("同じ期間が、日本語・英語・ドイツ語などロケールごとに整形されます。"))
   +'<div class="controls"><label class="ctl">時間 <input type="range" id="dm-dur-h" min="0" max="5" value="1"> <span class="mono" id="dm-dur-hv">1</span></label>'
   +'<label class="ctl">分 <input type="range" id="dm-dur-m" min="0" max="59" value="30"> <span class="mono" id="dm-dur-mv">30</span></label>'
   +'<label class="ctl">スタイル <select id="dm-dur-style"><option value="long">long</option><option value="short">short</option><option value="narrow">narrow</option><option value="digital">digital</option></select></label></div>'
   +'<div class="out" id="dm-dur-out"></div>';
  function render(){
    var h=+document.getElementById("dm-dur-h").value, m=+document.getElementById("dm-dur-m").value;
    var style=document.getElementById("dm-dur-style").value;
    document.getElementById("dm-dur-hv").textContent=h;
    document.getElementById("dm-dur-mv").textContent=m;
    if(!ok){
      document.getElementById("dm-dur-out").textContent="未対応のため実行できません。想定: ja では「"+h+"時間"+m+"分」のように整形されます。";
      return;
    }
    var lines=["ja","en","de","fr"].map(function(loc){
      return loc+": "+new Intl.DurationFormat(loc,{style:style}).format({hours:h,minutes:m});
    });
    document.getElementById("dm-dur-out").textContent=lines.join("\n");
  }
  el.addEventListener("input",render); el.addEventListener("change",render);
  render();
},
"uint8-base64":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("文字列がbase64と16進に変換され、base64から元のバイト列に戻ります。"))
   +'<div class="controls"><label class="ctl">文字列 <input type="text" id="dm-u8-text" value="こんにちは、ブラウザ" size="22"></label>'
   +'<button class="btn" id="dm-u8-run" type="button"'+(ok?"":" disabled")+'>'+icon("refresh")+'変換する</button></div>'
   +'<div class="out" id="dm-u8-out">'+(ok?"「変換する」を押してください。":"未対応のため実行できません。")+'</div>';
  if(!ok) return;
  function run(){
    var text=document.getElementById("dm-u8-text").value;
    var bytes=new TextEncoder().encode(text);
    var b64=bytes.toBase64(), hex=bytes.toHex();
    var back=new TextDecoder().decode(Uint8Array.fromBase64(b64));
    document.getElementById("dm-u8-out").textContent=
      "バイト列 ("+bytes.length+" bytes): ["+Array.from(bytes).join(", ")+"]"
      +"\ntoBase64(): "+b64
      +"\ntoHex():    "+hex
      +"\nfromBase64() で復元: "+back;
  }
  document.getElementById("dm-u8-run").addEventListener("click",run);
  run();
},
"iterator-helpers":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("zipで商品と価格が束ねられ、concatで列が連結されます。"))
   +'<div class="controls"><button class="btn" id="dm-it-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'実行する</button></div>'
   +'<div class="out" id="dm-it-out">'+(ok?"ボタンを押してください。":"未対応のため実行できません。想定: [[\"りんご\",120],[\"みかん\",80],[\"ぶどう\",300]] など。")+'</div>';
  if(!ok) return;
  document.getElementById("dm-it-run").addEventListener("click",function(){
    var lines=[];
    try{
      var pairs=[...Iterator.zip([["りんご","みかん","ぶどう"],[120,80,300]])];
      lines.push("Iterator.zip: "+JSON.stringify(pairs));
    }catch(e){ lines.push("Iterator.zip: エラー "+e.message); }
    try{
      lines.push("Iterator.concat: "+JSON.stringify([...Iterator.concat([1,2],[3,4],new Set([5]))]));
    }catch(e){ lines.push("Iterator.concat: エラー "+e.message); }
    try{
      var nums=[1,2,3,4,5,6].values();
      lines.push("values().filter(偶数).map(2倍): "+JSON.stringify([...nums.filter(function(n){return n%2===0;}).map(function(n){return n*2;})]));
    }catch(e){ lines.push("Iterator helpers: エラー "+e.message); }
    document.getElementById("dm-it-out").textContent=lines.join("\n");
  });
},
"move-before":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("入力途中のテキストやフォーカスを保ったまま、カードが左右の箱を行き来します。"))
   +'<div class="controls"><button class="btn" id="dm-mb-move" type="button">'+icon("swap")+(ok?"moveBefore() で移動":"appendChild() で移動（比較用）")+'</button></div>'
   +'<p style="margin:0 0 12px;color:var(--muted);font-size:.93rem">カード内の入力欄に文字を入れてフォーカスしたまま、移動ボタンを押してみてください。</p>'
   +'<div class="dm-move-row"><div class="dm-move-box" id="dm-mb-left"><strong>左の箱</strong><div class="dm-move-card" id="dm-mb-card" style="margin-top:10px">移動するカード<input type="text" id="dm-mb-input" value="入力途中のテキスト" aria-label="移動デモ入力欄"></div></div>'
   +'<div class="dm-move-box" id="dm-mb-right"><strong>右の箱</strong></div></div>'
   +'<div class="out" id="dm-mb-out"></div>';
  var card=document.getElementById("dm-mb-card");
  var left=document.getElementById("dm-mb-left"), right=document.getElementById("dm-mb-right");
  document.getElementById("dm-mb-move").addEventListener("click",function(){
    var dest=card.parentElement===left?right:left;
    var input=document.getElementById("dm-mb-input");
    var hadFocus=document.activeElement===input;
    if(ok) dest.moveBefore(card,null); else dest.appendChild(card);
    document.getElementById("dm-mb-out").textContent=
      (ok?"moveBefore()":"appendChild()")+" で"+(dest===right?"右":"左")+"の箱へ移動しました。"
      +"\n入力値: "+JSON.stringify(input.value)
      +"\n移動前のフォーカス: "+(hadFocus?"入力欄にあった":"なし")
      +"\n移動後のフォーカス: "+(document.activeElement===input?"入力欄のまま（維持）":"外れた");
  });
},
"sanitizer-api":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("scriptタグやonclick属性が取り除かれ、安全な要素だけが残ります。"))
   +'<div class="controls"><label class="ctl" style="flex:1;min-width:240px">HTML <input type="text" id="dm-san-input" style="flex:1" value="&lt;p&gt;こんにちは&lt;script&gt;evil()&lt;/script&gt;&lt;strong onclick=&quot;x()&quot;&gt;太字&lt;/strong&gt;&lt;/p&gt;"></label>'
   +'<button class="btn" id="dm-san-run" type="button"'+(ok?"":" disabled")+'>'+icon("flask")+'サニタイズ</button></div>'
   +'<div class="dm-panel" id="dm-san-preview" aria-label="サニタイズ結果プレビュー">（結果がここに表示されます）</div>'
   +'<div class="out" id="dm-san-out">'+(ok?"「サニタイズ」を押してください。":"未対応のため実行できません。想定: <p>こんにちは<strong>太字</strong></p> のように危険な部分だけが除去されます。")+'</div>';
  if(!ok) return;
  function run(){
    var input=document.getElementById("dm-san-input").value;
    var out=document.getElementById("dm-san-out"), preview=document.getElementById("dm-san-preview");
    try{
      var sanitizer=new Sanitizer({elements:["p","strong","em","a","ul","li"],attributes:["href"]});
      var clean;
      if(typeof sanitizer.sanitizeFor==="function"){
        var node=sanitizer.sanitizeFor("div",input);
        clean=node.innerHTML;
        preview.replaceChildren(node);
      }else if(typeof preview.setHTML==="function"){
        preview.setHTML(input,{sanitizer:sanitizer});
        clean=preview.innerHTML;
      }else{
        throw new Error("sanitizeFor / setHTML のどちらも利用できません");
      }
      out.textContent="入力: "+input+"\nサニタイズ後: "+clean;
    }catch(e){
      out.textContent="エラー: "+e.name+": "+e.message;
    }
  }
  document.getElementById("dm-san-run").addEventListener("click",run);
  run();
},
"commandfor":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ボタンがJSなしでダイアログを開閉します。"))
   +'<div class="controls"><button class="btn" type="button" command="show-modal" commandfor="dm-cmd-dialog">'+icon("message")+'command="show-modal" で開く</button></div>'
   +'<dialog class="demo-dialog" id="dm-cmd-dialog" aria-label="commandforデモダイアログ">'
   +'<h3 style="margin-top:0">JSなしで開いたダイアログ</h3><p>開くボタンにも閉じるボタンにも、イベントリスナーは付いていません。</p>'
   +'<button class="btn" type="button" command="close" commandfor="dm-cmd-dialog">command="close" で閉じる</button></dialog>'
   +'<div class="out">&lt;button command="show-modal" commandfor="dlg"&gt;開く&lt;/button&gt;\n&lt;dialog id="dlg"&gt;\n  &lt;button command="close" commandfor="dlg"&gt;閉じる&lt;/button&gt;\n&lt;/dialog&gt;'
   +(ok?"":"\n※ 未対応のためボタンでは開けません。")+'</div>';
},
"hidden-until-found":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("隠れた内容が、ページ内検索やリンク遷移で見つかると自動で表示されます。"))
   +'<p style="margin:0 0 12px;color:var(--muted);font-size:.93rem">下のリンクを押すか、ページ内検索で「秘密のキーワード」と検索してみてください。</p>'
   +'<div class="controls"><a class="btn" href="#dm-huf-secret" style="text-decoration:none">'+icon("search")+'#dm-huf-secret へ移動</a>'
   +'<button class="btn ghost" id="dm-huf-reset" type="button">'+icon("refresh")+'隠し直す</button></div>'
   +'<div class="dm-panel" id="dm-huf-secret" hidden="until-found"><strong>見つかりました。</strong>この内容には「秘密のキーワード」が含まれています。beforematch イベントが発火しました。</div>'
   +'<div class="out" id="dm-huf-out"></div>';
  var secret=document.getElementById("dm-huf-secret");
  function render(msg){
    document.getElementById("dm-huf-out").textContent=msg
      +"\nsecret.hidden = "+JSON.stringify(secret.hidden)
      +(ok?"":"\n※ 未対応のため hidden=\"until-found\" は通常の hidden として扱われます。");
  }
  secret.addEventListener("beforematch",function(){ render("beforematch イベントが発火しました。"); });
  document.getElementById("dm-huf-reset").addEventListener("click",function(){
    secret.setAttribute("hidden","until-found");
    render("隠し直しました。");
  });
  render("準備完了。内容は隠れています。");
},
"aria-notify":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ボタンを押すと、スクリーンリーダーにメッセージの読み上げが依頼されます。"))
   +'<div class="controls"><label class="ctl">メッセージ <input type="text" id="dm-an-msg" value="保存しました" size="18"></label>'
   +'<button class="btn" id="dm-an-run" type="button"'+(ok?"":" disabled")+'>'+icon("accessibility")+'ariaNotify() で通知</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">スクリーンリーダーを使っていない環境では見た目の変化はありません。下のログに実行結果を表示します。</p>'
   +'<div class="out" id="dm-an-out">'+(ok?"ボタンを押してください。":"未対応のため実行できません。")+'</div>';
  if(!ok) return;
  document.getElementById("dm-an-run").addEventListener("click",function(){
    var msg=document.getElementById("dm-an-msg").value;
    var out=document.getElementById("dm-an-out");
    try{
      if(typeof document.ariaNotify==="function") document.ariaNotify(msg);
      else el.ariaNotify(msg);
      out.textContent="document.ariaNotify("+JSON.stringify(msg)+") を実行しました。\nスクリーンリーダー環境ではこのメッセージが読み上げられます。";
    }catch(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  });
},
"navigation-api":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("現在の履歴エントリや、戻る／進むの可否が取得できます。"))
   +'<div class="controls"><button class="btn" id="dm-nav-check" type="button"'+(ok?"":" disabled")+'>'+icon("compass")+'現在のナビゲーション状態を調べる</button></div>'
   +'<div class="out" id="dm-nav-out">'+(ok?"ボタンを押してください。":"未対応のため実行できません。")+'</div>';
  if(!ok) return;
  function render(){
    var lines=[];
    try{
      lines.push("navigation.currentEntry.url: "+navigation.currentEntry.url);
      lines.push("navigation.currentEntry.index: "+navigation.currentEntry.index);
      lines.push("navigation.canGoBack: "+navigation.canGoBack);
      lines.push("navigation.canGoForward: "+navigation.canGoForward);
      lines.push("navigation.entries().length: "+navigation.entries().length);
    }catch(e){ lines.push("エラー: "+e.name+": "+e.message); }
    document.getElementById("dm-nav-out").textContent=lines.join("\n");
  }
  document.getElementById("dm-nav-check").addEventListener("click",render);
  render();
},
"url-pattern":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("パターン /users/:id がURLに一致し、id が抽出されます。"))
   +'<div class="controls"><label class="ctl">パターン <input type="text" id="dm-up-pattern" value="/users/:id/posts/:postId" size="26"></label>'
   +'<label class="ctl">URL <input type="text" id="dm-up-url" value="https://example.com/users/42/posts/hello" size="34"></label>'
   +'<button class="btn" id="dm-up-run" type="button"'+(ok?"":" disabled")+'>'+icon("link")+'照合する</button></div>'
   +'<div class="out" id="dm-up-out">'+(ok?"「照合する」を押してください。":"未対応のため実行できません。")+'</div>';
  if(!ok) return;
  function run(){
    var p=document.getElementById("dm-up-pattern").value, u=document.getElementById("dm-up-url").value;
    var out=document.getElementById("dm-up-out");
    try{
      var pattern=new URLPattern({pathname:p});
      var result=pattern.exec(u);
      out.textContent="new URLPattern({ pathname: "+JSON.stringify(p)+" }).exec("+JSON.stringify(u)+")"
        +"\n→ "+(result?("一致。groups = "+JSON.stringify(result.pathname.groups)):"一致しません");
    }catch(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  }
  document.getElementById("dm-up-run").addEventListener("click",run);
  run();
},
"webgpu":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("GPUアダプタの情報が取得でき、デバイスが作成できます。"))
   +'<div class="controls"><button class="btn" id="dm-gpu-run" type="button"'+(ok?"":" disabled")+'>'+icon("gauge")+'アダプタを取得する</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">APIの存在だけでなく、実際にアダプタとデバイスを取得します。環境によってはアダプタが返らない場合があります。</p>'
   +'<div class="out" id="dm-gpu-out">'+(ok?"ボタンを押してください。":"未対応のため実行できません（navigator.gpu がありません）。")+'</div>';
  if(!ok) return;
  document.getElementById("dm-gpu-run").addEventListener("click",function(){
    var out=document.getElementById("dm-gpu-out");
    out.textContent="navigator.gpu.requestAdapter() を実行中…";
    navigator.gpu.requestAdapter().then(function(adapter){
      if(!adapter){ out.textContent="アダプタが取得できませんでした（GPUやドライバの条件による場合があります）。"; return; }
      var info=adapter.info||{};
      var lines=["アダプタ取得成功",
        "vendor: "+(info.vendor||"(非公開)"),
        "architecture: "+(info.architecture||"(非公開)"),
        "description: "+(info.description||"(非公開)"),
        "features: "+Array.from(adapter.features||[]).slice(0,8).join(", ")+(adapter.features&&adapter.features.size>8?" …":"")];
      return adapter.requestDevice().then(function(device){
        lines.push("デバイス作成成功。limits.maxBufferSize: "+device.limits.maxBufferSize);
        out.textContent=lines.join("\n");
      });
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
},
"declarative-push":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ホーム画面に追加したWebアプリでは、マニフェストの宣言だけでプッシュ通知を受け取れます。"))
   +'<p style="margin:0 0 12px;color:var(--muted);font-size:.93rem">このデモページ自体はホーム画面Webアプリではないため、実際の購読は行いません。現在の環境で <code>window.pushManager</code> が使えるかを確認します。</p>'
   +'<div class="controls"><button class="btn" id="dm-push-check" type="button">'+icon("search")+'現在の環境を調べる</button></div>'
   +'<div class="out" id="dm-push-out">ボタンを押してください。</div>';
  document.getElementById("dm-push-check").addEventListener("click",function(){
    var lines=[];
    lines.push("'pushManager' in window: "+("pushManager" in window));
    lines.push("'serviceWorker' in navigator: "+("serviceWorker" in navigator));
    lines.push("'PushManager' in window: "+("PushManager" in window));
    lines.push("");
    lines.push(ok
      ? "window.pushManager が利用できます。ホーム画面Webアプリとして開いている場合は、Service Workerなしで購読できます。"
      : "この環境では window.pushManager は利用できません。Declarative Web Push は Safari 18.4 以降のホーム画面Webアプリ（iOS / iPadOS、macOSは18.5以降）が対象です。");
    document.getElementById("dm-push-out").textContent=lines.join("\n");
  });
},
"cookie-store":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("Cookieの保存・読み取り・削除がPromiseベースAPIで行えます。"))
   +'<div class="controls"><label class="ctl">値 <input type="text" id="dm-cookie-value" value="dark" size="12"></label>'
   +'<button class="btn" id="dm-cookie-set" type="button"'+(ok?"":" disabled")+'>保存</button>'
   +'<button class="btn ghost" id="dm-cookie-get" type="button"'+(ok?"":" disabled")+'>読み取り</button>'
   +'<button class="btn ghost" id="dm-cookie-delete" type="button"'+(ok?"":" disabled")+'>削除</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">デモ用のCookie（demo-theme）を実際に読み書きします。セキュアコンテキストでない環境ではエラーになる場合があります。</p>'
   +'<div class="out" id="dm-cookie-out">'+(ok?"「保存」→「読み取り」の順に試してください。":"未対応のため実行できません。")+'</div>';
  if(!ok) return;
  var out=document.getElementById("dm-cookie-out");
  function fail(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  document.getElementById("dm-cookie-set").addEventListener("click",function(){
    var v=document.getElementById("dm-cookie-value").value;
    cookieStore.set({name:"demo-theme",value:v,path:"/",expires:Date.now()+3600*1000})
      .then(function(){ out.textContent="cookieStore.set('demo-theme', "+JSON.stringify(v)+") 完了"; },fail);
  });
  document.getElementById("dm-cookie-get").addEventListener("click",function(){
    cookieStore.get("demo-theme").then(function(c){
      out.textContent=c?("cookieStore.get('demo-theme') → value: "+JSON.stringify(c.value)):"cookieStore.get('demo-theme') → null（未保存）";
    },fail);
  });
  document.getElementById("dm-cookie-delete").addEventListener("click",function(){
    cookieStore.delete({name:"demo-theme",path:"/"})
      .then(function(){ out.textContent="cookieStore.delete('demo-theme') 完了"; },fail);
  });
},
"custom-highlight":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("検索キーワードに一致する範囲が、DOMを書き換えずにハイライトされます。"))
   +'<div class="controls"><label class="ctl">キーワード <input type="text" id="dm-hl-kw" value="ブラウザ" size="12"></label>'
   +'<button class="btn" id="dm-hl-run" type="button"'+(ok?"":" disabled")+'>'+icon("paint")+'ハイライト</button>'
   +'<button class="btn ghost" id="dm-hl-clear" type="button"'+(ok?"":" disabled")+'>解除</button></div>'
   +'<div class="dm-highlight-box" id="dm-hl-text">ブラウザの新機能は、ブラウザごとに搭載時期が異なります。このデモではブラウザという言葉を、DOMを書き換えずにハイライトします。</div>'
   +'<div class="out" id="dm-hl-out">'+(ok?"「ハイライト」を押してください。":"未対応のため実行できません。")+'</div>';
  if(!ok) return;
  var box=document.getElementById("dm-hl-text");
  document.getElementById("dm-hl-run").addEventListener("click",function(){
    var kw=document.getElementById("dm-hl-kw").value;
    var out=document.getElementById("dm-hl-out");
    if(!kw){ out.textContent="キーワードを入力してください。"; return; }
    var node=box.firstChild, text=node.textContent, ranges=[], idx=0;
    while((idx=text.indexOf(kw,idx))>=0){
      var r=new Range(); r.setStart(node,idx); r.setEnd(node,idx+kw.length);
      ranges.push(r); idx+=kw.length;
    }
    CSS.highlights.set("dm-demo",new Highlight(...ranges));
    out.textContent="CSS.highlights.set('dm-demo', new Highlight(..."+ranges.length+" ranges))\n::highlight(dm-demo) { background: #fde68a; }";
  });
  document.getElementById("dm-hl-clear").addEventListener("click",function(){
    CSS.highlights.delete("dm-demo");
    document.getElementById("dm-hl-out").textContent="CSS.highlights.delete('dm-demo') 完了";
  });
},
"scheduler-posttask":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("優先度の違うタスクが、user-blocking → user-visible → background の順に実行されます。"))
   +'<div class="controls"><button class="btn" id="dm-sched-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'3つのタスクを投入</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">background → user-visible → user-blocking の順に投入しても、優先度順に実行されることを確認します。</p>'
   +'<div class="out" id="dm-sched-out">'+(ok?"ボタンを押してください。":"未対応のため実行できません。")+'</div>';
  if(!ok) return;
  document.getElementById("dm-sched-run").addEventListener("click",function(){
    var order=[];
    var out=document.getElementById("dm-sched-out");
    out.textContent="投入中…";
    var jobs=["background","user-visible","user-blocking"].map(function(p){
      return scheduler.postTask(function(){ order.push(p); },{priority:p});
    });
    Promise.all(jobs).then(function(){
      out.textContent="投入順: background → user-visible → user-blocking\n実行順: "+order.join(" → ");
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
},
"math-sum-precise":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("浮動小数点の合計が、通常の加算より正確に求まります。"))
   +'<div class="controls"><button class="btn" id="dm-sum-run" type="button"'+(ok?"":" disabled")+'>'+icon("calculator")+'合計を比べる</button></div>'
   +'<div class="out" id="dm-sum-out">'+(ok?"ボタンを押してください。":"未対応のため実行できません。想定: Math.sumPrecise([0.1,0.2,0.3]) は 0.6 を返します。")+'</div>';
  if(!ok) return;
  document.getElementById("dm-sum-run").addEventListener("click",function(){
    var values=[0.1,0.2,0.3];
    var naive=values.reduce(function(a,b){return a+b;},0);
    var big=[1e16,1,-1e16];
    var naiveBig=big.reduce(function(a,b){return a+b;},0);
    document.getElementById("dm-sum-out").textContent=
      "[0.1, 0.2, 0.3]\n  通常の加算:        "+naive+"\n  Math.sumPrecise: "+Math.sumPrecise(values)
      +"\n\n[1e16, 1, -1e16]\n  通常の加算:        "+naiveBig+"  ← 1 が消える\n  Math.sumPrecise: "+Math.sumPrecise(big);
  });
},
"response-bytes":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("Responseの本文がUint8Arrayとして直接取得できます。"))
   +'<div class="controls"><label class="ctl">本文 <input type="text" id="dm-bytes-text" value="hello bytes" size="18"></label>'
   +'<button class="btn" id="dm-bytes-run" type="button"'+(ok?"":" disabled")+'>'+icon("download")+'bytes() で取得</button></div>'
   +'<div class="out" id="dm-bytes-out">'+(ok?"ボタンを押してください。":"未対応のため実行できません。")+'</div>';
  if(!ok) return;
  document.getElementById("dm-bytes-run").addEventListener("click",function(){
    var text=document.getElementById("dm-bytes-text").value;
    var out=document.getElementById("dm-bytes-out");
    new Response(text).bytes().then(function(bytes){
      out.textContent="await new Response("+JSON.stringify(text)+").bytes()"
        +"\n→ Uint8Array("+bytes.length+") ["+Array.from(bytes).join(", ")+"]"
        +"\n16進: "+Array.from(bytes).map(function(b){return b.toString(16).padStart(2,"0");}).join(" ");
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
},
"autocorrect":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("autocorrect=\"off\" の入力欄では、モバイルキーボードの自動修正が無効になります。"))
   +'<div style="display:grid;gap:14px">'
   +'<label class="ctl">autocorrect="on" <input type="text" autocorrect="on" placeholder="通常の入力欄" aria-label="autocorrect on デモ"></label>'
   +'<label class="ctl">autocorrect="off" <input type="text" autocorrect="off" placeholder="コードや固有名詞向け" aria-label="autocorrect off デモ"></label></div>'
   +'<p style="margin:12px 0 0;color:var(--muted);font-size:.93rem">効果は主にモバイルのソフトウェアキーボードで現れます。デスクトップでは見た目の違いはありません。</p>'
   +'<div class="out" id="dm-ac-out"></div>';
  var inputs=el.querySelectorAll("input[autocorrect]");
  document.getElementById("dm-ac-out").textContent=
    Array.from(inputs).map(function(i){
      return "autocorrect="+JSON.stringify(i.getAttribute("autocorrect"))
        +" / input.autocorrect = "+JSON.stringify(i.autocorrect);
    }).join("\n")
    +(ok?"":"\n※ 未対応のため autocorrect プロパティは undefined です。");
},
"close-watcher":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("パネル表示中にEscキーや戻る操作をすると、closeイベントで閉じられます。"))
   +'<div class="controls"><button class="btn" id="dm-cw-open" type="button"'+(ok?"":" disabled")+'>'+icon("message")+'パネルを開く</button></div>'
   +'<div class="dm-panel" id="dm-cw-panel" hidden><strong>CloseWatcherパネル</strong><p style="margin:8px 0 0;color:var(--muted)">Escキー（または戻る操作）で閉じてみてください。</p></div>'
   +'<div class="out" id="dm-cw-out">'+(ok?"「パネルを開く」を押してください。":"未対応のため実行できません。")+'</div>';
  if(!ok) return;
  var panel=document.getElementById("dm-cw-panel"), out=document.getElementById("dm-cw-out"), watcher=null;
  document.getElementById("dm-cw-open").addEventListener("click",function(){
    panel.hidden=false;
    watcher=new CloseWatcher();
    watcher.onclose=function(){
      panel.hidden=true;
      out.textContent="close イベントでパネルを閉じました。";
    };
    watcher.oncancel=function(){
      out.textContent="cancel イベントが発火しました（閉じる要求を止めることもできます）。";
    };
    out.textContent="パネルを開きました。Escキーを押してみてください。";
  });
},
"document-pip":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("タイマーが、常に手前に表示される小さなウィンドウに表示されます。"))
   +'<div class="controls"><button class="btn" id="dm-pip-open" type="button"'+(ok?"":" disabled")+'>'+icon("frame")+'PiPウィンドウを開く</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">ユーザー操作が必要です。開いたウィンドウには、このページのDOM要素（タイマー）を移動して表示します。</p>'
   +'<div class="out" id="dm-pip-out">'+(ok?"ボタンを押してください。":"未対応のため実行できません。")+'</div>';
  if(!ok) return;
  document.getElementById("dm-pip-open").addEventListener("click",function(){
    var out=document.getElementById("dm-pip-out");
    out.textContent="documentPictureInPicture.requestWindow() を実行中…";
    documentPictureInPicture.requestWindow({width:320,height:200}).then(function(pip){
      var doc=pip.document;
      doc.body.style.cssText="margin:0;font-family:sans-serif;display:grid;place-items:center;height:100vh;background:#10161f;color:#fff";
      var timer=doc.createElement("div");
      timer.style.cssText="font-size:2.4rem;font-weight:900;font-family:monospace";
      doc.body.appendChild(timer);
      var start=Date.now();
      function tick(){
        var s=Math.floor((Date.now()-start)/1000);
        timer.textContent=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
      }
      tick();
      var iv=setInterval(tick,500);
      pip.addEventListener("pagehide",function(){
        clearInterval(iv);
        out.textContent="PiPウィンドウが閉じられました。";
      });
      out.textContent="PiPウィンドウを開きました。タイマーが手前に表示されています。";
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
},
"align-content":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ブロック要素の中で、テキストが上下中央に配置されます。"))
   +'<div class="controls"><button class="btn" id="ac-toggle" type="button">'+icon("swap")+'align-content: center を切り替え</button></div>'
   +'<div class="dm24-box" id="ac-box"><div><b>上下中央のテキスト</b><br><span style="color:var(--muted)">FlexboxもGridも使っていません</span></div></div>'
   +'<div class="out" id="ac-out">align-content: normal</div>';
  var box=document.getElementById("ac-box"),out=document.getElementById("ac-out"),on=false;
  document.getElementById("ac-toggle").addEventListener("click",function(){
    on=!on; box.style.alignContent=on?"center":"normal";
    out.textContent="align-content: "+(on?"center":"normal");
  });
},
"light-dark":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("カラースキームを切り替えると、カードの背景と文字色が light-dark() の指定どおりに変わります。"))
   +'<div class="controls"><button class="btn" id="ld-toggle" type="button">'+icon("half")+'カラースキームを切り替え</button></div>'
   +'<div class="dm24-ld" id="ld-card"><b>light-dark() のカード</b><p style="margin:6px 0 0">background: light-dark(#ffffff, #16202e)</p></div>'
   +'<div class="out" id="ld-out">color-scheme: light</div>';
  var card=document.getElementById("ld-card"),out=document.getElementById("ld-out"),dark=false;
  document.getElementById("ld-toggle").addEventListener("click",function(){
    dark=!dark; card.style.colorScheme=dark?"dark":"light";
    out.textContent="color-scheme: "+(dark?"dark":"light");
  });
},
"stepped-functions":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("スライダーの値が round(値, 50px) で50px単位に丸められ、バーの幅が段階的に変わります。"))
   +'<div class="controls"><label class="ctl">元の値 <input type="range" id="sf-range" min="0" max="420" value="137"></label><span id="sf-val">137px</span></div>'
   +'<div class="dm24-track"><div class="dm24-bar" id="sf-bar"></div></div>'
   +'<div class="out" id="sf-out"></div>';
  var r=document.getElementById("sf-range"),bar=document.getElementById("sf-bar");
  function upd(){
    bar.style.width="round("+r.value+"px, 50px)";
    document.getElementById("sf-val").textContent=r.value+"px";
    document.getElementById("sf-out").textContent="width: round("+r.value+"px, 50px) → 実際の幅 "+bar.offsetWidth+"px / mod("+r.value+"px, 50px) の余りは "+(r.value%50)+"px";
  }
  r.addEventListener("input",upd); upd();
}
};