


const Number = [1, 2, 3, 4, 5];

console.log("Original Array: " + Number);

// Adding an element to the end of the array
Number.push(6);
console.log("After push(6): " + Number);

// Removing the last element from the array
Number.pop();
console.log("After pop(): " + Number);

// Adding an element to the beginning of the array
Number.unshift(0);
console.log("After unshift(0): " + Number);

// Removing the first element from the array
Number.shift();
console.log("After shift(): " + Number);

// Finding the index of an element
var index = Number.indexOf(3);
console.log("Index of 3: " + index);

// Slicing a portion of the array
var slicedArray = Number.slice(1, 4);
console.log("Sliced Array (index 1 to 3): " + slicedArray);

// Splicing the array (removing and adding elements)
Number.splice(2, 1, 10); // Remove 1 element at index 2 and add 10
console.log("After splice(2, 1, 10): " + Number);

// Iterating over the array
console.log("Iterating over the array:");
Number.forEach((num) => {
    console.log(num);
});

// Mapping the array to a new array
var squaredArray = Number.map((num) => num * num);
console.log("Squared Array: " + squaredArray);

// Filtering the array
var evenNumbers = Number.filter((num) => num % 2 === 0);
console.log("Even Numbers: " + evenNumbers);