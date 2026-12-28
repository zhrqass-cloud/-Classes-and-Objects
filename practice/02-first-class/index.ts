// Task 2: first-class
// A class is a plan. With new you make objects from it.
//
// - Write the class Book with two fields: title and author (texts).
// - The constructor takes title and author and saves them with this.
// - The method describe() returns: title by author
// - Do not change the code under the class.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Dune
// Dune by Frank Herbert
// Emma by Jane Austen

// Write the class Book here.

class Book{
    title: string;
    author:string;


    constructor(title: string, author:string){
        this.title= title;
        this.author= author;
    }
    describe(){
     console.log(this.title + 'by' + this.author)
    }
}




const first = new Book("Dune", "Frank Herbert");
const second = new Book("Emma", "Jane Austen");

console.log(first.title);
console.log(first.describe());
console.log(second.describe());
