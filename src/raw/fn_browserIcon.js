function browserIcon(b,small){
  return '<span class="browser-ic'+(small?" sm":"")+'" style="background:'+BROWSERS[b].color+'" aria-hidden="true">'
    +'<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+SIMPLE_ICONS[b]+'"/></svg></span>';
}