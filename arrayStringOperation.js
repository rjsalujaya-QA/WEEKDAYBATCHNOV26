

let fruits = ["Apple", "Banana", "Orange"];
console.log("Original Array:", fruits);

//  push() 
fruits.push("Mango");
console.log("After push:", fruits);

//  pop() 
fruits.pop();
console.log("After pop:", fruits);

//  shift() 
fruits.shift();
console.log("After shift:", fruits);

//  unshift()
fruits.unshift("Grapes");
console.log("After unshift:", fruits);

//  includes()
console.log("Is Apple available?", fruits.includes("Apple"));

//  indexOf()
console.log("Index of OraBnge:", fruits.indexOf("Orange"));

//  join()
console.log("Joined Array:", fruits.join(", "));

//  reverse()
console.log("Reversed Array:", fruits.reverse());

//  sort() 
console.log("Sorted Array:", fruits.sort());
