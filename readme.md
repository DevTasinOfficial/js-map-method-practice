# JS Map Method Practice

This repository contains examples of using the **`map()` method** in JavaScript to transform arrays.  
The `map()` method creates a new array by applying a function to each element of the original array.

---

## 🚀 Examples

### 1. Numbers → Squares & Cubes
```js
let numbers = [1, 2, 3, 4, 5];

let squars = numbers.map(squar);
let cubes = numbers.map(cube);

function squar(element){
    return Math.pow(element, 2);
}

function cube(element){
    return Math.pow(element, 3);
}

console.log(cubes); // [1, 8, 27, 64, 125]
