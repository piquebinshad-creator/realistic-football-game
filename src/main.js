
import * as pc from 'playcanvas';
import './style.css';

import { createWorld } from './world.js';
import { createInput } from './input.js';
import { createTeams } from './teams.js';
import { updateTeamAI } from './ai.js';
import { createBallPhysics } from './physics.js';
import { updateBallControl } from './ballControl.js';
import { updatePlayerAnimation } from './animation.js';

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
app.graphicsDevice.maxPixelRatio = Math.min(window.devicePixelRatio || 1, 2);

app.scene.ambientLight = new pc.Color(0.55, 0.55, 0.55);
app.start();

createWorld(app);

// LIGHT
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

// CAMERA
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

// TEAMS
const teams = createTeams(app);
const player = teams.homeTeam[9];

// BALL
const ball = new pc.Entity('Football');
const ballMat = new pc.StandardMaterial();
ballMat.diffuse = new pc.Color(1, 1, 1);
ballMat.gloss = 80;
ballMat.update();

ball.addComponent('render', {
  type: 'sphere',
  material: ballMat
});

ball.setLocalScale(0.65, 0.65, 0.65);
ball.setLocalPosition(0, 0.4, -10);
app.root.addChild(ball);

const ballPhysics = createBallPhysics(ball);
const controls = createInput(container);

let wasShooting = false;
let wasPassing = false;

app.on('update', dt => {
  const moving =
    Math.abs(controls.moveX) + Math.abs(controls.moveY) > 0.1;

  const speed = controls.sprint ? 14 : 9;
  const pos = player.getLocalPosition().clone();

  pos.x += controls.moveX * speed * dt;
  pos.z -= controls.moveY * speed * dt;

  pos.x = pc.math.clamp(pos.x, -48, 48);
  pos.z = pc.math.clamp(pos.z, -28, 28);

  player.setLocalPosition(pos);

  if (moving) {
    const angle = Math.atan2(controls.moveX, controls.moveY) * 180 / Math.PI;
    player.setLocalEulerAngles(0, angle, 0);
  }

  // PLAYER ANIMATION
  updatePlayerAnimation(player, moving, dt);

  // AI
  updateTeamAI(teams, ball, player, dt);

  // SHOOT
  if (controls.shoot && !wasShooting) {
    const direction = player.forward.clone();
    ball.setLocalPosition(
      pos.x + direction.x * 1.5,
      0.4,
      pos.z + direction.z * 1.5
    );
    ballPhysics.kick(direction, 20);
  }

  // PASS
  if (controls.pass && !wasPassing && !controls.shoot) {
    const direction = player.forward.clone();
    ball.setLocalPosition(
      pos.x + direction.x * 1.2,
      0.4,
      pos.z + direction.z * 1.2
    );
    ballPhysics.kick(direction, 9);
  }

  wasShooting = controls.shoot;
  wasPassing = controls.pass;

  ballPhysics.update(dt);

  if (!controls.shoot && !controls.pass) {
    updateBallControl(ball, player, ballPhysics, dt);
  }
});

window.addEventListener('resize', () => app.resizeCanvas());

console.log('Football Animation System Loaded!');
