// Task 3: bank-account
// Protect the data: only the methods can change it.
//
// - owner is a readonly field from the constructor.
// - The money and the number of operations are private fields.
// - deposit(amount) adds money. withdraw(amount) returns false when there is not enough money.
// - balance and operations are getters. Only successful actions are operations.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// false
// true
// Ana
// 60
// 3

// Write the class BankAccount here.


class BankAccount {
  readonly owner: string;
  private money = 0;
  private operationsCount = 0;

  constructor(owner: string) {
    this.owner = owner;
  }

  deposit(amount: number) {
    this.money += amount;
    this.operationsCount++;
  }

  withdraw(amount: number) {
    if (amount > this.money) {
      return false;
    }

    this.money -= amount;
    this.operationsCount++;
    return true;
  }

  get balance() {
    return this.money;
  }

  get operations() {
    return this.operationsCount;
  }
}

const account = new BankAccount("Ana");

account.deposit(50);
account.deposit(30);

console.log(account.withdraw(100));
console.log(account.withdraw(20));
console.log(account.owner);
console.log(account.balance);
console.log(account.operations);
