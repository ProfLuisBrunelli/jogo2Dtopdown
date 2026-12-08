const config={type:Phaser.AUTO,parent:"game",width:960,height:640,backgroundColor:"#315d50",pixelArt:true,physics:{default:"arcade",arcade:{debug:false}},scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:[BootScene,SchoolScene]};
new Phaser.Game(config);
