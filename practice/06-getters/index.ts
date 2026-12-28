// Task 6: getters
// A getter is a method that you read like a field.
//
// - get count() returns the number of items.
// - get total() returns the sum of all prices. reduce helps.
// - Do not store count or total in fields.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 2
// 14

interface Item {
  title: string;
  price: number;
}

class Cart {
  private items: Item[] = [];

  add(item: Item): void {
    this.items.push(item);
  }

  // Write the getters count and total here.

  get count(){
    return this.items.length;
  }


  get total() {
    return this.items.reduce((sum,i)=> sum +i.price,0);
  }
}

const cart = new Cart();
cart.add({ title: "Book", price: 12 });
cart.add({ title: "Pen", price: 2 });

console.log(cart.count);
console.log(cart.total);
