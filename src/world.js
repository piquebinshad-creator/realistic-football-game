
import * as pc from 'playcanvas';

export function createWorld(app) {
  const world = new pc.Entity('Football World');
  app.root.addChild(world);

  function createBox(name, position, scale, color) {
    const entity = new pc.Entity(name);

    const material = new pc.StandardMaterial();
    material.diffuse = new pc.Color(
      color[0],
      color[1],
      color[2]
    );
    material.metalness = 0;
    material.gloss = 0;
    material.update();

    entity.addComponent('render', {
      type: 'box',
      material
    });

    entity.setLocalPosition(...position);
    entity.setLocalScale(...scale);

    world.addChild(entity);
    return entity;
  }

  // FOOTBALL PITCH
  createBox(
    'Football Field',
    [0, -0.2, 0],
    [110, 0.4, 72],
    [0.08, 0.36, 0.12]
  );

  // OUTER FIELD LINES
  const white = [0.95, 0.95, 0.9];

  createBox('Top Boundary', [0, 0.015, -30], [100, 0.04, 0.18], white);
  createBox('Bottom Boundary', [0, 0.015, 30], [100, 0.04, 0.18], white);
  createBox('Left Boundary', [-50, 0.015, 0], [0.18, 0.04, 60], white);
  createBox('Right Boundary', [50, 0.015, 0], [0.18, 0.04, 60], white);

  // CENTER LINE
  createBox(
    'Center Line',
    [0, 0.025, 0],
    [0.16, 0.04, 60],
    white
  );

  // CENTER CIRCLE
  const segments = 48;
  const radius = 9;

  for (let i = 0; i < segments; i++) {
    const angle1 = (i / segments) * Math.PI * 2;
    const angle2 = ((i + 1) / segments) * Math.PI * 2;

    const x1 = Math.cos(angle1) * radius;
    const z1 = Math.sin(angle1) * radius;
    const x2 = Math.cos(angle2) * radius;
    const z2 = Math.sin(angle2) * radius;

    const dx = x2 - x1;
    const dz = z2 - z1;
    const length = Math.hypot(dx, dz);
    const angle = Math.atan2(-dz, dx);

    const segment = createBox(
      'Center Circle Line',
      [(x1 + x2) / 2, 0.04, (z1 + z2) / 2],
      [length, 0.04, 0.12],
      white
    );

    segment.setLocalEulerAngles(0, angle * 180 / Math.PI, 0);
  }

  // PENALTY BOXES
  function createPenaltyBox(x, direction) {
    createBox(
      'Penalty Front Line',
      [x, 0.025, 0],
      [0.15, 0.04, 36],
      white
    );

    createBox(
      'Penalty Top Line',
      [x + direction * 16, 0.025, -18],
      [32, 0.04, 0.15],
      white
    );

    createBox(
      'Penalty Bottom Line',
      [x + direction * 16, 0.025, 18],
      [32, 0.04, 0.15],
      white
    );
  }

  createPenaltyBox(-50, 1);
  createPenaltyBox(50, -1);

  // GOAL POSTS
  function createGoal(x, direction) {
    const goalWidth = 14;
    const goalHeight = 4.5;

    createBox(
      'Goal Left Post',
      [x, goalHeight / 2, -goalWidth / 2],
      [0.35, goalHeight, 0.35],
      white
    );

    createBox(
      'Goal Right Post',
      [x, goalHeight / 2, goalWidth / 2],
      [0.35, goalHeight, 0.35],
      white
    );

    createBox(
      'Goal Crossbar',
      [x, goalHeight, 0],
      [0.35, 0.35, goalWidth],
      white
    );

    // Goal net frame
    createBox(
      'Goal Net Top',
      [x + direction * 3, goalHeight, 0],
      [0.15, 0.15, goalWidth],
      [0.8, 0.8, 0.8]
    );

    createBox(
      'Goal Net Bottom',
      [x + direction * 3, 0.1, 0],
      [0.15, 0.15, goalWidth],
      [0.8, 0.8, 0.8]
    );
  }

  createGoal(-50, -1);
  createGoal(50, 1);

  return world;
}