// Task 4: private-wallet
// Private data can be changed only by the methods of the class.
//
// - Add private before balance.
// - deposit adds money. withdraw takes money only if there is enough and returns true or false.
// - getBalance returns the balance.
// - The line under @ts-expect-error must be an error. tsc complains until balance is private.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// true
// false
// 70

// Make balance private. Then finish the three methods.
class Wallet {
  private balance = 0;

  deposit(amount: number): void {
    this.balance +=amount;
  }
   

   // returns false and changes nothing when there is not enough money
  withdraw(amount: number): boolean {
    if (amount > this.balance) {
      return false;
    }

    this.balance -= amount;
    return true;
  }

  getBalance(): number {
    return this.balance;
  }
}

const wallet = new Wallet();
wallet.deposit(100);

console.log(wallet.withdraw(30));
console.log(wallet.withdraw(500));
console.log(wallet.getBalance());

// @ts-expect-error: nobody outside the class can read balance
wallet.balance;