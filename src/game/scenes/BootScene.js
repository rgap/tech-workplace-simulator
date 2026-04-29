import { Scene } from 'phaser';

// Each pixel unit in pixel-art space
const PX = 1;

export class BootScene extends Scene {
  constructor() { super('BootScene'); }
  preload() {}

  create() {
    this._makePlayer();
    this._makeFloorWood();
    this._makeFloorCarpet();
    this._makeWall();
    this._makeWallCorner();
    this._makeDesk();
    this._makeConfTable();
    this._makePlant();
    this._makeRug();
    this._makeChair();
    this.scene.start('MainScene');
  }

  // ── Pixel-art helpers ──────────────────────────────
  _px(g, color, x, y, w = 1, h = 1) {
    g.fillStyle(color, 1);
    g.fillRect(x * PX, y * PX, w * PX, h * PX);
  }

  // ── Player (16×24) ─────────────────────────────────
  _makePlayer() {
    const g = this.add.graphics();
    const p = this._px.bind(null, g);

    // Shadow
    g.fillStyle(0x000000, 0.22);
    g.fillEllipse(8, 23, 14, 4);

    // Hair (top)
    p(0x3b2409,  2,0, 12,3);
    p(0x3b2409,  1,1,  2,1);
    p(0x3b2409, 13,1,  2,1);
    p(0x4e3010,  3,0,  3,1); // highlight
    p(0x4e3010,  8,0,  2,1);

    // Skin – face area rows 2-8
    p(0xffcba4,  3,2, 10,7);
    p(0xffcba4,  2,3,  1,5);
    p(0xffcba4, 13,3,  1,5);

    // Eyes row 5
    p(0x1a0800,  4,5,  2,2);
    p(0x1a0800, 10,5,  2,2);
    p(0xffffff,  4,5,  1,1); // gleam
    p(0xffffff, 10,5,  1,1);

    // Mouth row 8
    p(0xd4806a,  5,8,  6,1);
    p(0xff9999,  6,8,  4,1);

    // Ears
    p(0xffcba4,  1,5,  2,2);
    p(0xffcba4, 13,5,  2,2);

    // Shirt rows 9-17
    p(0x5a50ee,  2, 9, 12, 9);
    p(0x4a42d8,  2,15, 12, 3); // shadow lower shirt
    p(0x7a72ff,  4, 9,  8, 2); // chest highlight
    // Collar
    p(0xffffff,  6, 9,  4, 2);
    // Sleeves side
    p(0x4a42d8,  1,10,  2,6);
    p(0x4a42d8, 13,10,  2,6);

    // Hands/arms rows 16-18
    p(0xffcba4,  1,16,  2,4);
    p(0xffcba4, 13,16,  2,4);

    // Legs rows 18-23
    p(0x2d2380,  3,18,  4,6);
    p(0x2d2380,  9,18,  4,6);
    p(0x22196e,  3,22,  4,2);
    p(0x22196e,  9,22,  4,2);
    // Shoes
    p(0x1a1008,  2,23,  6,1);
    p(0x1a1008,  8,23,  6,1);

    g.generateTexture('player', 16, 24);
    g.destroy();
  }

  // ── Floor wood (16×16) ─────────────────────────────
  _makeFloorWood() {
    const g = this.add.graphics();
    const p = this._px.bind(null, g);

    // Base plank A
    p(0xc9914a,  0,0, 16, 8);
    p(0xb87d36,  0,0, 16, 1); // top edge
    p(0xd9a05a,  0,1,  7, 2); // highlight plank A
    p(0xd9a05a,  9,1,  7, 2);
    p(0xa06828,  0,7, 16, 1); // bottom edge

    // Base plank B (offset)
    p(0xc08438,  0,8, 16, 8);
    p(0xaa7030,  0,8, 16, 1); // top edge
    p(0xd09040,  2,9,  5, 2); // highlight plank B
    p(0xd09040, 10,9,  5, 2);
    p(0x946020,  0,15, 16, 1); // bottom edge

    // Vertical seams
    p(0x905820,  7,0,  1,8);
    p(0x905820,  0,8,  1,8);
    p(0x905820, 13,8,  1,8);

    g.generateTexture('floor_wood', 16, 16);
    g.destroy();
  }

  // ── Floor carpet (16×16) ───────────────────────────
  _makeFloorCarpet() {
    const g = this.add.graphics();
    const p = this._px.bind(null, g);

    p(0x2e7d68,  0,0, 16,16);
    p(0x3d9a80,  0,0,  8, 8);
    p(0x3d9a80,  8,8,  8, 8);
    p(0x23624e,  8,0,  8, 8);
    p(0x23624e,  0,8,  8, 8);
    // Subtle cross
    p(0x48b090,  7,0,  2,16);
    p(0x48b090,  0,7, 16, 2);
    // Corners
    p(0x5ac8a8,  0,0,  2, 2);
    p(0x5ac8a8, 14,0,  2, 2);
    p(0x5ac8a8,  0,14,  2, 2);
    p(0x5ac8a8, 14,14,  2, 2);

    g.generateTexture('floor_carpet', 16, 16);
    g.destroy();
  }

  // ── Wall tile (16×16) ──────────────────────────────
  _makeWall() {
    const g = this.add.graphics();
    const p = this._px.bind(null, g);

    // Stone blocks pattern
    p(0x3d3260,  0,0, 16,16);
    // Mortar lines
    p(0x2a2045,  0,0, 16, 1);
    p(0x2a2045,  0,8, 16, 1);
    p(0x2a2045,  0,15,16, 1);
    p(0x2a2045,  0,0,  1,16);
    p(0x2a2045,  8,8,  1, 8);
    p(0x2a2045, 15,0,  1,16);
    // Block highlights
    p(0x4e4278,  1,1,  6, 6);
    p(0x4e4278,  9,1,  5, 6);
    p(0x4e4278,  1,9,  6, 5);
    p(0x4e4278,  9,9,  5, 5);
    // Top-left corner gleam
    p(0x5e52a0,  1,1,  2,1);
    p(0x5e52a0,  1,1,  1,2);
    p(0x5e52a0,  9,1,  2,1);

    g.generateTexture('wall', 16, 16);
    g.destroy();
  }

  // ── Wall corner (16×16) ────────────────────────────
  _makeWallCorner() {
    const g = this.add.graphics();
    // same as wall but slightly different highlight
    const p = this._px.bind(null, g);
    p(0x32275a,  0,0, 16,16);
    p(0x1e1840,  0,0, 16, 1);
    p(0x1e1840,  0,0,  1,16);
    p(0x4e4278,  1,1, 14,14);
    p(0x6050a8,  1,1,  4,1);
    p(0x6050a8,  1,1,  1,4);
    g.generateTexture('wall_corner', 16, 16);
    g.destroy();
  }

  // ── Desk (32×24) ───────────────────────────────────
  _makeDesk() {
    const g = this.add.graphics();
    const p = this._px.bind(null, g);

    // Desk surface
    p(0x7a5230,  0,0, 32,24);
    p(0x9a6a40,  1,1, 30,10); // top surface
    p(0x5a3a18,  0,20,32, 4); // front face
    p(0x4a2a0a,  0,23,32, 1); // bottom edge

    // Monitor base
    p(0x1e1e2e,  10,2, 12,14);
    p(0x0e0e1e,  11,3, 10,12);
    // Screen content (code lines)
    p(0x00e0ff,  12,4,  8, 1);
    p(0x00b0cc,  12,6,  6, 1);
    p(0x80ffc0,  12,8,  7, 1);
    p(0xffcc00,  12,10, 4, 1);
    p(0x00e0ff,  12,12, 5, 1);
    // Monitor stand
    p(0x2e2e3e,  15,16, 2, 4);
    p(0x2e2e3e,  12,19, 8, 2);
    // Keyboard
    p(0xaaaaaa,   9,18,14, 4);
    p(0x888888,  10,19,12, 2);
    p(0x999999,  10,18,12, 1);
    // Mouse
    p(0xcccccc,  25,18, 4, 5);
    p(0xaaaaaa,  26,19, 2, 3);
    // Coffee mug
    p(0xe05020,   2,18, 4, 5);
    p(0xffe0d0,   3,19, 2, 3);
    p(0xe05020,   5,20, 2, 2);

    g.generateTexture('desk', 32, 24);
    g.destroy();
  }

  // ── Conference table (64×32) ───────────────────────
  _makeConfTable() {
    const g = this.add.graphics();
    const p = this._px.bind(null, g);

    // Table top
    p(0x1a5560,  0,0, 64,32);
    p(0x246878,  1,1, 62,20); // surface
    p(0x0d3845,  0,28,64, 4); // front face
    p(0x0d3845,  0,0,  1,32); // left
    p(0x0d3845, 63,0,  1,32); // right
    // Surface highlight
    p(0x2e7a8c,  2,2, 60, 4);
    p(0x3a8a9e,  2,2,  4, 4);
    // Center line
    p(0x1e6878, 32,2,  1,18);
    // Chairs (represented as dark bumps along top/bottom)
    for (let cx = 6; cx < 58; cx += 10) {
      p(0x0a2a35, cx, 0, 6, 2);   // chair top
      p(0x0a2a35, cx,27, 6, 4);   // chair bottom
    }
    // Laptop icons on table
    p(0x1e1e2e, 12, 6,  8, 6);
    p(0x0066ff, 13, 7,  6, 4);
    p(0x1e1e2e, 42, 6,  8, 6);
    p(0x00ff88, 43, 7,  6, 4);

    g.generateTexture('conf_table', 64, 32);
    g.destroy();
  }

  // ── Plant (16×20) ──────────────────────────────────
  _makePlant() {
    const g = this.add.graphics();
    const p = this._px.bind(null, g);

    // Pot
    p(0xcc3a0e,  4,14, 8, 6);
    p(0xff6644,  5,14, 6, 2);
    p(0x992200,  4,18, 8, 2);
    p(0x662200,  3,13,10, 2);
    // Soil
    p(0x4a2a0a,  5,14, 6, 2);
    // Stem
    p(0x2a6a20,  7, 8,  2, 6);
    // Leaves
    p(0x2a8430,  3, 4, 10,8);
    p(0x1a6420,  3,4,  1,8);
    p(0x1a6420, 12,4,  1,8);
    p(0x1a6420,  3,4, 10,1);
    p(0x36a040,  5,5,  6,4); // highlight
    p(0x2a8430,  1,7, 14,4); // wide middle
    p(0x48b850,  5,8,  4,2); // bright spot
    // Berries
    p(0xff3333,  4,6,  2,2);
    p(0xff3333, 10,7,  2,2);

    g.generateTexture('plant', 16, 20);
    g.destroy();
  }

  // ── Decorative rug (48×32) ─────────────────────────
  _makeRug() {
    const g = this.add.graphics();
    const p = this._px.bind(null, g);

    p(0x6030c0,  0,0, 48,32);
    p(0x7040d0,  2,2, 44,28);
    // Border pattern
    p(0x9060f0,  2,2, 44, 2);
    p(0x9060f0,  2,28,44, 2);
    p(0x9060f0,  2,2,  2,28);
    p(0x9060f0, 44,2,  2,28);
    // Center diamond
    p(0x8050e8, 18, 8, 12,16);
    p(0x9870f8, 20,10,  8,12);
    p(0xb090ff, 22,14,  4, 4);
    // Corner accents
    p(0xb090ff,  4, 4,  4,4);
    p(0xb090ff, 40, 4,  4,4);
    p(0xb090ff,  4,24,  4,4);
    p(0xb090ff, 40,24,  4,4);

    g.generateTexture('rug', 48, 32);
    g.destroy();
  }

  // ── Chair (12×12) ──────────────────────────────────
  _makeChair() {
    const g = this.add.graphics();
    const p = this._px.bind(null, g);

    // Seat
    p(0x4a3a80,  1,4, 10, 7);
    p(0x5a4a90,  2,4,  8, 5);
    p(0x3a2a60,  1,9, 10, 2);
    // Back
    p(0x4a3a80,  1,0, 10, 5);
    p(0x5a4a90,  2,1,  8, 3);
    p(0x3a2a60,  1,0, 10, 1);
    // Legs
    p(0x2a1a40,  1,10, 2, 2);
    p(0x2a1a40,  9,10, 2, 2);

    g.generateTexture('chair', 12, 12);
    g.destroy();
  }
}
