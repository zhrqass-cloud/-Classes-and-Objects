// Task 5: short-constructor
// TypeScript can create and fill fields from the constructor parameters.
//
// - Write User with the short constructor: constructor(readonly id: number, public name: string) {}
// - The method rename(newName) changes name.
// - The function changeId at the bottom must be an error. tsc complains until id is readonly.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 1
// Anna

// Write the class User here.

class User {
  constructor(readonly id: number, public name: string) {}

  rename(newName: string): void {
    this.name = newName;
  }
}



const user = new User(1, "Ana");

user.rename("Anna");

console.log(user.id);
console.log(user.name);

// Never called. It only checks that id cannot be changed.
function changeId(person: User): void {
  // @ts-expect-error: id is readonly
  person.id = 2;
}
