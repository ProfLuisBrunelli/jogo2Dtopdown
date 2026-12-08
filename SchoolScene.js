class SchoolScene extends Phaser.Scene {
  constructor(){super("SchoolScene");this.room="entrance";this.player=null;this.nearby=null;this.dialogueOpen=false;this.progress={metGeraldina:false,foundClue:false,reported:false};this.inventory=[]}
  create(){
    const saved=SaveSystem.load();if(saved){this.room=saved.room||"entrance";this.progress=saved.progress||this.progress;this.inventory=saved.inventory||[]}
    this.drawRoom();
    const spawn=GAME_DATA.rooms[this.room].spawn;
    this.player=this.physics.add.sprite(spawn.x,spawn.y,"student").setDepth(10).setCollideWorldBounds(true);
    this.player.body.setSize(20,25).setOffset(6,12);
    this.cursors=this.input.keyboard.createCursorKeys();this.keys=this.input.keyboard.addKeys("W,A,S,D,E,I,J,ESC,ENTER");
    this.physics.add.collider(this.player,this.walls);
    this.createRoomObjects();
    this.input.keyboard.on("keydown-E",()=>this.interact());
    this.input.keyboard.on("keydown-I",()=>this.toggleInventory());
    this.input.keyboard.on("keydown-J",()=>this.toggleQuests());
    this.input.keyboard.on("keydown-ESC",()=>this.closeOverlay());
    this.input.keyboard.on("keydown-ENTER",()=>{if(this.dialogueOpen)this.nextDialogue()});
    document.getElementById("dialogue-next").onclick=()=>this.nextDialogue();
    document.getElementById("bag-button").onclick=()=>this.toggleInventory();
    document.getElementById("quests-button").onclick=()=>this.toggleQuests();
    document.getElementById("save-button").onclick=()=>this.save();
    this.updateHUD();
  }
  drawRoom(){
    if(this.children.list.length)this.children.removeAll();
    this.physics.world.colliders.destroy();
    this.walls=this.physics.add.staticGroup();
    const palettes={entrance:[0x557b69,0xd7bd83],courtyard:[0x4d8b69,0xc6ad76],corridor:[0x9b8a72,0x6b5d52],library:[0x765a43,0xc79a62],office:[0x6e665d,0x9c7958],physics:[0x54717a,0x9caa9c],robotics:[0x405e70,0x7c8e9b],classroom:[0x6e8a72,0xb7a77e]};
    const [floor,trim]=palettes[this.room]||palettes.entrance;
    this.add.rectangle(480,320,960,640,floor).setDepth(-5);
    // Piso em quadrícula, paredes e moldura.
    for(let y=20;y<640;y+=40)for(let x=20;x<960;x+=40)this.add.rectangle(x,y,38,38,((x+y)/40)%2?floor:trim,0.12).setDepth(-4);
    this.add.rectangle(480,18,960,36,0x293747).setDepth(-2);
    this.add.rectangle(480,622,960,36,0x293747).setDepth(-2);
    this.add.rectangle(18,320,36,640,0x293747).setDepth(-2);
    this.add.rectangle(942,320,36,640,0x293747).setDepth(-2);
    // Obstáculos sólidos simples, com detalhes por ambiente.
    const furniture=this.room==="library"?[[250,170,130,45],[250,250,130,45],[680,170,130,45],[680,250,130,45]]:
      this.room==="office"?[[280,220,150,65],[680,180,80,110]]:
      this.room==="robotics"||this.room==="physics"?[[250,180,120,55],[700,180,120,55],[470,390,150,55]]:
      [[250,190,120,55],[700,190,120,55],[470,420,150,55]];
    furniture.forEach(([x,y,w,h])=>{this.add.rectangle(x,y,w,h,0x29394a).setStrokeStyle(3,0xd2b17a);const b=this.walls.create(x,y,"student");b.setVisible(false);b.body.setSize(w,h).setOffset(0,0);b.refreshBody()});
    this.add.text(38,45,GAME_DATA.rooms[this.room].name.toUpperCase(),{fontFamily:"monospace",fontSize:"17px",color:"#fff1c9",stroke:"#293747",strokeThickness:4}).setDepth(20);
    this.drawDecor();
  }
  drawDecor(){
    const labels={entrance:"PORTARIA  •  BEM-VINDO À ESCOLA",courtyard:"PÁTIO CENTRAL",corridor:"CORREDOR PRINCIPAL",library:"BIBLIOTECA",office:"DIREÇÃO",physics:"LABORATÓRIO DE FÍSICA",robotics:"SALA DE ROBÓTICA",classroom:"SALA DE AULA"};
    this.add.text(480,78,labels[this.room]||"",{fontFamily:"monospace",fontSize:"13px",color:"#fff",backgroundColor:"#263747",padding:8}).setOrigin(.5).setDepth(2);
    // Porta de saída sempre visível.
    this.add.rectangle(480,585,92,18,0x8b593b).setStrokeStyle(3,0xe6c17b).setDepth(1);
    this.add.text(480,555,"PORTA / SAÍDA",{fontFamily:"monospace",fontSize:"10px",color:"#fff"}).setOrigin(.5).setDepth(2);
  }
  createRoomObjects(){
    this.interactables=[];
    const addNpc=(id)=>{const c=GAME_DATA.characters[id];if(c.room!==this.room)return;const npc=this.add.container(c.x,c.y);npc.setDepth(8);npc.add(this.add.rectangle(0,0,28,35,0x9c5d83).setStrokeStyle(2,0xf2d6a0));npc.add(this.add.circle(0,-15,10,0xe8bc91));npc.add(this.add.rectangle(0,15,10,9,0x293747));this.add.text(c.x,c.y-42,c.name,{fontFamily:"monospace",fontSize:"10px",color:"#fff",backgroundColor:"#182338",padding:4}).setOrigin(.5);this.interactables.push({x:c.x,y:c.y,id,type:"npc"})};
    addNpc("geraldina");addNpc("bibliotecario");
    if(this.room==="library"&&!this.progress.foundClue){this.add.rectangle(700,330,22,28,0xf1d27d).setStrokeStyle(2,0x754b31).setDepth(5);this.add.text(700,355,"FICHA",{fontFamily:"monospace",fontSize:"9px",color:"#fff"}).setOrigin(.5);this.interactables.push({x:700,y:330,id:"clue",type:"item"})}
    const exits={entrance:[["courtyard",480,585]],courtyard:[["entrance",480,585],["corridor",900,320]],corridor:[["courtyard",900,320],["library",480,585],["office",80,320],["physics",250,585],["robotics",700,585],["classroom",480,90]],library:[["corridor",480,585]],office:[["corridor",80,320]],physics:[["corridor",250,585]],robotics:[["corridor",700,585]],classroom:[["corridor",480,90]]};
    this.exits=(exits[this.room]||[]).map(([to,x,y])=>({to,x,y}));
  }
  update(){
    if(!this.player||this.dialogueOpen||document.getElementById("overlay").classList.contains("hidden")===false)return;
    const left=this.cursors.left.isDown||this.keys.A.isDown,right=this.cursors.right.isDown||this.keys.D.isDown,up=this.cursors.up.isDown||this.keys.W.isDown,down=this.cursors.down.isDown||this.keys.S.isDown;
    let vx=(right?1:0)-(left?1:0),vy=(down?1:0)-(up?1:0);if(vx&&vy){vx*=.707;vy*=.707}
    this.player.setVelocity(vx*155,vy*155);
    this.nearby=null;
    for(const obj of this.interactables||[]){if(Phaser.Math.Distance.Between(this.player.x,this.player.y,obj.x,obj.y)<58){this.nearby=obj;break}}
    for(const ex of this.exits||[]){if(Phaser.Math.Distance.Between(this.player.x,this.player.y,ex.x,ex.y)<38){this.nearby={type:"exit",...ex};break}}
    const hint=this.nearby?(this.nearby.type==="exit"?"E  ENTRAR / SAIR":"E  INTERAGIR"):"WASD / SETAS PARA ANDAR";
    this.hintText?.destroy();this.hintText=this.add.text(this.player.x,this.player.y-38,hint,{fontFamily:"monospace",fontSize:"10px",color:"#fff",backgroundColor:"#172338",padding:5}).setOrigin(.5).setDepth(30);
  }
  interact(){
    if(!this.nearby)return;
    const o=this.nearby;
    if(o.type==="exit"){this.changeRoom(o.to);return}
    if(o.type==="item"){this.progress.foundClue=true;this.inventory.push({name:"Ficha de empréstimo",icon:"📄",desc:"Registro de retirada de um kit de Robótica."});this.showDialogue("PISTA ENCONTRADA","Você encontrou uma ficha de empréstimo! Leve a informação ao Sr. Anselmo.", "📄");this.updateHUD();return}
    const c=GAME_DATA.characters[o.id];if(!c)return;
    if(o.id==="geraldina"&&!this.progress.metGeraldina){this.progress.metGeraldina=true;this.showDialogue(c.name,c.lines[0],c.initial);this.dialogueQueue=c.lines.slice(1)}
    else if(o.id==="bibliotecario"&&this.progress.metGeraldina&&!this.progress.foundClue){this.showDialogue(c.name,c.lines[0],c.initial);this.dialogueQueue=[c.lines[1]]}
    else if(o.id==="bibliotecario"&&this.progress.foundClue){this.showDialogue(c.name,"Você encontrou a ficha! Agora a Diretora precisa saber disso.",c.initial)}
    else if(o.id==="geraldina"&&this.progress.foundClue&&!this.progress.reported){this.progress.reported=true;this.showDialogue(c.name,"Excelente observação! A ficha indica que o kit foi levado para a sala de Robótica. Sua investigação começou muito bem. Missão concluída!",c.initial);this.inventory.push({name:"Estrela do conhecimento",icon:"⭐",desc:"Reconhecimento por sua primeira investigação."})}
    else this.showDialogue(c.name,"Continue explorando a escola. Ainda há muitos mistérios por aqui.",c.initial);
  }
  showDialogue(name,text,initial){this.dialogueOpen=true;document.getElementById("speaker").textContent=name.toUpperCase();document.getElementById("portrait").textContent=initial||"✦";document.getElementById("dialogue-text").textContent=text;document.getElementById("dialogue").classList.remove("hidden")}
  nextDialogue(){if(this.dialogueQueue?.length){document.getElementById("dialogue-text").textContent=this.dialogueQueue.shift();return}document.getElementById("dialogue").classList.add("hidden");this.dialogueOpen=false;this.updateHUD();this.save()}
  changeRoom(room){this.room=room;this.drawRoom();const spawn=GAME_DATA.rooms[room].spawn;this.player.setPosition(spawn.x,spawn.y);this.createRoomObjects();this.physics.world.colliders.destroy();this.physics.add.collider(this.player,this.walls);this.updateHUD()}
  toggleInventory(){this.showPanel("Mochila","Itens coletados",this.inventory.length?`<div class="inventory-grid">${this.inventory.map(i=>`<div class="slot"><span>${i.icon}</span><b>${i.name}</b><small>${i.desc}</small></div>`).join("")}</div>`:"<p>Sua mochila ainda está vazia. Explore a escola para encontrar itens.</p>")}
  toggleQuests(){const done=this.progress.reported;this.showPanel("Missões","Capítulo 1 — O primeiro dia",`<div class="quest"><strong>${done?"✓":"01"} Conhecer a Diretora</strong><p>${this.progress.metGeraldina?"Concluída":"Converse com a Diretora Geraldina na sala da direção."}</p></div><div class="quest"><strong>${this.progress.foundClue?"✓":"02"} Uma pista na biblioteca</strong><p>${this.progress.foundClue?"Ficha encontrada.":"Procure uma pista entre as estantes da biblioteca."}</p></div><div class="quest"><strong>${done?"✓":"03"} Relatar a descoberta</strong><p>${done?"Missão concluída!":"Leve a pista à Diretora Geraldina."}</p></div>`)}
  showPanel(title,sub,html){const el=document.getElementById("overlay");el.innerHTML=`<h2>${title}</h2><div class="sub">${sub}</div>${html}<p style="margin-top:22px"><button id="close-panel">Fechar (ESC)</button></p>`;el.classList.remove("hidden");document.getElementById("close-panel").onclick=()=>this.closeOverlay()}
  closeOverlay(){document.getElementById("overlay").classList.add("hidden")}
  updateHUD(){document.getElementById("room-name").textContent=GAME_DATA.rooms[this.room].name;document.getElementById("objective-text").textContent=this.progress.reported?"Capítulo 1 concluído! Explore a escola.":!this.progress.metGeraldina?"Converse com a Diretora Geraldina.":!this.progress.foundClue?"Investigue a biblioteca e procure uma pista.":"Leve a pista à Diretora Geraldina."}
  save(){SaveSystem.save({room:this.room,progress:this.progress,inventory:this.inventory})}
}
