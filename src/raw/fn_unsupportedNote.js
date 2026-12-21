function unsupportedNote(expected){
  return '<div class="unsupported-note">'+icon("alert")+'<div>このブラウザでは未対応のため、デモは新機能では動作しません。<small>想定される結果: '+esc(expected)+"</small></div></div>";
}