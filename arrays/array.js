// Array in JavaScript

let fruits = ["Apple", "Kiwi", "Mango", "Peach"]
console.log(fruits);  // Output: [ 'Apple', 'Kiwi', 'Mango', 'Peach' ]

// Accessing elements in an array
console.log(fruits[2]);  // Output: Mango

//++++++++++ Array Methods ++++++++++

let nums = [1, 2, 3, 4, 5]

// 1. push() ---> Adds an element to the end of the array
nums.push(6);
console.log(nums);  // Output: [ 1, 2, 3, 4, 5, 6 ]

// 2. pop() ---> Removes the last element from the array
nums.pop()
console.log(nums);  // Output: [ 1, 2, 3, 4, 5 ]

// 3. shift() ---> Removes the first element from the array
nums.shift()
console.log(nums);  // Output: [ 2, 3, 4, 5 ]

// 4. unshift() ---> Adds an element to the beginning of the array
nums.unshift(1)
console.log(nums);  // Output: [ 1, 2, 3, 4, 5 ]

// 5. indexOf() ---> Returns the index of the first occurrence of a specified value
console.log(nums.indexOf(4));  // Output: 3

// 6. includes() ---> Checks if an array contains a specified value
console.log(nums.includes(5));  // Output: true

// 7. length ---> Returns the number of elements in the array
console.log(nums.length);  // Output: 5

// 8. slice() ---> Returns a shallow copy of a portion of an array into a new array object
let sliceNum = nums.slice(1,3)
console.log(sliceNum);  // Output: [ 2, 3 ]

// 9. splice() ---> Changes the contents of an array by removing or replacing existing elements and/or adding new elements
let spliceNum = nums.splice(2, 4)  // Removes 4 elements starting from index 2
console.log(spliceNum);  // Output: [ 3, 4, 5 ]
console.log(nums);  // Output: [ 1, 2 ]

let num2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
num2.splice(2, 1, 10)  // Removes 1 element at index 2 and adds 10
console.log(num2);  
num2.splice(2, 5, 11) // Removes 5 elements starting from index 2 and adds 11
console.log(num2);

// 10. join() ---> Joins all elements of an array into a string
let names = ["urooj", "hurrain", "ishmal", "tayyaba"]
let joinNames = names.join("_")
console.log(joinNames);  // Output: urooj_hurrain_ishmal_tayyaba

// 11. reverse() ---> Reverses the order of the elements in an array
let reverseNames = names.reverse()
console.log(reverseNames);  // Output: [ 'tayyaba', 'ishmal', 'hurrain', 'urooj' ]

// 12. sort() ---> Sorts the elements of an array in place and returns the sorted array
let sortedNames = names.sort()
console.log(sortedNames);  // Output: [ 'hurrain', 'ishmal', 'tayyaba', 'urooj' ]

// 13. Array.isArray() ---> Determines whether the passed value is an Array
console.log(Array.isArray(names));  // Output: true
console.log(Array.isArray("Hello"));  // Output: false
console.log(Array.isArray(1234));  // Output: false

// 14. Array.ofArray() ---> Creates a new Array instance from an array-like or iterable object
console.log(Array.ofArray(1, 2, 3));  // Output: [ 1, 2, 3 ]