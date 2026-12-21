var DEMOS_C = {"stretch-size":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("width: stretch の箱は、マージンを保ったまま残り幅いっぱいに広がります。"))
   +'<div class="controls"><span class="ctl">width:</span>'
   +'<button class="btn ghost" type="button" data-st="stretch" aria-pressed="true">stretch</button>'
   +'<button class="btn ghost" type="button" data-st="100%" aria-pressed="false">100%（比較）</button></div>'
   +'<div class="dm-panel" style="padding:0;overflow:hidden"><div id="st-box" style="width:stretch;margin:16px;background:linear-gradient(90deg,#2f6fed,#0b7285);color:#fff;font-weight:900;border-radius:10px;padding:18px">margin: 16px の箱</div></div>'
   +'<div class="out" id="st-out"></div>';
  var box=document.getElementById("st-box");
  function render(v){
    box.style.width=v;
    document.getElementById("st-out").textContent="width: "+v+"; margin: 16px;"
      +"\n箱の幅: "+Math.round(box.getBoundingClientRect().width)+"px"
      +(v==="100%"?"\n※ 100% ではマージンの分だけ右にはみ出します。":"");
  }
  el.querySelectorAll("[data-st]").forEach(function(b){
    b.addEventListener("click",function(){
      el.querySelectorAll("[data-st]").forEach(function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true"); render(b.dataset.st);
    });
  });
  render("stretch");
},
"open-pseudo":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("details を開くと、:open によって背景と見出しのスタイルが変わります。"))
   +'<style>.dm-promo-open{border:1px solid var(--line);border-radius:12px;background:var(--panel);padding:14px 18px}'
   +'.dm-promo-open:open{background:var(--panel2);border-color:var(--accent)}'
   +'.dm-promo-open:open>summary{font-weight:900;color:var(--accent)}</style>'
   +'<details class="dm-promo-open" id="op-details"><summary>開閉してみてください</summary>'
   +'<p style="margin:10px 0 0;color:var(--muted)">details:open にマッチしている間だけ、この背景と見出しのスタイルが適用されます。</p></details>'
   +'<div class="out" id="op-out">details:open { … }</div>';
  var details=document.getElementById("op-details");
  details.addEventListener("toggle",function(){
    document.getElementById("op-out").textContent="details.open = "+details.open
      +" / matches(':open') = "+(ok?details.matches(":open"):"（未対応）");
  });
},
"intl-locale-info":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ロケールで使えるカレンダー・照合順序・時間帯などが出力されます。"))
   +'<div class="controls"><label class="ctl">ロケール <select id="il-locale"><option>ja-JP</option><option>en-US</option><option>ar-EG</option><option>de-DE</option></select></label>'
   +'<button class="btn" id="il-run" type="button"'+(ok?"":" disabled")+'>'+icon("globe")+'情報を取得する</button></div>'
   +'<div class="out" id="il-out">new Intl.Locale("ja-JP").getCalendars()</div>';
  function run(){
    var out=document.getElementById("il-out");
    try{
      var locale=new Intl.Locale(document.getElementById("il-locale").value);
      function list(name,fn){
        try{ return name+": "+JSON.stringify(fn.call(locale)); }
        catch(e){ return name+": 取得できません（"+e.name+"）"; }
      }
      out.textContent=[
        list("getCalendars()",locale.getCalendars),
        list("getCollations()",locale.getCollations),
        list("getHourCycles()",locale.getHourCycles),
        list("getNumberingSystems()",locale.getNumberingSystems),
        list("getTimeZones()",locale.getTimeZones)
      ].join("\n");
    }catch(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  }
  document.getElementById("il-run").addEventListener("click",run);
  if(ok) run();
},
"digital-credentials":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("対応ブラウザでは DigitalCredential が存在し、credentials.get() でウォレットアプリへ提示要求を送れます。"))
   +'<div class="controls"><button class="btn" id="dc-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'提示要求を試す</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">実際のウォレットやプロトコルが用意されていないため、要求はエラーで返るのが正常です。APIの入口が存在し、要求がブラウザに渡ることを確認します。</p>'
   +'<div class="out" id="dc-out">'+(ok?"DigitalCredential が存在します。「提示要求を試す」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("dc-run").addEventListener("click",function(){
    var out=document.getElementById("dc-out");
    out.textContent="要求を送信中…";
    navigator.credentials.get({digital:{requests:[{protocol:"openid4vp-v1-unsigned",data:{}}]}})
      .then(function(cred){ out.textContent="応答を受け取りました: "+(cred&&cred.type?cred.type:typeof cred); })
      .catch(function(e){ out.textContent="エラーで返りました（想定内）: "+e.name+": "+e.message; });
  });
},
"explicit-resource-management":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("DisposableStack に登録した後片付けが、登録と逆順に実行されます。"))
   +'<div class="controls"><button class="btn" id="erm-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'DisposableStack を実行</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">using 宣言そのものは構文のためこのページでは直接書けません。同じ仕組みの DisposableStack / Symbol.dispose で解放順序を確認します。</p>'
   +'<div class="out" id="erm-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("erm-run").addEventListener("click",function(){
    var log=[];
    var stack=new DisposableStack();
    stack.defer(function(){ log.push("3. 最後に登録した defer が最初に実行"); });
    var res={name:"ファイルハンドル",[Symbol.dispose]:function(){ log.push("2. Symbol.dispose が呼ばれる"); }};
    stack.use(res);
    stack.adopt("接続",function(v){ log.push("1. adopt した「"+v+"」の解放"); });
    log.push("スコープ内: リソースを使用中");
    stack.dispose();
    log.push("スコープ終了: すべて解放済み");
    document.getElementById("erm-out").textContent=log.join("\n");
  });
},
"import-defer":function(el,ok){
  el.innerHTML=unsupportedNote("Safari 27.3 では import defer で、モジュールを読み込んでも評価を初回アクセスまで遅らせられます。")
   +'<div class="controls"><button class="btn" id="idf-run" type="button">'+icon("play")+'通常の動的 import と比較</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">import defer はモジュール構文のため、このページ（クラシックスクリプト）では直接書けません。代わりに、副作用のあるモジュールを動的 import すると評価が即座に走る様子を確認します。import defer ではこの評価が初回プロパティアクセスまで遅れます。</p>'
   +'<div class="out" id="idf-out">「比較」を押してください。</div>';
  document.getElementById("idf-run").addEventListener("click",function(){
    var out=document.getElementById("idf-out");
    window.__idfEvaluated=false;
    var src="window.__idfEvaluated=true; export const value=42;";
    var url=URL.createObjectURL(new Blob([src],{type:"text/javascript"}));
    out.textContent="import() 実行前: 評価済み = "+window.__idfEvaluated;
    import(url).then(function(ns){
      out.textContent+="\nimport() 解決後: 評価済み = "+window.__idfEvaluated+"（読み込みと同時に評価される）"
        +"\nns.value = "+ns.value
        +"\nimport defer の場合: 読み込みだけ済ませ、評価は ns.value への初回アクセス時まで遅れる";
      URL.revokeObjectURL(url);
    }).catch(function(e){ out.textContent+="\nエラー: "+e.message; });
  });
},
"indexeddb-getallrecords":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("getAllRecords({direction:'prev'}) で、キー・主キー・値を1回で逆順取得できます。"))
   +'<div class="controls"><button class="btn" id="idb-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'書き込んで getAllRecords()</button></div>'
   +'<div class="out" id="idb-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("idb-run").addEventListener("click",function(){
    var out=document.getElementById("idb-out");
    var req=indexedDB.open("baseline-lab-demo",1);
    req.onupgradeneeded=function(){
      var store=req.result.createObjectStore("items",{keyPath:"id"});
      store.createIndex("byScore","score");
    };
    req.onerror=function(){ out.textContent="エラー: "+req.error.message; };
    req.onsuccess=function(){
      var db=req.result;
      var tx=db.transaction("items","readwrite");
      var store=tx.objectStore("items");
      store.clear();
      [{id:1,name:"りんご",score:30},{id:2,name:"みかん",score:90},{id:3,name:"ぶどう",score:60}]
        .forEach(function(r){ store.put(r); });
      tx.oncomplete=function(){
        var idx=db.transaction("items").objectStore("items").index("byScore");
        var getReq=idx.getAllRecords({direction:"prev"});
        getReq.onsuccess=function(){
          var lines=getReq.result.map(function(rec){
            return "key="+rec.key+" primaryKey="+rec.primaryKey+" value="+JSON.stringify(rec.value);
          });
          out.textContent="getAllRecords({direction:'prev'}) の結果（score降順）:\n"+lines.join("\n");
          db.close();
        };
        getReq.onerror=function(){ out.textContent="エラー: "+getReq.error.message; };
      };
    };
  });
},
"wasm-jspi":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("Wasmから非同期JS関数を同期的に呼び、結果 43 が返ります。"))
   +'<div class="controls"><button class="btn" id="jspi-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'JSPI で実行</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">小さなWasmモジュールが、import した非同期JS関数 sleep(42) を同期呼び出しします。JS側は300ms待ってから 43 を返します。</p>'
   +'<div class="out" id="jspi-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("jspi-run").addEventListener("click",function(){
    var out=document.getElementById("jspi-out");
    var bytes=new Uint8Array([0,97,115,109,1,0,0,0,1,10,2,96,1,127,1,127,96,0,1,127,2,13,1,3,101,110,118,5,115,108,101,101,112,0,0,3,2,1,1,7,7,1,3,114,117,110,0,1,10,9,1,7,0,65,42,16,0,11]);
    var sleep=new WebAssembly.Suspending(function(ms){
      return new Promise(function(resolve){ setTimeout(function(){ resolve(ms+1); },300); });
    });
    out.textContent="実行中…（Wasmは sleep の完了まで中断しています）";
    WebAssembly.instantiate(bytes,{env:{sleep:sleep}}).then(function(result){
      var run=WebAssembly.promising(result.instance.exports.run);
      return run();
    }).then(function(v){
      out.textContent="結果: "+v+"\nWasm側は同期コードのまま、非同期JSの完了を待てました。";
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
},
"wasm-memory64":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("address:'i64' のメモリを作成し、BigInt で grow できます。"))
   +'<div class="controls"><button class="btn" id="m64-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'64bitメモリを作成</button></div>'
   +'<div class="out" id="m64-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("m64-run").addEventListener("click",function(){
    var out=document.getElementById("m64-out");
    try{
      var mem=new WebAssembly.Memory({address:"i64",initial:1n,maximum:4n});
      var before=mem.buffer.byteLength;
      mem.grow(1n);
      out.textContent="作成成功: 初期 "+before+" bytes → grow(1n) 後 "+mem.buffer.byteLength+" bytes"
        +"\nアドレス型 i64 では、4GiBを超えるメモリを扱えます（上限は実装依存）。";
    }catch(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  });
},
"wasm-relaxed-simd":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("f32x4.relaxed_madd を含むモジュールが検証・インスタンス化できます。"))
   +'<div class="controls"><button class="btn" id="rsimd-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'モジュールを検証</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">JSから v128 値は直接渡せないため、relaxed SIMD命令を含むモジュールの検証とインスタンス化で対応を確認します。</p>'
   +'<div class="out" id="rsimd-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("rsimd-run").addEventListener("click",function(){
    var out=document.getElementById("rsimd-out");
    var bytes=new Uint8Array([0,97,115,109,1,0,0,0,1,8,1,96,3,123,123,123,1,123,3,2,1,0,7,5,1,1,102,0,0,10,13,1,11,0,32,0,32,1,32,2,253,128,2,11]);
    out.textContent="WebAssembly.validate: "+WebAssembly.validate(bytes);
    WebAssembly.instantiate(bytes,{}).then(function(result){
      out.textContent+="\nインスタンス化成功。exports: "+Object.keys(result.instance.exports).join(", ")
        +"\nrelaxed_madd はハードウェアのFMA有無で結果の丸めが変わり得る代わりに高速です。";
    }).catch(function(e){ out.textContent+="\nエラー: "+e.name+": "+e.message; });
  });
},
"threaded-animations":function(el,ok){
  el.innerHTML=unsupportedNote("Safari 27.3 では、メインスレッドが塞がれていても加速アニメーションが滑らかに動き続けます。")
   +'<div class="controls"><button class="btn" id="tha-block" type="button">'+icon("play")+'メインスレッドを800ms塞ぐ</button></div>'
   +'<div style="position:relative;height:90px;border:1px solid var(--line);border-radius:12px;overflow:hidden">'
   +'<div id="tha-dot" style="position:absolute;left:12px;top:32px;width:26px;height:26px;border-radius:50%;background:var(--accent)"></div></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">offset-path と playbackRate: 2 のアニメーションです。Safari 27.3 の Threaded Animations では、こうしたアニメーションもUIプロセス側で計算され、メインスレッドの詰まりに影響されません。検出APIがないため、このページでは対応判定を保守的に「未対応」と表示しています。</p>'
   +'<div class="out" id="tha-out">ボタンを押して、アニメーションが止まるかどうか観察してください。</div>';
  var dot=document.getElementById("tha-dot");
  var anim=dot.animate([
    {offsetPath:"path('M 0 0 C 80 -28, 160 28, 240 0')",offsetDistance:"0%"},
    {offsetPath:"path('M 0 0 C 80 -28, 160 28, 240 0')",offsetDistance:"100%"}
  ],{duration:1600,iterations:Infinity,direction:"alternate",easing:"ease-in-out"});
  anim.playbackRate=2;
  document.getElementById("tha-block").addEventListener("click",function(){
    var out=document.getElementById("tha-out");
    out.textContent="メインスレッドを800ms塞ぎます…";
    setTimeout(function(){
      var end=Date.now()+800;
      while(Date.now()<end){}
      out.textContent="解放しました。塞いでいる間も丸が動き続けていれば、スレッド化されたアニメーションです。";
    },30);
  });
},
"prompt-api":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("LanguageModel.availability() が利用可否を返し、端末内モデルで応答を生成できます。"))
   +'<div class="controls"><label class="ctl">プロンプト <input type="text" id="pa-input" value="ブラウザの新機能を一言で紹介して" size="28"></label>'
   +'<button class="btn" id="pa-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'実行</button></div>'
   +'<div class="out" id="pa-out">'+(ok?"「実行」を押してください。モデルのダウンロードが必要な場合があります。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("pa-run").addEventListener("click",function(){
    var out=document.getElementById("pa-out");
    out.textContent="availability() を確認中…";
    LanguageModel.availability().then(function(state){
      out.textContent="availability: "+state;
      if(state==="unavailable") return null;
      return LanguageModel.create();
    }).then(function(session){
      if(!session) return;
      out.textContent+="\nセッション作成完了。生成中…";
      return session["prompt"](document.getElementById("pa-input").value).then(function(text){
        out.textContent+="\n応答: "+text;
        session.destroy();
      });
    }).catch(function(e){ out.textContent+="\nエラー: "+e.name+": "+e.message; });
  });
},
"webrtc-encoded-transform":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("RTCRtpScriptTransform を生成し、Worker側でフレームを加工できます。"))
   +'<div class="controls"><button class="btn" id="ert-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'Transform を生成</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">カメラや通話相手なしで、Workerと結び付いた RTCRtpScriptTransform の生成だけを確認します。実通話では sender.transform / receiver.transform に設定します。</p>'
   +'<div class="out" id="ert-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("ert-run").addEventListener("click",function(){
    var out=document.getElementById("ert-out");
    try{
      var workerSrc="onrtctransform=function(event){"
        +"var transformer=event.transformer;"
        +"transformer.readable.pipeTo(transformer.writable);"
        +"};";
      var worker=new Worker(URL.createObjectURL(new Blob([workerSrc],{type:"text/javascript"})));
      var transform=new RTCRtpScriptTransform(worker,{});
      out.textContent="RTCRtpScriptTransform の生成に成功しました。"
        +"\n実通話では RTCRtpSender.transform / RTCRtpReceiver.transform に設定し、"
        +"Worker側の readable / writable でエンコード済みフレームを加工します。";
      worker.terminate();
    }catch(e){ out.textContent="エラー: "+e.name+": "+e.message; }
  });
},
"webauthn-signal":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("PublicKeyCredential.signalAllAcceptedCredentials などで、パスキーの状態をブラウザ／認証器へ通知できます。"))
   +'<div class="controls"><button class="btn" id="was-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'ダミーIDで呼び出す</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">注意: signalAllAcceptedCredentials に不完全な一覧を渡すと、実在のパスキーが非表示になることがあります。認証済みユーザーについて完全な一覧が用意できる場合だけ使ってください。ここではダミーIDで呼び出し、エラーで返ることを確認します。</p>'
   +'<div class="out" id="was-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("was-run").addEventListener("click",function(){
    var out=document.getElementById("was-out");
    out.textContent="呼び出し中…";
    PublicKeyCredential.signalCurrentUserDetails({
      rpId:location.hostname||"example.com",
      userId:"ZHVtbXk",
      name:"demo@example.com",
      displayName:"Demo"
    }).then(function(){
      out.textContent="完了しました（ダミーIDのため、実際の反映はありません）。";
    }).catch(function(e){
      out.textContent="エラーで返りました（想定内）: "+e.name+": "+e.message;
    });
  });
},
"filesystem-observer":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("OPFSのファイル変更を FileSystemObserver が通知します。"))
   +'<div class="controls"><button class="btn" id="fso-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'監視して書き込む</button></div>'
   +'<div class="out" id="fso-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("fso-run").addEventListener("click",function(){
    var out=document.getElementById("fso-out");
    out.textContent="準備中…";
    navigator.storage.getDirectory().then(function(root){
      return root.getFileHandle("baseline-lab-observe.txt",{create:true}).then(function(handle){
        var records=[];
        var observer=new FileSystemObserver(function(list){
          list.forEach(function(r){ records.push(r.type); });
          out.textContent="変更通知: "+records.join(", ");
          observer.disconnect();
        });
        return observer.observe(handle).then(function(){
          return handle.createWritable();
        }).then(function(writable){
          return writable.write("hello "+Date.now()).then(function(){ return writable.close(); });
        }).then(function(){
          out.textContent="書き込み完了。変更通知を待っています…";
          setTimeout(function(){
            if(!records.length) out.textContent="書き込みは完了しましたが、通知はまだ届いていません。";
          },1500);
        });
      });
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
},
"compression-dictionary":function(el,ok){
  el.innerHTML=unsupportedNote("対応ブラウザとサーバーでは、辞書を使って dcb / dcz 圧縮された応答が返ります。")
   +'<div class="controls"><button class="btn" id="cdt-run" type="button">'+icon("play")+'このページの応答ヘッダーを見る</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">トランスポート層の機能で、JSから Accept-Encoding は読み取れません。このページ自体を取得し、実際に使われた Content-Encoding を確認します（通常は gzip / br です）。</p>'
   +'<div class="out" id="cdt-out">「実行」を押してください。</div>';
  document.getElementById("cdt-run").addEventListener("click",function(){
    var out=document.getElementById("cdt-out");
    out.textContent="取得中…";
    fetch(location.pathname+location.search,{cache:"no-store"}).then(function(res){
      out.textContent="Content-Encoding: "+(res.headers.get("content-encoding")||"(なし)")
        +"\n辞書圧縮が使われていれば dcb / dcz と表示されます。"
        +"\n流れ: サーバーが Use-As-Dictionary で辞書を指定 → ブラウザが Available-Dictionary で保持を通知 → Accept-Encoding: dcb, dcz で要求 → 辞書差分で圧縮された応答。";
    }).catch(function(e){ out.textContent="エラー: "+e.message; });
  });
},
"zstd-encoding":function(el,ok){
  el.innerHTML=unsupportedNote("対応ブラウザでは Accept-Encoding に zstd が含まれ、サーバーが Content-Encoding: zstd で返せます。")
   +'<div class="controls"><button class="btn" id="zstd-run" type="button">'+icon("play")+'このページの応答ヘッダーを見る</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">トランスポート層の機能で、JSから直接は検出できません。このページ自体を取得し、実際に使われた Content-Encoding を確認します。</p>'
   +'<div class="out" id="zstd-out">「実行」を押してください。</div>';
  document.getElementById("zstd-run").addEventListener("click",function(){
    var out=document.getElementById("zstd-out");
    out.textContent="取得中…";
    fetch(location.pathname+location.search,{cache:"no-store"}).then(function(res){
      out.textContent="Content-Encoding: "+(res.headers.get("content-encoding")||"(なし)")
        +"\nzstd が使われていれば zstd と表示されます。gzip より高速で、brotli に近い圧縮率が得られます。";
    }).catch(function(e){ out.textContent="エラー: "+e.message; });
  });
},
"jpeg-xl":function(el,ok){
  el.innerHTML='<div class="controls"><button class="btn" id="jxl-run" type="button">'+icon("play")+'1×1のJPEG XLを読み込む</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">同期的な検出APIがないため、実際に小さなJPEG XL画像を読み込んで判定します（バッジは保守的に「未対応」表示です）。</p>'
   +'<div class="out" id="jxl-out">「実行」を押してください。</div>';
  document.getElementById("jxl-run").addEventListener("click",function(){
    var out=document.getElementById("jxl-out");
    var img=new Image();
    img.onload=function(){
      out.textContent="読み込み成功: "+img.naturalWidth+"×"+img.naturalHeight
        +"\nこのブラウザは JPEG XL をデコードできます。";
    };
    img.onerror=function(){
      out.textContent="読み込み失敗: このブラウザは JPEG XL をデコードできません。"
        +"\n<picture> のフォールバック（AVIF / JPEG）が必要です。";
    };
    img.src="data:image/jxl;base64,/woIELASCAgQAFwASxLFgkWAHL0xqnCBCV0qDp901Te/5QM=";
  });
},
"text-overflow-string":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("省略記号の代わりに、指定した文字列（例: —）が表示されます。"))
   +'<div class="controls"><label class="ctl">幅 <input type="range" id="tos-width" min="90" max="340" value="200"> <span class="mono" id="tos-width-v">200px</span></label>'
   +'<label class="ctl">マーカー <select id="tos-marker"><option value="ellipsis">ellipsis（従来）</option><option value="&quot;…&quot;">"…"</option><option value="&quot; —&quot;" selected>" —"</option><option value="&quot; (more)&quot;">" (more)"</option></select></label></div>'
   +'<div id="tos-box" style="white-space:nowrap;overflow:hidden;border:1px solid var(--line);border-radius:10px;padding:10px 12px">ブラウザの新機能を、実際に動くデモで確認できるサイトです</div>'
   +'<div class="out" id="tos-out"></div>';
  var box=document.getElementById("tos-box");
  function render(){
    var w=document.getElementById("tos-width").value;
    var m=document.getElementById("tos-marker").value;
    document.getElementById("tos-width-v").textContent=w+"px";
    box.style.width=w+"px";
    box.style.textOverflow="ellipsis";
    box.style.textOverflow=m;
    document.getElementById("tos-out").textContent="text-overflow: "+m
      +(ok?"":"\n（未対応ブラウザでは ellipsis にフォールバックします）");
  }
  document.getElementById("tos-width").addEventListener("input",render);
  document.getElementById("tos-marker").addEventListener("change",render);
  render();
},
"scrollend":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("スクロールが完全に止まった時点で scrollend が1回だけ発火します。"))
   +'<div id="se-box" style="height:150px;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:10px 14px">'
   +'<p>このボックスをスクロールしてください。</p><p>慣性スクロールやスナップが落ち着くまで、scrollend は発火しません。</p>'
   +'<p>scroll イベントは何度も発火しますが、scrollend は最後に1回だけです。</p>'
   +'<p>位置が変わらなかった場合は発火しません。</p><p>末尾までスクロールしてみてください。</p>'
   +'<p>もう少しで終わりです。</p><p>ここが最後の段落です。</p></div>'
   +'<div class="out" id="se-out">scroll: 0 回 / scrollend: 0 回</div>';
  var box=document.getElementById("se-box");
  var scrolls=0, ends=0;
  function show(last){
    document.getElementById("se-out").textContent="scroll: "+scrolls+" 回 / scrollend: "+ends+" 回"
      +(last?"\n直近の scrollend 時点の scrollTop: "+Math.round(box.scrollTop)+"px":"")
      +(ok?"":"\n（未対応ブラウザでは scrollend は発火しません）");
  }
  box.addEventListener("scroll",function(){ scrolls++; show(false); });
  box.addEventListener("scrollend",function(){ ends++; show(true); });
},
"scheduler-yield":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("scheduler.yield() で、優先度を保ったままメインスレッドへ制御を返せます。"))
   +'<div class="controls"><button class="btn" id="sy-run" type="button">'+icon("play")+'重い処理を分割実行</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">約2億回の加算を、yield（未対応時は setTimeout）で分割しながら実行します。実行中もページが操作できることを確認してください。</p>'
   +'<div class="out" id="sy-out">「実行」を押してください。</div>';
  document.getElementById("sy-run").addEventListener("click",function(){
    var out=document.getElementById("sy-out");
    var total=0, chunk=0;
    var start=performance.now();
    function step(){
      var end=chunk+20000000;
      for(var i=chunk;i<end;i++){ total+=i%7; }
      chunk=end;
      out.textContent="進行中: "+Math.round(chunk/200000000*100)+"%（"+(ok?"scheduler.yield":"setTimeout フォールバック")+"）";
      if(chunk<200000000){
        if(ok){ scheduler.yield().then(step); }
        else{ setTimeout(step,0); }
      }else{
        out.textContent="完了: 合計 "+total+" / "+Math.round(performance.now()-start)+"ms"
          +"\n分割の合間に描画や入力処理が割り込めるため、INPの悪化を防げます。";
      }
    }
    step();
  });
},
"calc-typed-arithmetic":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("calc(240px / 1px) が数値 240 になり、別の単位へ付け替えられます。"))
   +'<div class="controls"><label class="ctl">基準の長さ <input type="range" id="cta-len" min="60" max="360" value="240"> <span class="mono" id="cta-len-v">240px</span></label></div>'
   +'<div id="cta-bar" style="height:22px;border-radius:8px;background:var(--accent)"></div>'
   +'<div class="out" id="cta-out"></div>';
  var bar=document.getElementById("cta-bar");
  function render(){
    var len=document.getElementById("cta-len").value;
    document.getElementById("cta-len-v").textContent=len+"px";
    bar.style.width="calc("+len+"px / 1px * 1px)";
    var w=getComputedStyle(bar).width;
    document.getElementById("cta-out").textContent="width: calc("+len+"px / 1px * 1px) → 計算結果 "+w
      +(ok?"\n長さ÷長さで単位のない数値になり、1pxを掛けて長さに戻しています。同じ要領で 1deg や 1rem へも付け替えられます。"
          :"\n（未対応ブラウザではこの宣言は無効になります）");
  }
  document.getElementById("cta-len").addEventListener("input",render);
  render();
},
"webhid":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("navigator.hid から、許可済みHIDデバイスの一覧と選択ダイアログを使えます。"))
   +'<div class="controls"><button class="btn" id="hid-list" type="button"'+(ok?"":" disabled")+'>'+icon("list")+'許可済みデバイス</button>'
   +'<button class="btn" id="hid-req" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'デバイスを選択</button></div>'
   +'<div class="out" id="hid-out">'+(ok?"ボタンを押してください。選択ダイアログはユーザー操作でのみ開きます。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  var out=document.getElementById("hid-out");
  document.getElementById("hid-list").addEventListener("click",function(){
    navigator.hid.getDevices().then(function(devices){
      out.textContent=devices.length
        ? devices.map(function(d){ return d.productName||"(名前なし)"; }).join("\n")
        : "許可済みのデバイスはありません。";
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
  document.getElementById("hid-req").addEventListener("click",function(){
    navigator.hid.requestDevice({filters:[]}).then(function(devices){
      out.textContent=devices.length
        ? "選択: "+devices.map(function(d){ return d.productName||"(名前なし)"; }).join(", ")
        : "選択されませんでした。";
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
},
"web-serial":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("navigator.serial から、許可済みシリアルポートの一覧と選択ダイアログを使えます。"))
   +'<div class="controls"><button class="btn" id="ser-list" type="button"'+(ok?"":" disabled")+'>'+icon("list")+'許可済みポート</button>'
   +'<button class="btn" id="ser-req" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'ポートを選択</button></div>'
   +'<div class="out" id="ser-out">'+(ok?"ボタンを押してください。選択ダイアログはユーザー操作でのみ開きます。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  var out=document.getElementById("ser-out");
  document.getElementById("ser-list").addEventListener("click",function(){
    navigator.serial.getPorts().then(function(ports){
      out.textContent="許可済みポート: "+ports.length+" 件";
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
  document.getElementById("ser-req").addEventListener("click",function(){
    navigator.serial.requestPort().then(function(port){
      var info=port.getInfo();
      out.textContent="選択しました。USB vendorId: "+(info.usbVendorId||"-")+" / productId: "+(info.usbProductId||"-")
        +"\n開く場合は port.open({baudRate:115200}) のようにします（ここでは開きません）。";
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
},
"sw-es-modules":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("register(url, {type:'module'}) で、import を使うService Workerを登録できます。"))
   +'<div class="controls"><button class="btn" id="swm-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'module として登録を試す</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">Service Workerは同一オリジンの実ファイルが必要なため、このページからは登録を完了できません。存在しないファイルへの登録を試み、エラー内容で確認します。module対応自体の検出APIはないため、判定はService Worker対応の有無です。</p>'
   +'<div class="out" id="swm-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("swm-run").addEventListener("click",function(){
    var out=document.getElementById("swm-out");
    out.textContent="登録を試行中…";
    navigator.serviceWorker.register("sw-module-demo.js",{type:"module"}).then(function(reg){
      out.textContent="登録できました: scope="+reg.scope;
    }).catch(function(e){
      out.textContent="エラーで返りました（想定内）: "+e.name+": "+e.message
        +"\n実ファイルを用意すれば、type:'module' で import を使うService Workerを登録できます。";
    });
  });
},
"css-module-scripts":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("import sheet from './x.css' with {type:'css'} で、CSSをスタイルシートとして読み込めます。"))
   +'<div class="controls"><button class="btn" id="cms-run" type="button">'+icon("play")+'CSSモジュールを読み込む</button></div>'
   +'<div id="cms-box" style="border:1px solid var(--line);border-radius:12px;padding:14px">このボックスに、CSSモジュール経由のスタイルを適用します。</div>'
   +'<div class="out" id="cms-out">「実行」を押してください。</div>';
  document.getElementById("cms-run").addEventListener("click",function(){
    var out=document.getElementById("cms-out");
    var css="#cms-box{background:var(--accent);color:#fff;font-weight:700}";
    var url=URL.createObjectURL(new Blob([css],{type:"text/css"}));
    import(url,{with:{type:"css"}}).then(function(ns){
      document.adoptedStyleSheets=[...document.adoptedStyleSheets,ns.default];
      out.textContent="CSSモジュールの読み込みと adoptedStyleSheets への追加に成功しました。";
    }).catch(function(e){
      out.textContent="エラー: "+e.name+": "+e.message
        +"\nこのブラウザでは CSS Module Scripts が使えません。";
    });
  });
},
"multiple-importmaps":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("複数の importmap が文書順にマージされ、後続マップは新しい指定子だけを追加できます。"))
   +'<div class="controls"><button class="btn" id="mim-run" type="button">'+icon("play")+'importmap 対応を確認</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">このページ自体のモジュール解決に影響するため、実際に2つ目のimportmapは挿入しません。マージの規則は下のコード例を参照してください。</p>'
   +'<div class="out" id="mim-out">「実行」を押してください。</div>';
  document.getElementById("mim-run").addEventListener("click",function(){
    var supported=typeof HTMLScriptElement!=="undefined"
      && typeof HTMLScriptElement.supports==="function"
      && HTMLScriptElement.supports("importmap");
    document.getElementById("mim-out").textContent=
      "HTMLScriptElement.supports('importmap'): "+supported
      +"\n複数マージ自体の検出APIはないため、判定はimportmap対応の有無です。"
      +"\n規則: 後続マップは新しい指定子だけ追加でき、既にマップ済み・解決済みの指定子は先行マップが優先されます。";
  });
},
"regexp-buffer-assertions":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("\\A は入力全体の先頭、\\z は末尾にだけマッチし、m フラグの影響を受けません。"))
   +'<div class="controls"><button class="btn" id="rba-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'^ と \\A を比べる</button></div>'
   +'<div class="out" id="rba-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("rba-run").addEventListener("click",function(){
    var text="abc\nabc\nabc";
    var caret=text.match(new RegExp("^abc","gm"));
    var buffer=text.match(new RegExp("\\\\Aabc","gmu"));
    var end=text.match(new RegExp("abc\\\\z","gmu"));
    document.getElementById("rba-out").textContent=
      "対象: \"abc\\nabc\\nabc\"（m フラグ付き）"
      +"\n/^abc/gm のマッチ数: "+(caret?caret.length:0)+"（各行の先頭）"
      +"\n/\\Aabc/gmu のマッチ数: "+(buffer?buffer.length:0)+"（入力全体の先頭だけ）"
      +"\n/abc\\z/gmu のマッチ数: "+(end?end.length:0)+"（入力全体の末尾だけ）";
  });
},
"text-wrap-pretty":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("text-wrap: pretty で、段落末尾の孤立行（widow）を避ける改行になります。"))
   +'<div class="controls"><label class="ctl">折り返し <select id="twp-mode"><option value="wrap">wrap（従来）</option><option value="pretty" selected>pretty</option><option value="balance">balance</option></select></label>'
   +'<label class="ctl">幅 <input type="range" id="twp-width" min="220" max="520" value="360"> <span class="mono" id="twp-width-v">360px</span></label></div>'
   +'<p id="twp-box" style="border:1px solid var(--line);border-radius:12px;padding:14px;margin:0">ブラウザの新機能は、毎月のリリースで少しずつ増えていきます。改行位置の決め方ひとつでも、文章の読みやすさは大きく変わります。最後の行に数文字だけが残るような折り返しは、見た目にも読み心地にもよくありません。</p>'
   +'<div class="out" id="twp-out"></div>';
  var box=document.getElementById("twp-box");
  function render(){
    var mode=document.getElementById("twp-mode").value;
    var w=document.getElementById("twp-width").value;
    document.getElementById("twp-width-v").textContent=w+"px";
    box.style.maxWidth=w+"px";
    box.style.textWrap=mode;
    document.getElementById("twp-out").textContent="text-wrap: "+mode
      +(ok?"":"\n（未対応ブラウザでは通常の折り返しになります）");
  }
  document.getElementById("twp-mode").addEventListener("change",render);
  document.getElementById("twp-width").addEventListener("input",render);
  render();
},
"text-autospace":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("text-autospace: normal で、和文と欧文・数字の間に自動で間隔が入ります。"))
   +'<div class="controls"><label class="ctl">text-autospace <select id="tas-mode"><option value="no-autospace">no-autospace（従来）</option><option value="normal" selected>normal</option></select></label></div>'
   +'<p id="tas-box" style="border:1px solid var(--line);border-radius:12px;padding:14px;margin:0;font-size:1.15rem">2026年12月21日にBaseline Labを公開しました。Chrome 159とFirefox 162、Safari 27.3が最新です。</p>'
   +'<div class="out" id="tas-out"></div>';
  var box=document.getElementById("tas-box");
  function render(){
    var mode=document.getElementById("tas-mode").value;
    box.style.textAutospace=mode;
    document.getElementById("tas-out").textContent="text-autospace: "+mode
      +(ok?"\n和文と欧文・数字の境界に、約1/8emの間隔が自動で入ります。初期値は no-autospace のため、明示的に指定が必要です。"
          :"\n（未対応ブラウザでは間隔は入りません）");
  }
  document.getElementById("tas-mode").addEventListener("change",render);
  render();
},
"border-shape":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("border-shape で、影や背景も含めて六角形のバッジが描けます。"))
   +'<div class="controls"><label class="ctl">形 <select id="bs-shape"><option value="polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)">六角形</option><option value="circle()">円</option><option value="polygon(0 0, 100% 0, 100% 75%, 25% 75%, 0 100%)">吹き出し</option></select></label></div>'
   +'<div style="display:grid;place-items:center;padding:18px;border:1px solid var(--line);border-radius:12px">'
   +'<div id="bs-box" style="width:180px;height:130px;display:grid;place-items:center;background:var(--accent);color:#fff;font-weight:900;border:3px solid var(--ink);box-shadow:0 10px 24px rgba(0,0,0,.25)">border-shape</div></div>'
   +'<div class="out" id="bs-out"></div>';
  var box=document.getElementById("bs-box");
  function render(){
    var shape=document.getElementById("bs-shape").value;
    box.style.borderShape=shape;
    document.getElementById("bs-out").textContent="border-shape: "+shape
      +(ok?"\nclip-path と違い、境界線・影・背景が形に追従します。"
          :"\n（未対応ブラウザでは通常の四角形のままです）");
  }
  document.getElementById("bs-shape").addEventListener("change",render);
  render();
},
"has-selector":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("画像を含むカードだけ、レイアウトが横並びに変わります。"))
   +'<div class="controls"><button class="btn" id="has-toggle" type="button">'+icon("refresh")+'画像の有無を切り替え</button></div>'
   +'<style>#has-card{border:1px solid var(--line);border-radius:12px;padding:14px}#has-card:has(img){display:flex;gap:14px;align-items:center}#has-card img{width:72px;height:72px;border-radius:10px;background:var(--accent)}</style>'
   +'<div id="has-card"><div><strong>カードの見出し</strong><p style="margin:4px 0 0;color:var(--muted)">画像があるときだけ :has(img) で横並びになります。</p></div></div>'
   +'<div class="out" id="has-out">article:has(img) のマッチ: false</div>';
  var card=document.getElementById("has-card");
  document.getElementById("has-toggle").addEventListener("click",function(){
    var img=card.querySelector("img");
    if(img){ img.remove(); }
    else{
      var i=document.createElement("img");
      i.alt="";
      i.src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Crect width='72' height='72' fill='%233366cc'/%3E%3C/svg%3E";
      card.prepend(i);
    }
    document.getElementById("has-out").textContent="#has-card:has(img) のマッチ: "+card.matches(":has(img)")
      +(ok?"":"\n（未対応ブラウザではレイアウトは変わりません）");
  });
},
"subgrid":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("3枚のカードの見出し・本文・ボタンが、行ごとに揃います。"))
   +'<style>#sg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}#sg-grid .sg-card{display:grid;grid-template-rows:subgrid;grid-row:span 3;gap:8px;border:1px solid var(--line);border-radius:12px;padding:12px}#sg-grid button{justify-self:start}@media(max-width:640px){#sg-grid{grid-template-columns:1fr}}</style>'
   +'<div id="sg-grid">'
   +'<div class="sg-card"><strong>短い見出し</strong><p style="margin:0;color:var(--muted)">本文です。</p><button class="btn" type="button">開く</button></div>'
   +'<div class="sg-card"><strong>少し長めの見出しが2行になるカード</strong><p style="margin:0;color:var(--muted)">本文の長さもカードごとに違いますが、subgrid で行が共有されます。</p><button class="btn" type="button">開く</button></div>'
   +'<div class="sg-card"><strong>見出し</strong><p style="margin:0;color:var(--muted)">ボタン位置が揃います。</p><button class="btn" type="button">開く</button></div>'
   +'</div><div class="out">grid-template-rows: subgrid で、親グリッドの行トラックを継承しています。'
   +(ok?"":"\n（未対応ブラウザでは行は揃いません）")+"</div>";
},
"counter-style":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("カスタムマーカー（絵文字や記号）のリストが表示されます。"))
   +'<style>@counter-style thumbs{system:cyclic;symbols:"👍" "👉" "✨";suffix:" "}#cs-list{list-style:thumbs;padding-left:2em}</style>'
   +'<ul id="cs-list"><li>Container Queries が Baseline に</li><li>:has() が Baseline に</li><li>Subgrid が Baseline に</li><li>CSS Nesting が Baseline に</li></ul>'
   +'<div class="out">@counter-style thumbs { system: cyclic; symbols: "👍" "👉" "✨"; }'
   +(ok?"":"\n（未対応ブラウザでは通常のマーカーになります）")+"</div>";
},
"display-multi":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("display: inline flex と書いても、inline-flex と同じレイアウトになります。"))
   +'<div class="controls"><label class="ctl">display <select id="dm-mode"><option value="inline-flex">inline-flex（従来）</option><option value="inline flex" selected>inline flex（複数値）</option><option value="block grid">block grid</option></select></label></div>'
   +'<div>前後のテキスト <span id="dm-box" style="gap:8px;border:1px solid var(--line);border-radius:10px;padding:8px 12px"><span>項目A</span><span>項目B</span></span> 後続のテキスト</div>'
   +'<div class="out" id="dm-out"></div>';
  var box=document.getElementById("dm-box");
  function render(){
    var v=document.getElementById("dm-mode").value;
    box.style.display=v;
    document.getElementById("dm-out").textContent="display: "+v+" → 計算結果 "+getComputedStyle(box).display
      +(ok?"\n外側（block/inline）と内側（flex/grid）を分けて書けます。":"\n（未対応ブラウザでは複数値の宣言は無効になります）");
  }
  document.getElementById("dm-mode").addEventListener("change",render);
  render();
},
"contain-intrinsic-size":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("content-visibility: auto の要素が、表示前から高さを確保してスクロールが安定します。"))
   +'<div class="controls"><button class="btn" id="cis-run" type="button">'+icon("play")+'プレースホルダ高さを確認</button></div>'
   +'<div id="cis-box" style="content-visibility:auto;contain-intrinsic-size:auto 120px;border:1px solid var(--line);border-radius:12px;padding:14px">画面外では描画を省略しつつ、contain-intrinsic-size で高さの目安を確保します。一度表示されると実際の高さが記憶されます（auto キーワード）。</div>'
   +'<div class="out" id="cis-out">「実行」を押してください。</div>';
  document.getElementById("cis-run").addEventListener("click",function(){
    var box=document.getElementById("cis-box");
    document.getElementById("cis-out").textContent=
      "content-visibility: "+getComputedStyle(box).contentVisibility
      +"\ncontain-intrinsic-size: "+getComputedStyle(box).containIntrinsicSize
      +"\n現在の高さ: "+Math.round(box.getBoundingClientRect().height)+"px";
  });
},
"css-color-4":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("oklch() の鮮やかな色が表示されます。"))
   +'<div class="controls"><label class="ctl">色相 <input type="range" id="c4-hue" min="0" max="360" value="250"> <span class="mono" id="c4-hue-v">250</span></label>'
   +'<label class="ctl">彩度 <input type="range" id="c4-chroma" min="0" max="40" value="18"> <span class="mono" id="c4-chroma-v">0.18</span></label></div>'
   +'<div id="c4-swatch" style="height:90px;border-radius:12px;border:1px solid var(--line)"></div>'
   +'<div class="out" id="c4-out"></div>';
  var sw=document.getElementById("c4-swatch");
  function render(){
    var h=document.getElementById("c4-hue").value;
    var c=(document.getElementById("c4-chroma").value/100).toFixed(2);
    document.getElementById("c4-hue-v").textContent=h;
    document.getElementById("c4-chroma-v").textContent=c;
    sw.style.background="oklch(65% "+c+" "+h+")";
    document.getElementById("c4-out").textContent="background: oklch(65% "+c+" "+h+") → "+getComputedStyle(sw).backgroundColor
      +(ok?"\nsRGBの範囲外の鮮やかな色も指定できます（対応ディスプレイではより鮮やかに表示）。":"\n（未対応ブラウザでは色が付きません）");
  }
  document.getElementById("c4-hue").addEventListener("input",render);
  document.getElementById("c4-chroma").addEventListener("input",render);
  render();
},
"color-mix":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ベース色から淡い色・濃い色のパレットが生成されます。"))
   +'<div class="controls"><label class="ctl">ベース色 <input type="color" id="cm-color" value="#3366cc"></label></div>'
   +'<div id="cm-row" style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px"></div>'
   +'<div class="out" id="cm-out"></div>';
  var row=document.getElementById("cm-row");
  function render(){
    var base=document.getElementById("cm-color").value;
    var mixes=[["white",75],["white",45],["white",0],["black",25],["black",55]];
    row.innerHTML=mixes.map(function(m){
      var bg=m[1]===0?base:"color-mix(in oklch, "+base+", "+m[0]+" "+m[1]+"%)";
      return '<div style="height:64px;border-radius:10px;border:1px solid var(--line);background:'+bg+'"></div>';
    }).join("");
    document.getElementById("cm-out").textContent="color-mix(in oklch, "+base+", white 45%) など"
      +(ok?"\n色空間を指定して混色できるため、濁りの少ないパレットが作れます。":"\n（未対応ブラウザでは中央以外は色が付きません）");
  }
  document.getElementById("cm-color").addEventListener("input",render);
  render();
},
"lh-units":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("背景の縞模様が、行の高さ（1lh）にぴったり合います。"))
   +'<div class="controls"><label class="ctl">行の高さ <input type="range" id="lh-size" min="14" max="30" value="20"> <span class="mono" id="lh-size-v">20px</span></label></div>'
   +'<p id="lh-box" style="margin:0;border:1px solid var(--line);border-radius:12px;padding:0 14px">1行目のテキストです。<br>2行目のテキストです。<br>3行目のテキストです。<br>4行目のテキストです。</p>'
   +'<div class="out" id="lh-out"></div>';
  var box=document.getElementById("lh-box");
  function render(){
    var fs=document.getElementById("lh-size").value;
    document.getElementById("lh-size-v").textContent=fs+"px";
    box.style.fontSize=fs+"px";
    box.style.lineHeight="1.8";
    box.style.background="repeating-linear-gradient(to bottom, var(--panel2) 0 1lh, transparent 1lh 2lh)";
    document.getElementById("lh-out").textContent="background-size の基準に 1lh（= 行の高さ "+Math.round(fs*1.8)+"px）を使っています。"
      +(ok?"":"\n（未対応ブラウザでは背景が付きません）");
  }
  document.getElementById("lh-size").addEventListener("input",render);
  render();
},
"css-trig":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("8つの点が、sin() / cos() で円周上に配置されます。"))
   +'<div class="controls"><label class="ctl">半径 <input type="range" id="trig-r" min="40" max="110" value="85"> <span class="mono" id="trig-r-v">85px</span></label></div>'
   +'<div id="trig-stage" style="position:relative;height:260px;border:1px solid var(--line);border-radius:12px"></div>'
   +'<div class="out" id="trig-out"></div>';
  var stage=document.getElementById("trig-stage");
  function render(){
    var r=document.getElementById("trig-r").value;
    document.getElementById("trig-r-v").textContent=r+"px";
    var html="";
    for(var i=0;i<8;i++){
      var deg=i*45;
      html+='<span style="position:absolute;left:50%;top:50%;width:22px;height:22px;border-radius:50%;background:var(--accent);'
        +'translate:calc(cos('+deg+'deg) * '+r+'px - 11px) calc(sin('+deg+'deg) * '+r+'px - 11px)"></span>';
    }
    stage.innerHTML=html;
    document.getElementById("trig-out").textContent="translate: calc(cos(45deg) * "+r+"px) calc(sin(45deg) * "+r+"px) など"
      +(ok?"\nJSなしで円形配置ができます。":"\n（未対応ブラウザでは点が中央に集まります）");
  }
  document.getElementById("trig-r").addEventListener("input",render);
  render();
},
"initial-letter":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("段落の先頭文字が、3行分のドロップキャップになります。"))
   +'<style>#il-box::first-letter{initial-letter:3;font-weight:900;color:var(--accent);margin-right:10px}</style>'
   +'<p id="il-box" style="margin:0;border:1px solid var(--line);border-radius:12px;padding:14px">ブラウザの新機能は、毎月の安定版リリースで少しずつ増えていきます。initial-letter を使うと、雑誌のようなドロップキャップを1つのプロパティで作れます。float や font-size の調整は不要です。</p>'
   +'<div class="out">p::first-letter { initial-letter: 3; }'
   +(ok?"":"\n（未対応ブラウザでは通常の文字サイズのままです）")+"</div>";
},
"hyphenate-limit-chars":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("短すぎるハイフン断片が避けられます。"))
   +'<div class="controls"><label class="ctl">制限 <select id="hlc-mode"><option value="auto">auto（従来）</option><option value="6 3 2" selected>6 3 2</option></select></label>'
   +'<label class="ctl">幅 <input type="range" id="hlc-width" min="180" max="420" value="260"> <span class="mono" id="hlc-width-v">260px</span></label></div>'
   +'<p id="hlc-box" lang="en" style="margin:0;border:1px solid var(--line);border-radius:12px;padding:14px;text-align:justify;hyphens:auto">Internationalization and accessibility are fundamental considerations when building web platform features for everyone, everywhere.</p>'
   +'<div class="out" id="hlc-out"></div>';
  var box=document.getElementById("hlc-box");
  function render(){
    var mode=document.getElementById("hlc-mode").value;
    var w=document.getElementById("hlc-width").value;
    document.getElementById("hlc-width-v").textContent=w+"px";
    box.style.maxWidth=w+"px";
    box.style.hyphenateLimitChars=mode;
    document.getElementById("hlc-out").textContent="hyphenate-limit-chars: "+mode
      +(ok?"\n「単語は6文字以上、ハイフン前は3文字以上、後は2文字以上」という制限です。":"\n（未対応ブラウザでは制限は効きません）");
  }
  document.getElementById("hlc-mode").addEventListener("change",render);
  document.getElementById("hlc-width").addEventListener("input",render);
  render();
},
"user-valid":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("入力して離れた後だけ、エラー表示になります。"))
   +'<style>#uv-input:user-invalid{border-color:#d33;outline-color:#d33}#uv-input:user-valid{border-color:#2a2;outline-color:#2a2}</style>'
   +'<div class="controls"><label class="ctl">メールアドレス <input type="email" id="uv-input" required placeholder="you@example.com" size="26"></label></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">最初から赤くならず、入力してフォーカスを外した後（または送信を試みた後）にだけ :user-invalid が当たります。</p>'
   +'<div class="out" id="uv-out">input:user-invalid のマッチ: false</div>';
  var input=document.getElementById("uv-input");
  function show(){
    document.getElementById("uv-out").textContent=
      "input:user-invalid のマッチ: "+input.matches(":user-invalid")
      +"\ninput:user-valid のマッチ: "+input.matches(":user-valid")
      +(ok?"":"\n（未対応ブラウザでは常に false です）");
  }
  input.addEventListener("input",show);
  input.addEventListener("blur",show);
},
"media-range":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("(400px <= width <= 800px) のような範囲記法が使えます。"))
   +'<div class="controls"><button class="btn" id="mr-run" type="button">'+icon("play")+'現在の幅で判定</button></div>'
   +'<div class="out" id="mr-out">「実行」を押してください。</div>';
  document.getElementById("mr-run").addEventListener("click",function(){
    var range=matchMedia("(400px <= width <= 800px)");
    var legacy=matchMedia("(min-width: 400px) and (max-width: 800px)");
    document.getElementById("mr-out").textContent=
      "ビューポート幅: "+window.innerWidth+"px"
      +"\n(400px <= width <= 800px): "+range.matches
      +"\n(min-width: 400px) and (max-width: 800px): "+legacy.matches
      +(ok?"\n同じ条件を、数学の不等式のように読める形で書けます。":"\n（未対応ブラウザでは範囲記法は false になります）");
  });
},
"dir-pseudo":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote(":dir(rtl) で、右書きのときだけ矢印が反転します。"))
   +'<div class="controls"><button class="btn" id="dir-toggle" type="button">'+icon("refresh")+'dir を切り替え</button></div>'
   +'<style>#dir-box{border:1px solid var(--line);border-radius:12px;padding:14px}#dir-box .dir-arrow{display:inline-block}#dir-box:dir(rtl) .dir-arrow{transform:scaleX(-1)}</style>'
   +'<div id="dir-box" dir="ltr"><span class="dir-arrow">➡</span> 次へ進む</div>'
   +'<div class="out" id="dir-out">:dir(rtl) のマッチ: false</div>';
  var box=document.getElementById("dir-box");
  document.getElementById("dir-toggle").addEventListener("click",function(){
    box.dir=box.dir==="ltr"?"rtl":"ltr";
    document.getElementById("dir-out").textContent="dir="+box.dir+" / :dir(rtl) のマッチ: "+box.matches(":dir(rtl)")
      +(ok?"":"\n（未対応ブラウザでは矢印は反転しません）");
  });
},
"nth-child-of":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("表示中の項目だけを数えて、偶数行に色が付きます。"))
   +'<div class="controls"><button class="btn" id="nco-toggle" type="button">'+icon("refresh")+'2番目の項目を表示／非表示</button></div>'
   +'<style>#nco-list{list-style:none;margin:0;padding:0;border:1px solid var(--line);border-radius:12px;overflow:hidden}#nco-list li{padding:10px 14px}#nco-list li:nth-child(even of :not([hidden])){background:var(--panel2)}</style>'
   +'<ul id="nco-list"><li>Chrome 109</li><li id="nco-second">Firefox 109</li><li>Safari 16.3</li><li>Edge 109</li><li>Chrome 110</li></ul>'
   +'<div class="out">li:nth-child(even of :not([hidden]))'
   +(ok?"\n非表示の項目を数から外すため、縞模様が崩れません。":"\n（未対応ブラウザでは縞模様が付きません）")+"</div>";
  document.getElementById("nco-toggle").addEventListener("click",function(){
    var li=document.getElementById("nco-second");
    li.hidden=!li.hidden;
  });
},
"linear-easing":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("linear() の多点補間で、バウンドする動きが1つのイージングで作れます。"))
   +'<div class="controls"><button class="btn" id="le-run" type="button">'+icon("play")+'バウンドさせる</button></div>'
   +'<div style="position:relative;height:150px;border:1px solid var(--line);border-radius:12px;overflow:hidden">'
   +'<div id="le-ball" style="position:absolute;left:24px;top:12px;width:30px;height:30px;border-radius:50%;background:var(--accent)"></div></div>'
   +'<div class="out">transition-timing-function: linear(0, 0.5 20%, 1 40%, 0.8 60%, 1 80%, 0.95, 1)'
   +(ok?"":"\n（未対応ブラウザでは通常のイージングになります）")+"</div>";
  var ball=document.getElementById("le-ball");
  ball.style.transition="transform 1.2s linear(0, 0.5 20%, 1 40%, 0.8 60%, 1 80%, 0.95, 1)";
  var down=false;
  document.getElementById("le-run").addEventListener("click",function(){
    down=!down;
    ball.style.transform=down?"translateY(96px)":"translateY(0)";
  });
},
"animation-composition":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("2つのアニメーションが、打ち消し合わずに合成されます。"))
   +'<style>@keyframes ac-slide{from{translate:0 0}to{translate:180px 0}}@keyframes ac-bob{from{translate:0 -14px}to{translate:0 14px}}'
   +'#ac-box{width:44px;height:44px;border-radius:12px;background:var(--accent);animation:ac-slide 2.4s ease-in-out infinite alternate,ac-bob 0.9s ease-in-out infinite alternate;animation-composition:add}</style>'
   +'<div style="border:1px solid var(--line);border-radius:12px;padding:22px 16px;overflow:hidden"><div id="ac-box"></div></div>'
   +'<div class="out">animation-composition: add'
   +(ok?"\n横移動と上下動が同じ translate プロパティで合成されています。":"\n（未対応ブラウザでは後者のアニメーションだけが効きます）")+"</div>";
},
"css-masking":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("接頭辞なしの mask-image で、グラデーション状に切り抜けます。"))
   +'<div class="controls"><label class="ctl">マスク <select id="mask-mode"><option value="linear-gradient(to right, black, transparent)">右へフェード</option><option value="radial-gradient(circle, black 40%, transparent 72%)">円形</option><option value="none">なし</option></select></label></div>'
   +'<div id="mask-box" style="height:110px;border-radius:12px;background:linear-gradient(120deg,var(--accent),#e4572e)"></div>'
   +'<div class="out" id="mask-out"></div>';
  var box=document.getElementById("mask-box");
  function render(){
    var v=document.getElementById("mask-mode").value;
    box.style.maskImage=v;
    document.getElementById("mask-out").textContent="mask-image: "+v
      +(ok?"\n-webkit- 接頭辞なしで標準仕様どおりに書けます。":"\n（未対応ブラウザではマスクは効きません）");
  }
  document.getElementById("mask-mode").addEventListener("change",render);
  render();
},
"overflow-media":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("(overflow-block: scroll) などで、スクロール可能な画面かどうかを判定できます。"))
   +'<div class="controls"><button class="btn" id="om-run" type="button">'+icon("play")+'判定する</button></div>'
   +'<div class="out" id="om-out">「実行」を押してください。</div>';
  document.getElementById("om-run").addEventListener("click",function(){
    document.getElementById("om-out").textContent=
      "(overflow-block: scroll): "+matchMedia("(overflow-block: scroll)").matches
      +"\n(overflow-block: paged): "+matchMedia("(overflow-block: paged)").matches
      +"\n(update: fast): "+matchMedia("(update: fast)").matches
      +"\n(update: slow): "+matchMedia("(update: slow)").matches
      +(ok?"\n電子書籍リーダーのようなページ送り画面や、低速リフレッシュ画面に合わせた調整ができます。":"\n（未対応ブラウザではすべて false になります）");
  });
},
"search-element":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("<search> 要素が、検索ランドマークとして認識されます。"))
   +'<search style="display:block;border:1px solid var(--line);border-radius:12px;padding:14px">'
   +'<form id="se-form" style="display:flex;gap:8px;flex-wrap:wrap"><label class="ctl">機能を検索 <input type="search" id="se-input" placeholder="例: popover"></label>'
   +'<button class="btn" type="submit">'+icon("search")+'検索</button></form></search>'
   +'<div class="out" id="se-out">&lt;search&gt; 要素のコンストラクタ: '
   +(typeof HTMLElement!=="undefined"&&document.createElement("search").constructor.name)+"</div>";
  document.getElementById("se-form").addEventListener("submit",function(e){
    e.preventDefault();
    document.getElementById("se-out").textContent="検索語: "+document.getElementById("se-input").value
      +"\nrole=\"search\" を付けなくても、<search> 自体がランドマークになります。";
  });
},
"hr-in-select":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("<select> の中に <hr> の区切り線が表示されます。"))
   +'<div class="controls"><label class="ctl">ブラウザ <select id="hr-select">'
   +'<option>Chrome</option><option>Edge</option><hr><option>Firefox</option><hr><option>Safari</option>'
   +'</select></label></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">選択肢のグループ間に、ダミーの option なしで区切り線を入れられます。</p>'
   +'<div class="out" id="hr-out">選択中: Chrome</div>';
  document.getElementById("hr-select").addEventListener("change",function(e){
    document.getElementById("hr-out").textContent="選択中: "+e.target.value;
  });
},
"import-maps":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("裸の指定子（bare specifier）をURLへ対応付けられます。"))
   +'<div class="controls"><button class="btn" id="im-run" type="button">'+icon("play")+'対応を確認</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">このページ自体のモジュール解決に影響するため、実際の importmap は挿入しません。対応の有無だけを確認します。</p>'
   +'<div class="out" id="im-out">「実行」を押してください。</div>';
  document.getElementById("im-run").addEventListener("click",function(){
    var supported=typeof HTMLScriptElement!=="undefined"
      && typeof HTMLScriptElement.supports==="function"
      && HTMLScriptElement.supports("importmap");
    document.getElementById("im-out").textContent="HTMLScriptElement.supports('importmap'): "+supported
      +"\nimportmap があると、import { x } from \"lodash\" のような裸の指定子を、バンドラーなしで解決できます。";
  });
},
"inert":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("inert の付いた領域は、クリックもフォーカスもできなくなります。"))
   +'<div class="controls"><button class="btn" id="inert-toggle" type="button">'+icon("refresh")+'inert を切り替え</button></div>'
   +'<div id="inert-box" style="border:1px solid var(--line);border-radius:12px;padding:14px">'
   +'<p style="margin:0 0 10px">この領域のボタンやリンクは、inert の間は操作できません。</p>'
   +'<button class="btn" type="button" id="inert-btn">押してみる</button> '
   +'<a href="#/features">機能一覧へのリンク</a></div>'
   +'<div class="out" id="inert-out">inert: false</div>';
  var box=document.getElementById("inert-box");
  var count=0;
  document.getElementById("inert-btn").addEventListener("click",function(){
    count++;
    document.getElementById("inert-out").textContent="ボタンが押されました（"+count+" 回）/ inert: "+box.inert;
  });
  document.getElementById("inert-toggle").addEventListener("click",function(){
    box.inert=!box.inert;
    box.style.opacity=box.inert?"0.45":"1";
    document.getElementById("inert-out").textContent="inert: "+box.inert
      +(ok?"\nフォーカスもクリックも、支援技術からも除外されます。":"\n（未対応ブラウザでは操作できてしまいます）");
  });
},
"array-change-copy":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("toSorted() などが、元の配列を変えずに新しい配列を返します。"))
   +'<div class="controls"><button class="btn" id="acc-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'実行</button></div>'
   +'<div class="out" id="acc-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("acc-run").addEventListener("click",function(){
    var original=[3,1,4,1,5];
    document.getElementById("acc-out").textContent=
      "元の配列: ["+original.join(", ")+"]"
      +"\ntoSorted(): ["+original.toSorted().join(", ")+"]"
      +"\ntoReversed(): ["+original.toReversed().join(", ")+"]"
      +"\nwith(0, 9): ["+original.with(0,9).join(", ")+"]"
      +"\ntoSpliced(1, 2, 8): ["+original.toSpliced(1,2,8).join(", ")+"]"
      +"\n実行後の元の配列: ["+original.join(", ")+"]（変わっていない）";
  });
},
"string-wellformed":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("孤立サロゲートを含む文字列を検出し、置換できます。"))
   +'<div class="controls"><button class="btn" id="swf-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'実行</button></div>'
   +'<div class="out" id="swf-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("swf-run").addEventListener("click",function(){
    var broken="abc\uD800def\uDC00";
    var fixed=broken.toWellFormed();
    document.getElementById("swf-out").textContent=
      "対象文字列のコード単位: "+Array.from(broken).length+" 文字として解釈"
      +"\nisWellFormed(): "+broken.isWellFormed()
      +"\ntoWellFormed() 後: "+JSON.stringify(fixed)
      +"\n修正後の isWellFormed(): "+fixed.isWellFormed()
      +"\nencodeURIComponent などで例外になる孤立サロゲートを、安全に処理できます。";
  });
},
"wasm-gc":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("GC型（struct など）を含むWasmモジュールが検証できます。"))
   +'<div class="controls"><button class="btn" id="wgc-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'モジュールを検証</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">struct 型を定義する最小モジュールの検証で、WasmGC対応を確認します。</p>'
   +'<div class="out" id="wgc-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("wgc-run").addEventListener("click",function(){
    var bytes=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,95,1,120,0]);
    document.getElementById("wgc-out").textContent=
      "WebAssembly.validate(struct型モジュール): "+WebAssembly.validate(bytes)
      +"\nKotlin / Java / Dart のようなGC言語を、Wasm上で効率よく動かせます。";
  });
},
"opfs":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("navigator.storage.getDirectory() で、オリジン専用のファイルシステムを使えます。"))
   +'<div class="controls"><button class="btn" id="opfs-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'書き込んで読み戻す</button></div>'
   +'<div class="out" id="opfs-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("opfs-run").addEventListener("click",function(){
    var out=document.getElementById("opfs-out");
    navigator.storage.getDirectory().then(function(root){
      return root.getFileHandle("baseline-lab-opfs.txt",{create:true});
    }).then(function(handle){
      return handle.createWritable().then(function(w){
        return w.write("OPFSに保存したテキスト "+new Date().toISOString()).then(function(){ return w.close(); });
      }).then(function(){ return handle.getFile(); });
    }).then(function(file){
      return file.text().then(function(text){
        out.textContent="読み戻し成功: "+text+"\nサイズ: "+file.size+" bytes";
      });
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
},
"compression-streams":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("CompressionStream('gzip') で、ライブラリなしに圧縮できます。"))
   +'<div class="controls"><label class="ctl">テキスト <input type="text" id="cs-input" value="ブラウザの新機能を、実際に動くデモで確認できるサイトです。" size="34"></label>'
   +'<button class="btn" id="cs-run" type="button"'+(ok?"":" disabled")+'>'+icon("play")+'圧縮して復元</button></div>'
   +'<div class="out" id="cs-out">'+(ok?"「実行」を押してください。":"未対応のため実行できません。")+"</div>";
  if(!ok) return;
  document.getElementById("cs-run").addEventListener("click",function(){
    var out=document.getElementById("cs-out");
    var text=document.getElementById("cs-input").value.repeat(20);
    var stream=new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"));
    new Response(stream).arrayBuffer().then(function(buf){
      var back=new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Response(back).text().then(function(restored){
        out.textContent="元のサイズ: "+new Blob([text]).size+" bytes"
          +"\ngzip後: "+buf.byteLength+" bytes"
          +"\n復元一致: "+(restored===text);
      });
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
},
"motion-path":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("offset-path で、要素が円軌道を描いて動きます。"))
   +'<style>@keyframes mp-orbit{from{offset-distance:0%}to{offset-distance:100%}}'
   +'#mp-dot{position:absolute;left:50%;top:50%;width:26px;height:26px;border-radius:50%;background:var(--accent);'
   +'offset-path:circle(85px at center);animation:mp-orbit 5s linear infinite}</style>'
   +'<div style="position:relative;height:240px;border:1px solid var(--line);border-radius:12px;overflow:hidden"><div id="mp-dot"></div></div>'
   +'<div class="out">offset-path: circle(85px at center); animation で offset-distance を 0% → 100%'
   +(ok?"":"\n（未対応ブラウザでは中央に止まったままです）")+"</div>";
},
"web-push":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("PushManager と navigator.setAppBadge() が使えます。"))
   +'<div class="controls"><button class="btn" id="wp-run" type="button">'+icon("play")+'APIの有無を確認</button>'
   +'<button class="btn" id="wp-badge" type="button">'+icon("play")+'バッジを3に設定</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">実際のプッシュ送信にはプッシュサービスと、iOSではホーム画面への追加が必要です。ここではAPIの入口とバッジ設定を確認します。</p>'
   +'<div class="out" id="wp-out">ボタンを押してください。</div>';
  var out=document.getElementById("wp-out");
  document.getElementById("wp-run").addEventListener("click",function(){
    out.textContent="PushManager: "+(typeof PushManager!=="undefined")
      +"\nNotification: "+(typeof Notification!=="undefined")+"（許可状態: "+(typeof Notification!=="undefined"?Notification.permission:"-")+"）"
      +"\nnavigator.setAppBadge: "+(typeof navigator.setAppBadge==="function")
      +"\nSafari 16.4 で、iOS/iPadOSのホーム画面Webアプリでもプッシュ通知が使えるようになりました。";
  });
  document.getElementById("wp-badge").addEventListener("click",function(){
    if(typeof navigator.setAppBadge!=="function"){
      out.textContent="setAppBadge はこのブラウザでは使えません。";
      return;
    }
    navigator.setAppBadge(3).then(function(){
      out.textContent="バッジを3に設定しました（インストール済みWebアプリでのみ表示されます）。";
    }).catch(function(e){ out.textContent="エラー: "+e.name+": "+e.message; });
  });
},
"managed-media-source":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("ManagedMediaSource が存在し、省電力な適応ストリーミングが使えます。"))
   +'<div class="controls"><button class="btn" id="mms-run" type="button">'+icon("play")+'APIの有無を確認</button></div>'
   +'<p style="margin:0;color:var(--muted);font-size:.93rem">実際の再生にはメディアソースの用意が必要です。ここではAPIの入口を確認します。</p>'
   +'<div class="out" id="mms-out">「実行」を押してください。</div>';
  document.getElementById("mms-run").addEventListener("click",function(){
    document.getElementById("mms-out").textContent=
      "ManagedMediaSource: "+(typeof ManagedMediaSource!=="undefined")
      +"\nMediaSource: "+(typeof MediaSource!=="undefined")
      +(ok?"\nバッファやネットワークの管理をブラウザに任せ、省電力に適応ストリーミングできます。"
          :"\nこのブラウザでは Managed Media Source は使えません（Safari 17.0 で搭載）。");
  });
},
"mathml":function(el,ok){
  el.innerHTML=(ok?"":unsupportedNote("<math> 要素で、数式がネイティブに描画されます。"))
   +'<div style="border:1px solid var(--line);border-radius:12px;padding:20px;text-align:center;font-size:1.3rem">'
   +'<math><mi>x</mi><mo>=</mo><mfrac><mrow><mo>−</mo><mi>b</mi><mo>±</mo><msqrt><mrow><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi></mrow></msqrt></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></math></div>'
   +'<div class="out">二次方程式の解の公式を、MathML Core で描画しています。'
   +(ok?"\nMathJaxなどのライブラリなしで、数式をそのままHTMLに書けます。":"\n（未対応ブラウザでは数式として整形されません）")+"</div>";
}
};