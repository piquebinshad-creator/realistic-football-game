
import * as pc from 'playcanvas';

export function createBallPhysics(ball) {
  const velocity = new pc.Vec3(0, 0, 0);
  const gravity = 0;
  const friction = 0.985;

  function kick(direction, power = 12) {
    const dir = direction.clone();
    dir.y = 0;

    if (dir.lengthSq() > 0) {
      dir.normalize();
      velocity.copy(dir).mulScalar(power);
      velocity.y = 2.5;
    }
  }

  function update(dt) {
    const pos = ball.getLocalPosition().clone();

    velocity.y -= 9.8 * dt;
    pos.add(velocity.clone().mulScalar(dt));

    if (pos.y < 0.4) {
      pos.y = 0.4;
      velocity.y = Math.abs(velocity.y) > 1
        ? Math.abs(velocity.y) * 0.35
        : 0;
    }

    velocity.x *= Math.pow(friction, dt * 60);
    velocity.z *= Math.pow(friction, dt * 60);

    if (Math.abs(velocity.y) < 0.15 && pos.y <= 0.4) {
      velocity.y = 0;
    }

    ball.setLocalPosition(pos);
  }

  return { kick, update, velocity };
}
