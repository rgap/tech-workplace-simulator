import { AUTO } from 'phaser';
import { BootScene } from './scenes/BootScene';
import { MainScene } from './scenes/MainScene';

export const GameConfig = {
  type: AUTO,
  width: window.innerWidth,
  height: window.innerHeight - 52,
  parent: 'game-container',
  backgroundColor: '#141220',
  pixelArt: true, // GatherTown has a pixelated look
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0, x: 0 }, // Top-down game, no gravity
      debug: false
    }
  },
  scene: [BootScene, MainScene]
};
