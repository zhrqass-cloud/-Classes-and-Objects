// Task 1: rectangle
// Fields, getters and a method.
//
// - The constructor takes width and height and they are private readonly.
// - area and perimeter are getters. isSquare() returns true or false.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 20
// 18
// true
// false

// Write the class Rectangle here.

class Rectangle {
  constructor(
    private readonly width: number,
    private readonly height: number
  ) {}

  get area(): number {
    return this.width * this.height;
  }

  get perimeter(): number {
    return 2 * (this.width + this.height);
  }

  isSquare(): boolean {
    return this.width === this.height;
  }
}

const room = new Rectangle(4, 5);
const tile = new Rectangle(2, 2);

console.log(room.area);
console.log(room.perimeter);
console.log(tile.isSquare());
console.log(room.isSquare());