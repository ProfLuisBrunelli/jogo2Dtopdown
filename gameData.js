window.GAME_DATA = {
  chapter: "O primeiro dia",
  rooms: {
    entrance: {name:"Entrada principal", spawn:{x:80,y:290}},
    courtyard: {name:"Pátio central", spawn:{x:420,y:280}},
    corridor: {name:"Corredor principal", spawn:{x:420,y:280}},
    library: {name:"Biblioteca", spawn:{x:420,y:280}},
    office: {name:"Sala da direção", spawn:{x:420,y:280}},
    physics: {name:"Sala de Física", spawn:{x:420,y:280}},
    robotics: {name:"Sala de Robótica", spawn:{x:420,y:280}},
    classroom: {name:"Sala de aula", spawn:{x:420,y:280}}
  },
  characters: {
    geraldina:{name:"Diretora Geraldina",initial:"G",room:"office",x:450,y:235,
      lines:["Ah, finalmente! Você deve ser nosso novo aluno. Sou Geraldina, diretora desta escola. Gosto de organização, pontualidade e… café forte.","Hoje temos um pequeno problema: alguns materiais importantes desapareceram. Antes de qualquer investigação, quero que conheça a escola.","Comece pela biblioteca. O bibliotecário encontrou algo estranho perto das estantes. Volte aqui quando descobrir alguma pista."]},
    bibliotecario:{name:"Sr. Anselmo",initial:"A",room:"library",x:430,y:230,
      lines:["Shhh… brincadeira! Aqui pode conversar, desde que não grite. Encontrei uma ficha de empréstimo caída perto da estante do fundo.","Leve esta informação à Diretora Geraldina. Parece que alguém retirou um material de Robótica e não registrou a devolução."]}
  }
};
