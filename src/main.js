
import * as pc from 'playcanvas';
import './style.css';

import { createWorld } from './world.js';
import { createInput } from './input.js';

const container = document.getElementById('game-container');

const canvas = document.createElement('canvas');
canvas.id = 'game-canvas';
container.appendChild(canvas);

const app = new pc.Application(canvas, {
  graphicsDeviceOptions: {
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance'
  }
});

app.setCanvasFillMode(pc.FILLMODE_FILL_WINDOW);
app.setCanvasResolution(pc.RESOLUTION_AUTO);

app.graphicsDevice.maxPixelRatio = Math.min(
  window.devicePixelRatio || 1,
  2
);

app.scene.ambientLight = new pc.Color(0.55, 0.55, 0.55);

app.start();

// =====================================
// WORLD
// =====================================

createWorld(app);

// =====================================
// LIGHTING
// =====================================

const sunlight = new pc.Entity('Sunlight');

sunlight.addComponent('light', {
  type: 'directional',
  color: new pc.Color(1, 0.95, 0.85),
  intensity: 1.5,
  castShadows: true,
  shadowResolution: 1024
});

sunlight.setLocalEulerAngles(45, 35, 0);
app.root.addChild(sunlight);

// =====================================
// CAMERA
// =====================================

const camera = new pc.Entity('Main Camera');

camera.addComponent('camera', {
  clearColor: new pc.Color(0.35, 0.58, 0.78),
  fov: 55,
  nearClip: 0.1,
  farClip: 500
});

camera.setLocalPosition(0, 42, 55);
camera.lookAt(0, 0, 0);

app.root.addChild(camera);

// =====================================
// PLAYER
// =====================================

const player = new pc.Entity('Player');

const playerMaterial = new pc.StandardMaterial();
playerMaterial.diffuse = new pc.Color(0.05, 0.2, 0.95);
playerMaterial.metalness = 0;
playerMaterial.gloss = 35;
playerMaterial.update();

player.addComponent('render', {
  type: 'capsule',
  material: playerMaterial
});

player.setLocalScale(1.2, 2, 1.2);
player.setLocalPosition(0, 1.1, 12);

app.root.addChild(player);

// =====================================
// FOOTBALL
// =====================================

const ball = new pc.Entity('Football');

const ballMaterial = new pc.StandardMaterial();
ballMaterial.diffuse = new pc.Color(1, 1, 1);
ballMaterial.gloss = 80;
ballMaterial.update();

ball.addComponent('render', {
  type: 'sphere',
  material: ballMaterial
});

ball.setLocalScale(0.65, 0.65, 0.65);
ball.setLocalPosition(0, 0.4, 7);

app.root.addChild(ball);

// =====================================
// MOBILE CONTROLS
// =====================================

const controls = createInput(container);

// =====================================
// PLAYER MOVEMENT
// =====================================

const playerSpeed = 9;

app.on('update', function (dt) {
  let speed = playerSpeed;

  if (controls.sprint) {
    speed *= 1.6;
  }

  const movementX = controls.moveX * speed * dt;
  const movementZ = controls.moveY * speed * dt;

  const position = player.getLocalPosition().clone();

  position.x += movementX;
  position.z -= movementZ;

  position.x = pc.math.clamp(position.x, -48, 48);
  position.z = pc.math.clamp(position.z, -28, 28);

  player.setLocalPosition(position);

  // Face movement direction
  if (Math.abs(controls.moveX) + Math.abs(controls.moveY) > 0.1) {
    player.setLocalEulerAngles(
      0,
      Math.atan2(controls.moveX, controls.moveY) * 180 / Math.PI,
      0
    );
  }

  // Keep the football near the player
  const ballPosition = ball.getLocalPosition();

  if (controls.shoot) {
    ball.setLocalPosition(
      ballPosition.x,
      0.4,
      ballPosition.z - 0.25
    );
  }

  if (controls.pass) {
    ball.setLocalPosition(
      position.x,
      0.4,
      position.z - 2
    );
  }
});

// =====================================
// RESIZE
// =====================================

window.addEventListener('resize', () => {
  app.resizeCanvas();
});

console.log('Realistic Football Game Started!');