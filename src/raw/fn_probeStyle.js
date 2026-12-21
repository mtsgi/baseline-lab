function probeStyle(cssText, prop){
  try{
    var el=document.createElement("div");
    el.style.cssText="position:absolute;left:-9999px;top:0;"+cssText;
    document.body.appendChild(el);
    var v=getComputedStyle(el)[prop];
    el.remove();
    return v;
  }catch(e){ return null; }
}