function mountDemo(f, stage, ok){
  var fn=DEMOS[f.id];
  if(fn) fn(stage, ok);
  else stage.innerHTML='<p style="color:var(--muted)">デモ準備中です。</p>';
}