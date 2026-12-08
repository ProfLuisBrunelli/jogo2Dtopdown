window.SaveSystem = {
  key:"escola-missao-conhecimento-save-v1",
  load(){try{return JSON.parse(localStorage.getItem(this.key)||"null")}catch(e){return null}},
  save(data){localStorage.setItem(this.key,JSON.stringify(data));const el=document.getElementById("save-status");if(el)el.textContent="Salvo agora"},
  clear(){localStorage.removeItem(this.key)}
};
