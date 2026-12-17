// Day 1 — Variables, Data Types & Operators

// Problem 1: Swap Two Variables  [Easy]
// Description: Write a function that swaps the values of two variables without using a third variable.
// Example:
// Input: a = 5, b = 10Output: a = 10, b =

//  problem 01
// function swaps(a: number, b: number): [number, number] {
//     return [b, a]
// }

// let a = 5;
// let b = 10;
// [a, b] = swaps(a, b)
// console.log(a, b)
// Problem 2: Check Even or Odd  [Easy]
// Description: Write a function isEven(n) that returns true if a number is even, and false if it is odd.
// Example:
// Input: 4  → Output: trueInput: 7  → Output: false
// Hint: Use the modulus (%) operator.

function isEven(n: number) {
  return n % 2==0
}
console.log(isEven(55));
