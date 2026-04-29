import { Game } from 'phaser';
import { GameConfig } from './game/Game';

// Bootstrap the game directly, as type="module" runs after DOM is ready
new Game(GameConfig);
