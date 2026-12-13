
export function updateBallControl(
  ball,
  player,
  ballPhysics,
  dt
) {
  const ballPos = ball.getLocalPosition().clone();
  const playerPos = player.getLocalPosition().clone();

  const dx = ballPos.x - playerPos.x;
  const dz = ballPos.z - playerPos.z;

  const distance = Math.sqrt(dx * dx + dz * dz);

  // Player is close enough to control the ball
  if (distance < 1.8 && ballPos.y < 1.2) {
    const forward = player.forward.clone();

    const target = playerPos.clone().add(
      forward.mulScalar(1.25)
    );

    const blend = Math.min(dt * 8, 1);

    ballPos.x += (target.x - ballPos.x) * blend;
    ballPos.z += (target.z - ballPos.z) * blend;

    ball.setLocalPosition(ballPos);

    ballPhysics.velocity.x *= 0.8;
    ballPhysics.velocity.z *= 0.8;
  }
}
