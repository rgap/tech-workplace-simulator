import { Physics } from 'phaser';

export class Player extends Physics.Arcade.Sprite {
  speed = 80; // px/s — with TILE=16, crosses a tile in ~0.2s
  cursors;
  wasd;
  controlsEnabled = true;

  constructor(scene, x, y) {
    super(scene, x, y, 'player');

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);

    // Hitbox covers only the feet area (bottom third of 16×24 sprite)
    // This creates the illusion of depth — player visually overlaps objects above him
    this.setSize(10, 8);
    this.setOffset(3, 15);

    // Render the player above furniture (depth 5) but below plants (depth 6)
    this.setDepth(5);

    if (scene.input.keyboard) {
      this.cursors = scene.input.keyboard.createCursorKeys();
      // WASD — use string names so we don't need the Phaser global
      this.wasd = scene.input.keyboard.addKeys({
        up:    'W',
        down:  'S',
        left:  'A',
        right: 'D',
      });
      // Remove WASD from Phaser's global capture so they can still be
      // typed into HTML input fields (e.g. the chat box)
      scene.input.keyboard.removeCapture('W,A,S,D');
    } else {
      throw new Error('Keyboard input is not available');
    }
  }

  setControlsEnabled(enabled) {
    this.controlsEnabled = enabled;
    if (!enabled) this.setVelocity(0);
  }

  update() {
    if (!this.controlsEnabled) return;

    this.setVelocity(0);

    const goLeft  = this.cursors.left.isDown  || this.wasd.left.isDown;
    const goRight = this.cursors.right.isDown || this.wasd.right.isDown;
    const goUp    = this.cursors.up.isDown    || this.wasd.up.isDown;
    const goDown  = this.cursors.down.isDown  || this.wasd.down.isDown;

    if (goLeft)       this.setVelocityX(-this.speed);
    else if (goRight) this.setVelocityX(this.speed);

    if (goUp)         this.setVelocityY(-this.speed);
    else if (goDown)  this.setVelocityY(this.speed);

    // Normalize diagonal so it isn't faster
    if (this.body && this.body.velocity.length() > 0) {
      this.body.velocity.normalize().scale(this.speed);
    }
  }
}
