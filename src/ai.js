export function updateTeamAI(teams, ball, controlledPlayer, dt) {
  const ballPos = ball.getLocalPosition();

  function moveTowards(player, target, speed) {
    const pos = player.getLocalPosition().clone();

    const dx = target.x - pos.x;
    const dz = target.z - pos.z;

    const distance = Math.hypot(dx, dz);

    if (distance < 1.8) return;

    const step = Math.min(speed * dt, distance - 1.8);

    pos.x += (dx / distance) * step;
    pos.z += (dz / distance) * step;

    pos.x = Math.max(-48, Math.min(48, pos.x));
    pos.z = Math.max(-28, Math.min(28, pos.z));

    player.setLocalPosition(pos);

    const angle = Math.atan2(dx, dz) * 180 / Math.PI;
    player.setLocalEulerAngles(0, angle, 0);
  }

  // Opponent AI: move towards the ball
  teams.awayTeam.forEach((player, index) => {
    const pos = player.getLocalPosition();

    const distance = Math.hypot(
      ballPos.x - pos.x,
      ballPos.z - pos.z
    );

    if (distance < 35) {
      moveTowards(player, ballPos, 3.2);
    }
  });

  // Home teammates: closest two support the attack
  const teammates = teams.homeTeam
    .filter(player => player !== controlledPlayer)
    .map(player => {
      const pos = player.getLocalPosition();

      return {
        player,
        distance: Math.hypot(
          ballPos.x - pos.x,
          ballPos.z - pos.z
        )
      };
    })
    .sort((a, b) => a.distance - b.distance);

  teammates.slice(0, 2).forEach(item => {
    if (item.distance < 25) {
      moveTowards(item.player, ballPos, 2.6);
    }
  });
}
