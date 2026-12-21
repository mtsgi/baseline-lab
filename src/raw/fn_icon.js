function icon(name,cls){
  return '<i data-lucide="'+(LUCIDE_ICONS[name]||"info")+'" class="ic'+(cls?" "+cls:"")+'" aria-hidden="true"></i>';
}