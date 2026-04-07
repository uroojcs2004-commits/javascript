//**************************************** Conversion *********************************************************//

let score = "33"
console.log(typeof (score)) // output ---> string

let valueInNumber = Number (score) //agr datatype number me chahiye ho to
console.log(typeof (valueInNumber)) // output--> number

// let score = "33ab"
// let valueInNumber = Number (score)
// console.log(typeof (valueInNumber)) // output --> number
// console.log(valueInNumber) // output --> NaN ... not a number

// let score = null
// let valueInNumber = Number (score)
// console.log(typeof (valueInNumber)) // output --> number
// console.log(valueInNumber) // output --> 0 ...zero

// let score = undefined
// let valueInNumber = Number (score)
// console.log(typeof (valueInNumber)) // output --> number
// console.log(valueInNumber) // output --> NaN

// let score = true
// let valueInNumber = Number (score)
// console.log(typeof (valueInNumber)) // output --> number
// console.log(valueInNumber) // output --> 1

// let score = false
// let valueInNumber = Number (score)
// console.log(typeof (valueInNumber)) // output --> number
// console.log(valueInNumber) // output --> 0


let isLoggedIn = "Urooj"
let isBooleanLogggedIn = Boolean(isLoggedIn)
console.log(isBooleanLogggedIn)

// 1, 2 => true ; 0 => false
// "" => false ; " " => true
// "Urooj" => true


let name = 54
let inString = String(name)
console.log(typeof (inString)) // output --> string
console.log(inString) // output --> 54


//**************************************** Operations *********************************************************//

let value = 3
let negValue = -value
console.log(value)  // output --> 3
console.log(negValue) //output --> -3


console.log(2 + 2) //output => add the value --> 4
console.log(2 - 2) //output => subtract the value --> 0
console.log(2 * 2) //output => multiply the value --> 4
console.log(2 ** 3) //output => power the value --> 8
console.log(2 / 2) //output => divide the value --> 1
console.log(2 % 2) //output => reminder the value --> 0

//add the strings
let str1 = "Hello"
let str2 = " Urooj"

// console.log(str1 + str2)

//******** OR *******
let str3 = str1 + str2

console.log(str3)

/******************** Postfix Increament ****************/


let x = 3;
const y = x++;
//  output --> x is 4; y is 3
console.log('x is '+ (x), 'y is ' +(y));  //  use (+) to concatenate the value with variable

let x2 = 3n;
const y2 = x2++;
//  output --> x2 is 4n; y2 is 3n
console.log ("x = "+(x2) ," y = "+(y2))


/******************** Prefix Increament ****************/


let a = 3
let b = ++a
// output --> a = 4  b = 4
console.log ("a = "+a , "b = "+b)   //  use (+) to concatenate the value with variable

