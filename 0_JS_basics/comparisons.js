console.log (2 < 1)   // output --> false
console.log (2 <= 1)   // output --> false
console.log (2 > 1)   // output --> true
console.log (2 >= 1)   // output --> true
console.log (2 == 1)   // output --> false
console.log (2 != 1)   // output --> true


// Don't comapre differnt datatypes:
// Avoid this like comparison:


console.log ("2" > 1)
console.log ("Urooj" < 4)
console.log (3 == true)
console.log ("2" == 2)  // output --> true


// For strict check we use (===):
console.log ("2" === 2)  // output --> false



console.log (null < 0)  // output --> false
console.log (null < 2)  // output --> true
console.log (null < 3)  // output --> true
console.log (null <= 0)  // output --> true
console.log (null <= 2)  // output --> true
console.log (null <= 3)  // output --> true
console.log (null > 0)  // output --> false
console.log (null > 2)  // output --> false
console.log (null > 3)  // output --> false
console.log (null >= 0)  // output --> true
console.log (null >= 2)  // output --> false
console.log (null >= 3)  // output --> false

console.log (null == 0)  // output --> false
console.log (null == 2)  // output --> false
console.log (null == 3)  // output --> false


/* The reason is that an equality check ==  and comparisons > , < , >= , <=  work differently. 
Comparisons convert null to a number , treating is at 0.
That's why null >= 0 is true and null > 0 is false.
*/


console.log (undefined < 0)  // output --> false
console.log (undefined < 2)  // output --> false
console.log (undefined < 3)  // output --> false
console.log (undefined <= 0)  // output --> false
console.log (undefined <= 2)  // output --> false
console.log (undefined <= 3)  // output --> false
console.log (undefined > 0)  // output --> false
console.log (undefined > 2)  // output --> false
console.log (undefined > 3)  // output --> false
console.log (undefined >= 0)  // output --> false
console.log (undefined >= 2)  // output --> false
console.log (undefined >= 3)  // output --> false

console.log (undefined == 0)  // output --> false
console.log (undefined == 2)  // output --> false
console.log (undefined == 3)  // output --> false


