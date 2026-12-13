
import { createPlayer } from './player.js';

export function createTeams(app) {
  const homeTeam = [];
  const awayTeam = [];

  // 4-3-3 Formation
  const formation = [
    [0, 0, 25],       // Goalkeeper
    [-20, 0, 15],     // Left Back
    [-7, 0, 16],      // Center Back
    [7, 0, 16],       // Center Back
    [20, 0, 15],      // Right Back
    [-15, 0, 5],      // Midfielder
    [0, 0, 7],        // Midfielder
    [15, 0, 5],       // Midfielder
    [-17, 0, -9],     // Left Forward
    [0, 0, -12],      // Striker
    [17, 0, -9]       // Right Forward
  ];

  // HOME TEAM
  formation.forEach((position, index) => {
    const player = createPlayer(app, [0.05, 0.2, 0.9]);

    player.name = `Home Player ${index + 1}`;
    player.setLocalPosition(
      position[0],
      position[1],
      position[2]
    );

    homeTeam.push(player);
  });

  // AWAY TEAM
  formation.forEach((position, index) => {
    const player = createPlayer(app, [0.9, 0.08, 0.05]);

    player.name = `Away Player ${index + 1}`;
    player.setLocalPosition(
      -position[0],
      position[1],
      -position[2]
    );

    awayTeam.push(player);
  });

  return {
    homeTeam,
    awayTeam
  };
}