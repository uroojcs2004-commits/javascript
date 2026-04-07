/* Data types
1. number => range is 2 to power 53  , 
and we shuold biggest num then we use => bigint ,
2. string => always we write in double qoutes (" ") or single quotes (' ') but i prefer than double quotes, 
3. boolean => true/false
4. null => standalon value .....agr humare pass value he but error araha to hume null return hoga , 
5. undefined => means abhi value assign nhi howi e.g. let accoutState; , 
6. symbol => when we talk about uniqueness then we use sybol , 
7. object
*/



/************************ Primitive Datatypes ************************/

/* In primitive datatypes have seven categories or types :
1. String, 2. Number, 3. Boolean, 4. Null, 5. Undefined, 6. Symbol, 7. BigInt
*/

let id = Symbol("1234")
let anotherId = Symbol("1234")
console.log (id === anotherId)

// let bigNumber = 236475588594895n
// console.log(bigNumber)

/************************ Non-Primitive (References) Datatypes ************************/

// Array, Objects, Functions  .... inka typeof ya datatype humare pass object me ata he but function ko object function bola jata he.

let arr = ["apple", "grapes", "kiwi", "mango"]
console.log (typeof (arr))  // object

let myObj = {
    name: "urooj",
    age: 21,
    idLoggedIn: true
}
console.log(typeof (myObj))  // object

let myFun = function(){
    console.log("Hello world")
}
console.log(typeof (myFun)) // function

// ++++++++++++++++++++++++++++++++++++++  Memory +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// 1. stack(premitive)---> is me hume copy milti he , 2. Heap(non-premitive)----> is me hume reference milta he

 let myName = "Urooj"
 let anotherName = myName
 anotherName = "Sweety"
console.log(myName)  // urooj
console.log (anotherName)   // sweety  
// ... In the stack, the value of myName remains unchanged.”

let userOne = {
       name: "Tayyaba" ,
       email: "tayyaba@gmail.com"
}
console.log(userOne)  // { name: 'Tayyaba', email: 'tayyaba@gmail.com' }

let userTwo = userOne
console.log (userTwo)  // { name: 'Tayyaba', email: 'tayyaba@gmail.com' }

userTwo.email = "TayyabFaraz@gmail.com"
console.log(userOne)  // { name: 'Tayyaba', email: 'TayyabFaraz@gmail.com' }
console.log (userTwo)   // { name: 'Tayyaba', email: 'TayyabFaraz@gmail.com' } 
// ... "In the heap, the value changes when we update userTwo because objects are stored by reference.”


/* Return type of variables in JavaScript
=======================
 Primitive Datatypes
---------------------------------------------------
       Number =>     number
       String  =>        string
       Boolean  =>    boolean
       null  =>             object
       undefined  =>  undefined
       Symbol  =>      symbol
       BigInt  =>         bigint
========================
 Non-primitive Datatypes
---------------------------------------------
       Arrays  =>       object
       Function  =>  function
       Object  =>       object
*/