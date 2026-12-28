// Task 8: lost-this
// When you pass a method as a callback, this is lost.
//
// - Run the code first and read the error.
// - Change greet into a field with an arrow function: greet = (): void => { ... };
// - Do not change the code under the class.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Hello, Ana
// Hello, Ana

class Greeter {
  constructor(private name: string) {}

  greet = (): void => {
    console.log("Hello, " + this.name);
  };
}

  // This method loses "this" when it is passed as a callback. Fix it.

function run(callback: () => void): void {
  callback();
}

const greeter = new Greeter("Ana");


greeter.greet();
run(greeter.greet);


