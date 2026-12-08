class BootScene extends Phaser.Scene {
  constructor(){super("BootScene")}
  create(){
    const g=this.add.graphics();
    // Sprites temporários desenhados em pixel-art vetorial; podem ser substituídos por spritesheets.
    g.fillStyle(0x315d50);g.fillRect(0,0,32,40);g.fillStyle(0xf0c99b);g.fillRect(7,0,18,15);
    g.fillStyle(0x26344b);g.fillRect(4,15,24,22);g.fillStyle(0xe9bd64);g.fillRect(3,17,5,15);
    g.generateTexture("student",32,40);g.destroy();
    this.scene.start("SchoolScene");
  }
}
