import { Scene, Input } from 'phaser';
import { Player } from '../entities/Player';

const TILE = 16;
const W    = 52;   // map tiles wide
const H    = 42;   // map tiles tall

export class MainScene extends Scene {
  player;
  walls;
  desks;
  interactionText;
  nameTag;
  chatOpen = false;
  xKey;
  /** Timestamp of last collision log (to throttle console output) */
  _lastCollisionLog = 0;

  constructor() { super('MainScene'); }

  create() {
    const worldW = W * TILE;  // 832
    const worldH = H * TILE;  // 672

    this.physics.world.setBounds(0, 0, worldW, worldH);
    this.cameras.main.setBounds(0, 0, worldW, worldH);
    this.cameras.main.setZoom(3.0); // Big pixels!
    this.cameras.main.setBackgroundColor('#141220');

    this.walls         = this.physics.add.staticGroup();
    this.desks         = this.physics.add.staticGroup();

    this._buildFloor(worldW, worldH);
    this._buildWalls();
    this._buildFurniture();

    // Player starts in the lobby
    this.player = new Player(this, 10 * TILE + 8, 10 * TILE + 8);
    // Solid collision with walls AND desks (desks are physical blockers)
    this.physics.add.collider(this.player, this.walls,  this._onWallCollision,  null, this);
    this.physics.add.collider(this.player, this.desks,  this._onDeskCollision,  null, this);

    // Separate overlap (with a larger sensor) for the chat proximity trigger
    this.xKey = this.input.keyboard.addKey('X');
    this.physics.add.overlap(this.player, this.desks, this._onDeskOverlap, null, this);

    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

    // Name tag
    this.nameTag = this.add.text(0, 0, 'Tú', {
      fontFamily: 'monospace',
      fontSize: '5px',
      color: '#ffffff',
      backgroundColor: '#5a50ee',
      padding: { x: 3, y: 1 },
    }).setOrigin(0.5, 1).setDepth(80);

    // Interaction hint
    this.interactionText = this.add.text(0, 0, '[X] Chatear', {
      fontFamily: 'monospace',
      fontSize: '5px',
      color: '#ffff00',
      backgroundColor: '#000000bb',
      padding: { x: 4, y: 2 },
    }).setOrigin(0.5, 1).setDepth(90).setVisible(false);

    window.addEventListener('chat:closed', () => {
      this.chatOpen = false;
      this.player.setControlsEnabled(true);
    });
  }

  update() {
    if (!this.chatOpen) this.player.update();

    this.nameTag.setPosition(this.player.x, this.player.y - 14);
    this.interactionText.setVisible(false);
  }

  // ── Floor ─────────────────────────────────────────
  _buildFloor(worldW, worldH) {
    // Wood floor everywhere
    this.add.tileSprite(worldW / 2, worldH / 2, worldW, worldH, 'floor_wood').setDepth(0);

    // Carpet zones for meeting rooms
    const carpets = [
      // East meeting room
      { x: 32 * TILE, y:  3 * TILE, w: 18 * TILE, h: 16 * TILE },
      // SW meeting room
      { x:  3 * TILE, y: 26 * TILE, w: 22 * TILE, h: 14 * TILE },
      // SE meeting room
      { x: 29 * TILE, y: 26 * TILE, w: 21 * TILE, h: 14 * TILE },
    ];
    carpets.forEach(z => {
      this.add.tileSprite(z.x + z.w / 2, z.y + z.h / 2, z.w, z.h, 'floor_carpet').setDepth(1);
    });

    // Rugs in open areas
    [
      [13 * TILE, 12 * TILE],
      [22 * TILE, 18 * TILE],
    ].forEach(([x, y]) => {
      this.add.image(x, y, 'rug').setDepth(1).setAlpha(0.75);
    });
  }

  // ── Walls ─────────────────────────────────────────
  _buildWalls() {
    // Outer border
    for (let x = 0; x < W; x++) {
      this._wall(x, 0);
      this._wall(x, H - 1);
    }
    for (let y = 1; y < H - 1; y++) {
      this._wall(0, y);
      this._wall(W - 1, y);
    }

    // Divider column (col 28), top half
    for (let y = 0; y <= 22; y++) this._wall(28, y);

    // Corridor gap at col 28, rows 9-13
    for (let y = 9; y <= 13; y++) this._removeWall(28, y);

    // Horizontal divider (row 23) all the way across
    for (let x = 1; x < W - 1; x++) this._wall(x, 23);

    // Corridor gap at row 23, cols 12-16
    for (let x = 12; x <= 16; x++) this._removeWall(x, 23);

    // Corridor gap at row 23, cols 33-37
    for (let x = 33; x <= 37; x++) this._removeWall(x, 23);
  }

  _wall(tx, ty) {
    const s = this.walls.create(
      tx * TILE + TILE / 2,
      ty * TILE + TILE / 2,
      'wall'
    );
    // Walls at depth 3 — below the player (depth 5) so the player
    // is always visible. Collision is handled by physics, not z-order.
    s.setDepth(3).refreshBody();
  }

  _removeWall(tx, ty) {
    const cx = tx * TILE + TILE / 2;
    const cy = ty * TILE + TILE / 2;
    const toRemove = [];
    this.walls.getChildren().forEach(child => {
      if (Math.abs(child.x - cx) < 2 && Math.abs(child.y - cy) < 2) {
        toRemove.push(child);
      }
    });
    // Destroy after iteration to avoid mutation-during-iteration bugs
    toRemove.forEach(child => child.destroy());
    // IMPORTANT: refresh the static body tree after removing tiles
    this.walls.refresh();
  }

  // ── Furniture ─────────────────────────────────────
  _buildFurniture() {
    // Open-plan desks (lobby)
    const lobbyDesks = [
      { tx:  5, ty:  5, room: 'Escritorio A1' },
      { tx:  9, ty:  5, room: 'Escritorio A2' },
      { tx: 13, ty:  5, room: 'Escritorio A3' },
      { tx: 18, ty:  5, room: 'Escritorio A4' },
      { tx: 22, ty:  5, room: 'Escritorio A5' },
      { tx:  5, ty: 11, room: 'Escritorio B1' },
      { tx:  9, ty: 11, room: 'Escritorio B2' },
      { tx: 13, ty: 11, room: 'Escritorio B3' },
      { tx: 18, ty: 11, room: 'Escritorio B4' },
      { tx: 22, ty: 11, room: 'Escritorio B5' },
      { tx:  5, ty: 17, room: 'Escritorio C1' },
      { tx:  9, ty: 17, room: 'Escritorio C2' },
      { tx: 13, ty: 17, room: 'Escritorio C3' },
      { tx: 18, ty: 17, room: 'Escritorio C4' },
      { tx: 22, ty: 17, room: 'Escritorio C5' },
    ];
    lobbyDesks.forEach(d => this._desk(d.tx, d.ty, d.room));

    // Conference tables
    this._confTable(36 * TILE, 10 * TILE, 'Sala de Conferencias');
    this._confTable(12 * TILE, 31 * TILE, 'Sala Beta');
    this._confTable(37 * TILE, 31 * TILE, 'Sala Gamma');

    // Chairs around conf tables
    this._chairs(36 * TILE, 10 * TILE);
    this._chairs(12 * TILE, 31 * TILE);
    this._chairs(37 * TILE, 31 * TILE);

    // Plants in corners
    // depth 6 = above player (5) so player walks "behind" them
    const plantSpots = [
      [2,2],[27,2],[2,21],[27,21],
      [30,2],[49,2],[30,21],[49,21],
      [2,25],[25,25],[30,25],[49,25],
      [2,40],[25,40],[30,40],[49,40],
    ];
    plantSpots.forEach(([tx, ty]) => {
      this.add.image(
        tx * TILE + TILE / 2,
        ty * TILE + TILE / 2,
        'plant'
      ).setDepth(6).setOrigin(0.5, 1);
    });

    // Room labels
    this._label(14 * TILE, 2 * TILE,  'Área de Trabajo');
    this._label(38 * TILE, 2 * TILE,  'Sala Este');
    this._label(13 * TILE, 25 * TILE, 'Sala Beta');
    this._label(38 * TILE, 25 * TILE, 'Sala Gamma');
  }

  _desk(tx, ty, roomName) {
    const s = this.desks.create(
      tx * TILE + 16,
      ty * TILE + 12,
      'desk'
    );
    // depth 4 = above floor/walls (3) but below player (5)
    // The player's head/body will visually overlap the desk from above —
    // that's intentional for a top-down depth illusion.
    s.setDepth(4).setData('roomName', roomName);
    // Body exactly matches the 32×24 desk sprite
    s.body.setSize(30, 22).setOffset(1, 1);
    s.refreshBody();
  }

  _confTable(x, y, roomName) {
    const s = this.desks.create(x, y, 'conf_table');
    s.setDepth(4).setData('roomName', roomName);
    // Body exactly matches the 64×32 conf_table sprite
    s.body.setSize(62, 30).setOffset(1, 1);
    s.refreshBody();
  }

  _chairs(cx, cy) {
    // depth 2 = above floor but below furniture (4) and player (5)
    const offsets = [
      [-40, 0], [40, 0],
      [-20, -20], [0, -20], [20, -20],
      [-20,  20], [0,  20], [20,  20],
    ];
    offsets.forEach(([dx, dy]) => {
      this.add.image(cx + dx, cy + dy, 'chair').setDepth(2).setAlpha(0.9);
    });
  }

  _label(x, y, text) {
    this.add.text(x, y, text, {
      fontFamily: 'monospace',
      fontSize: '5px',
      color: '#e0d8ff',
      backgroundColor: '#00000066',
      padding: { x: 4, y: 2 },
    }).setOrigin(0.5, 0.5).setDepth(15).setAlpha(0.9);
  }

  // ── Collision Logging ────────────────────────────
  _onWallCollision(player, wall) {
    const now = this.time.now;
    if (now - this._lastCollisionLog > 500) {
      console.log(`💥 Colisión: Pared en [${wall.x}, ${wall.y}]`);
      this._lastCollisionLog = now;
    }
  }

  _onDeskCollision(player, desk) {
    const now = this.time.now;
    if (now - this._lastCollisionLog > 500) {
      const room = desk.getData('roomName') || 'Escritorio genérico';
      console.log(`💥 Colisión: Mobiliario (${room})`);
      this._lastCollisionLog = now;
    }
  }

  // ── Overlap callback ───────────────────────────────
  _onDeskOverlap(player, desk) {
    if (this.chatOpen) return;
    this.interactionText.setPosition(player.x, player.y - 16);
    this.interactionText.setVisible(true);

    if (Input.Keyboard.JustDown(this.xKey)) {
      this._openChat(desk.getData('roomName') || 'Sala');
    }
  }

  _openChat(roomName) {
    this.chatOpen = true;
    this.player.setControlsEnabled(false);
    this.player.setVelocity(0);

    const badge = document.getElementById('hud-current-room');
    if (badge) badge.textContent = roomName;

    window.dispatchEvent(new CustomEvent('game:openChat', { detail: { roomName } }));
  }
}
