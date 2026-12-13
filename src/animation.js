
export function updatePlayerAnimation(player, isMoving, dt) {
  if (!player.userData) {
    player.userData = {
      walkTime: 0,
      parts: player.children
    };
  }

  const data = player.userData;

  if (isMoving) {
    data.walkTime += dt * 9;
  } else {
    data.walkTime *= 0.85;
  }

  const swing = Math.sin(data.walkTime) * 0.35;

  // Animate legs and arms
  data.parts.forEach(part => {
    const name = part.name.toLowerCase();

    if (name.includes('leg')) {
      part.setLocalEulerAngles(swing * 35, 0, 0);
    }

    if (name.includes('arm')) {
      part.setLocalEulerAngles(-swing * 25, 0, 0);
    }
  });
}
