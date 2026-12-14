// Day 1 — Variables, Data Types & Operators
 
// Problem 1: Swap Two Variables  [Easy]
// Description: Write a function that swaps the values of two variables without using a third variable.
// Example:
// Input: a = 5, b = 10Output: a = 10, b = 

//  problem 01
function swaps(a: number, b: number): [number, number] {
    return [b, a]
}

let a = 5;
let b = 10;
[a, b] = swaps(a, b)
console.log(a, b)