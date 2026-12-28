// Task 3: counter
// Every object keeps its own data.
//
// - Counter has the field value (number).
// - The constructor takes start (number) with the default 0.
// - increment() adds 1. reset() sets value to 0.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 2
// 11
// 0

// Write the class Counter here.


class Counter {
    value:number;

    constructor(start: number= 0){
        this.value= start;
    }

    increment(){
        this.value++
    }
    

     reset(){
        this.value=0;
     }
}



const likes = new Counter();
const views = new Counter(10);

likes.increment();
likes.increment();
views.increment();

console.log(likes.value);
console.log(views.value);

views.reset();
console.log(views.value);
