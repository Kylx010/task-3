"use strict";
let riskyData;
riskyData = 100;
riskyData = "Hello";
console.log(riskyData.toUpperCase());
// any allows any type of value.
// TypeScript does not check for errors.
// This can cause runtime errors.
let safeData;
safeData = "TypeScript";
// console.log(safeData.toUpperCase());
// Error:
// Object is of type 'unknown'.
if (typeof safeData === "string") {
    console.log(safeData.toUpperCase());
}
let move = "north";
console.log("Direction:", move);
// move = "diagonal";
// Error:
// Type '"diagonal"' is not assignable to type 'Direction'.
