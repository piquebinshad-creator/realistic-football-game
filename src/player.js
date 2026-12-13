
import * as pc from 'playcanvas';

export function createPlayer(app, shirtColor = [0.05, 0.2, 0.9]) {
  const player = new pc.Entity('Football Player');

  function material(color) {
    const mat = new pc.StandardMaterial();
    mat.diffuse = new pc.Color(...color);
    mat.gloss = 35;
    mat.update();
    return mat;
  }

  const shirtMat = material(shirtColor);
  const skinMat = material([0.75, 0.48, 0.32]);
  const shortsMat = material([0.08, 0.08, 0.1]);
  const socksMat = material([0.9, 0.9, 0.9]);
  const bootMat = material([0.04, 0.04, 0.04]);

  function part(name, type, position, scale, mat) {
    const entity = new pc.Entity(name);

    entity.addComponent('render', {
      type,
      material: mat
    });

    entity.setLocalPosition(...position);
    entity.setLocalScale(...scale);
    player.addChild(entity);

    return entity;
  }

  // BODY
  part('Jersey', 'capsule', [0, 1.25, 0], [0.65, 0.85, 0.4], shirtMat);

  // HEAD
  part('Head', 'sphere', [0, 2.12, 0], [0.36, 0.4, 0.36], skinMat);

  // SHORTS
  part('Shorts', 'box', [0, 0.77, 0], [0.65, 0.38, 0.42], shortsMat);

  // ARMS
  part('Left Arm', 'capsule', [-0.43, 1.3, 0], [0.2, 0.65, 0.2], skinMat);
  part('Right Arm', 'capsule', [0.43, 1.3, 0], [0.2, 0.65, 0.2], skinMat);

  // LEGS
  part('Left Leg', 'capsule', [-0.19, 0.38, 0], [0.22, 0.72, 0.22], skinMat);
  part('Right Leg', 'capsule', [0.19, 0.38, 0], [0.22, 0.72, 0.22], skinMat);

  // SOCKS
  part('Left Sock', 'cylinder', [-0.19, 0.19, 0], [0.16, 0.38, 0.16], socksMat);
  part('Right Sock', 'cylinder', [0.19, 0.19, 0], [0.16, 0.38, 0.16], socksMat);

  // BOOTS
  part('Left Boot', 'box', [-0.19, 0.07, -0.12], [0.23, 0.13, 0.38], bootMat);
  part('Right Boot', 'box', [0.19, 0.07, -0.12], [0.23, 0.13, 0.38], bootMat);

  app.root.addChild(player);

  return player;
}