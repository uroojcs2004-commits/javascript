// const , let , var is keywords

const accountId = 1234  
let accountEmail = "he@gmail.com"
var accountPassword = "23432"
accountCity = "Peshawar"

let accountState;  // undefined value because we did not assign any value to it

console.log(accountId) //print or output

accountEmail = "abr@gmail.com"
accountPassword = "123"
accountCity = "Karachi"

// accountId = 3434 // not allowed because const value can not be  chnged

// Ouput for multiple values
console.table([accountId, accountEmail, accountPassword, accountCity, accountState])



// Prefer not to use var because of issue in block scope and functional scope '{}'

// var ka problem (Block Scope ignore karta hai)

// var block scope follow nahi karta.

// Example:

{
   var x = 10;
}

console.log(x);
// Output: 10