// Task 1:

let library = [
  ["Harry Potter and the Sorcerer's Stone", "The Hobbit", "A Game of Thrones"], 
  ["The Name of the Wind", "Percy Jackson and the Lightning Thief", "The Lord of the Rings: The Fellowship of the Ring"], 
  ["Doctor Strange", "Twilight", "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe"]
];

console.log(library);


// Task 2: 

console.log(library[0][0], library[0][1], library[0][2]);
console.log(library[1][0], library[1][1], library[1][2]);
console.log(library[2][0], library[2][1], library[2][2]); 

// Task 3:

let row = 1;
let item = 2;
console.log(library[row][item]);

// Task 4: 
for (let i = 0; i < library[1].length; i++) {
  console.log(library[1][i]);
}