// Task 4: score-board
// A small project: private list, methods and getters.
//
// - players is a private array of Player.
// - addPlayer(name) adds a player with 0 points.
// - addPoints(name, points) adds points. Unknown names are ignored.
// - The getter leader returns the player with the most points, or undefined when there are no players.
// - The getter total returns all points together.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// nobody
// Max
// 35

interface Player {
  name: string;
  points: number;
}

// Write the class ScoreBoard here.

const board = new ScoreBoard();
console.log(board.leader?.name ?? "nobody");

board.addPlayer("Ana");
board.addPlayer("Max");
board.addPoints("Ana", 10);
board.addPoints("Max", 25);
board.addPoints("Ira", 99);

console.log(board.leader?.name);
console.log(board.total);
