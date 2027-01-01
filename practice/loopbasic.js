// LOOPS, ARRAYS, FILTER/MAP/FIND AND DESTRUCTURING - BASICS
// Run with: node loopbasic.js
//
// Each example is inside { } so that the same variable name (like fruits)
// can be used again in another example without an error.

// ============================================================
// 1. FOR LOOP
// for (start; condition; change) { code to repeat }
//   let i = 1  -> starting point, runs once
//   i <= 5     -> checked before every round, continues while true
//   i++        -> adds 1 to i after every round
// ============================================================
console.log("\n===== 1. FOR LOOP =====");

console.log("\n-- Count 1 to 5 --");
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
// 1 2 3 4 5 (each on its own line)

console.log("\n-- Count backwards --");
for (let i = 5; i >= 1; i--) {
  console.log(i);
}
// 5 4 3 2 1

console.log("\n-- Even numbers (steps of 2) --");
for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}
// 2 4 6 8 10

console.log("\n-- Table of 5 --");
for (let i = 1; i <= 10; i++) {
  console.log(`5 x ${i} = ${5 * i}`);
}
// 5 x 1 = 5 ... 5 x 10 = 50

console.log("\n-- Sum of 1 to 5 --");
{
  let sum = 0;
  for (let i = 1; i <= 5; i++) {
    sum = sum + i; // 1, 3, 6, 10, 15
  }
  console.log(sum); // 15
}

// ============================================================
// 2. ARRAYS
// An array stores many values in one variable.
// Positions (indexes) start at 0.
// ============================================================
console.log("\n===== 2. ARRAYS =====");
{
  let fruits = ["apple", "banana", "mango"];
  //  index:      0         1         2

  console.log(fruits[0]); // apple
  console.log(fruits.length); // 3
  console.log(fruits[fruits.length - 1]); // mango (last item)

  fruits[1] = "grapes"; // change an item
  fruits.push("orange"); // add to the end
  console.log(fruits); // [ 'apple', 'grapes', 'mango', 'orange' ]

  fruits.pop(); // remove the last item
  console.log(fruits); // [ 'apple', 'grapes', 'mango' ]
}

// ============================================================
// 3. ARRAY WITH A FOR LOOP
// Use i < length, not i <= length.
// With 3 items the last index is 2, so fruits[3] is undefined.
// ============================================================
console.log("\n===== 3. ARRAY WITH A FOR LOOP =====");
{
  let fruits = ["apple", "banana", "mango"];

  for (let i = 0; i < fruits.length; i++) {
    console.log(i, fruits[i]);
  }
  // 0 apple
  // 1 banana
  // 2 mango
}

// ============================================================
// 4. FOR...OF - gives you each VALUE
// Read it as: "for each fruit of fruits"
// ============================================================
console.log("\n===== 4. FOR...OF =====");

console.log("\n-- Print every item --");
{
  let fruits = ["apple", "banana", "mango"];

  for (let fruit of fruits) {
    console.log(fruit);
  }
  // apple banana mango
}

console.log("\n-- Total of an array --");
{
  let prices = [100, 250, 50];
  let total = 0;

  for (let price of prices) {
    total += price; // same as total = total + price
  }
  console.log(total); // 400
}

console.log("\n-- Pass or fail --");
{
  let marks = [35, 80, 20, 95];

  for (let mark of marks) {
    if (mark >= 40) {
      console.log(mark, "Pass");
    } else {
      console.log(mark, "Fail");
    }
  }
  // 35 Fail, 80 Pass, 20 Fail, 95 Pass
}

console.log("\n-- Largest number --");
{
  let numbers = [12, 45, 7, 30];
  let largest = numbers[0]; // assume the first is the largest

  for (let num of numbers) {
    if (num > largest) {
      largest = num;
    }
  }
  console.log(largest); // 45
}

console.log("\n-- Letters of a string --");
for (let letter of "cat") {
  console.log(letter);
}
// c a t

// ============================================================
// 5. FOR...IN - gives you each KEY (mainly for objects)
// ============================================================
console.log("\n===== 5. FOR...IN =====");
{
  let user = { name: "Asha", age: 25, city: "Pune" };

  for (let key in user) {
    console.log(key, ":", user[key]);
  }
  // name : Asha
  // age : 25
  // city : Pune
}

// ============================================================
// 6. BREAK AND CONTINUE
// ============================================================
console.log("\n===== 6. BREAK AND CONTINUE =====");

console.log("\n-- break: stops the loop completely --");
for (let i = 1; i <= 5; i++) {
  if (i === 3) break;
  console.log(i);
}
// 1 2

console.log("\n-- continue: skips only this round --");
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i);
}
// 1 2 4 5

// ============================================================
// SAMPLE DATA for sections 7 to 11
// An array [ ] of objects { }. Each object is one user.
// ============================================================
const users = [
  { id: 1, name: "Asha", age: 25, city: "Delhi" },
  { id: 2, name: "Ravi", age: 17, city: "Mumbai" },
  { id: 3, name: "Meena", age: 32, city: "Delhi" },
];

// ARROW FUNCTION: (user) => user.age >= 18
//   A small function. Read it as:
//   "take a user, give back whether the age is 18 or more".
//   filter, map and find run it once for each item.
//   The name "user" is your choice. It means "the current item".

// ============================================================
// 7. FILTER - keep only the items that match
// Gives back a new ARRAY (empty [] if nothing matches).
// ============================================================
console.log("\n===== 7. FILTER =====");

console.log("\n-- Adults, using a normal loop --");
{
  const adults = [];
  for (const user of users) {
    if (user.age >= 18) {
      adults.push(user);
    }
  }
  console.log(adults); // Asha and Meena
}

console.log("\n-- Adults, using filter (same result) --");
{
  const adults = users.filter((user) => user.age >= 18);
  console.log(adults);
  // Asha  25 >= 18 -> true,  keep
  // Ravi  17 >= 18 -> false, skip
  // Meena 32 >= 18 -> true,  keep
}

// ============================================================
// 8. MAP - change every item
// Gives back a new ARRAY of the same length.
// ============================================================
console.log("\n===== 8. MAP =====");
{
  const names = users.map((user) => user.name);
  console.log(names); // [ 'Asha', 'Ravi', 'Meena' ]

  const doubled = [1, 2, 3].map((num) => num * 2);
  console.log(doubled); // [ 2, 4, 6 ]
}

console.log("\n-- Common mistake: { } without return --");
{
  const wrong = users.map((user) => { user.name; });
  console.log(wrong); // [ undefined, undefined, undefined ]

  const correct = users.map((user) => { return user.name; });
  console.log(correct); // [ 'Asha', 'Ravi', 'Meena' ]
}

// ============================================================
// 9. FIND - get the first item that matches
// Gives back ONE ITEM (not an array), or undefined if no match.
// ============================================================
console.log("\n===== 9. FIND =====");
{
  const delhiUser = users.find((user) => user.city === "Delhi");
  console.log(delhiUser.name); // Asha (Meena also matches, but Asha is first)

  const nobody = users.find((user) => user.id === 99);
  console.log(nobody); // undefined

  // nobody.name would crash here, so check first
  if (nobody) {
    console.log(nobody.name);
  } else {
    console.log("User not found");
  }
}

// ============================================================
// 10. DESTRUCTURING - take values out of an object
// ============================================================
console.log("\n===== 10. DESTRUCTURING =====");

console.log("\n-- Without destructuring --");
{
  const user = { name: "Asha", age: 25, city: "Delhi" };
  const name = user.name;
  const age = user.age;
  console.log(name, age); // Asha 25
}

console.log("\n-- With destructuring (same result) --");
{
  const user = { name: "Asha", age: 25, city: "Delhi" };
  const { name, age } = user; // names must match the object's names
  console.log(name, age); // Asha 25
}

console.log("\n-- Rename and default value --");
{
  const user = { name: "Asha", age: 25, city: "Delhi" };

  const { city: homeTown } = user; // take city, call it homeTown
  console.log(homeTown); // Delhi

  const { country = "India" } = user; // default, because country is missing
  console.log(country); // India
}

console.log("\n-- Arrays use [ ] and go by position --");
{
  const [first, second] = ["red", "green"];
  console.log(first, second); // red green
}

// ============================================================
// 11. USING THEM TOGETHER
// ============================================================
console.log("\n===== 11. USING THEM TOGETHER =====");
{
  const adultNames = users
    .filter((user) => user.age >= 18) // keep Asha and Meena
    .map(({ name }) => name); // same as (user) => user.name
  console.log(adultNames); // [ 'Asha', 'Meena' ]
}

// ============================================================
// WHICH ONE SHOULD I USE?
//   for       -> you need the index, a set number of rounds, or steps
//   for...of  -> you want every item in an array
//   for...in  -> you want every property of an object
//   filter    -> you want to keep some items (gives an array)
//   map       -> you want to change every item (gives an array)
//   find      -> you want one item (gives the item or undefined)
//
// COMMON MISTAKES
//   - Infinite loop: for (let i = 1; i <= 5; i--) never ends.
//     Press Ctrl + C to stop it.
//   - Starting at i = 1 for an array skips the first item.
//   - Using "in" on an array gives "0", "1", "2", not the items.
// ============================================================

// ============================================================
// PRACTICE - write your code under each question
// ============================================================

// Q1. Print all odd numbers from 1 to 20.


// Q2. Print ["red", "green", "blue"] in reverse order.


// Q3. Count how many numbers in [5, 12, 8, 21, 3] are greater than 7.
//     Expected answer: 3


// Q4. Use for...of to print only the names longer than 4 letters
//     in ["Ravi", "Priya", "Amit", "Sneha"].
//     Expected answer: Priya, Sneha



// For Q5 to Q7, use the users array from the SAMPLE DATA section.

// Q5. Use filter to get all users from Delhi.
//     Expected answer: the Asha and Meena objects


// Q6. Use map to make an array of ages.
//     Expected answer: [ 25, 17, 32 ]


// Q7. Use find to get the user with id 2, then use destructuring
//     to print the name and city.
//     Expected answer: Ravi Mumbai

