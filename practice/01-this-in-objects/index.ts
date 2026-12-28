// Task 1: this-in-objects
// A function inside an object is a method. this means: the object before the dot.
//
// - total() returns price times count. Use this.
// - label() returns this text: "Keyboard x 2 = 80". Use this and total().
// - Do not write the numbers 40 or 2 inside the methods.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 80
// Keyboard x 2 = 80
// 120

const product = {
  title: "Keyboard",
  price: 40,
  count: 2,

  // Write the methods total and label here.
};

console.log(product.total());
console.log(product.label());

product.count = 3;
console.log(product.total());
