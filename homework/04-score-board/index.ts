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
class ScoreBoard {
  private players: Player[] = [];

  addPlayer(name: string) {
    this.players.push({
      name: name,
      points: 0
    });
  }

  addPoints(name: string, points: number) {
    const player = this.players.find(p => p.name === name);

    if (player) {
      player.points += points;
    }
  }

  get leader() {
    return this.players.reduce<Player | undefined>((best, player) => {
      if (!best || player.points > best.points) {
        return player;
      }
      return best;
    }, undefined);
  }

  get total() {
    return this.players.reduce((sum, player) => sum + player.points, 0);
  }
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
