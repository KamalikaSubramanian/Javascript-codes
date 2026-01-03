// alert("Hi");

// variables
// dynamically typed language
let score = 0
score = 10.5
console.log("score is "+ score);
let amount = 1000
console.log("Your bill amount is Rs." + amount)
const pi = 3.14

let a=10
console.log(a/2)
// /* Operators

// arithmetic operators : +    -    *    /   %    **  ++  --
// assignment operators : =   +=   -=   *=   /=   %=   **=
// comparison operators : == === != !== < > >= <= ?:
// Logical operators : && || !
// Bitwise Operators : & | ^ ~ << >> >>>


// User input

let name = prompt("whats your name?")
console.log('hi', name)

let tickets= prompt("How many tickets do you want?")
console.log("You should pay " + tickets*20)

let b = prompt("type a Number")
console.log("The number is" , Number(b)+10)

// String - Group of characters

let c = "Do"
let d = "smart work"
// concat - addition of 2 or more strings 
console.log(c.concat(d))
/* Partitioning string

slice(start,end) - charcters
substring(start,end) - characters
substr(start,length)

*/

let name1 ="kamali"
let name2 ="Yuva"
let place ="Chennai."

// // string interpolation
console.log(name1 + " and " + name2 + " lives in " + place)

// // mutltiline string
let msg = `HaPpy


        birthday`

console.log(msg)

// single and double quotes in string
let topic = "cats's color is pink" 
console.log(topic)

let topic1 = '"cats" color is pink'
console.log(topic1)

let topic2 = `"cats" color is 'pink'`
console.log(topic2)

// Excercise

let items = "5"
let price = "$95"

let statement = `"You have ${items} items in your cart.
 Your bill amount is ${price}"`

console.log(statement)

// Arrays

let months = ["Jan", "Feb", "March", "April"]
let days = ["Monday","tuesday", "wednesday"]

console.log(months)
console.log(days)
// // length in arrays

console.log(days.length)

// // search element with index value and length

console.log(days[1])
console.log(days[days.length-2])

// // mix of int and string

let array = [2, 3, 4, 5, "a", "abc", [3,4,5,6,7]]

console.log(array)
console.log(array[3])
console.log(array[6][4])

// // 2d(dimensional) array

let group = [[3,4,5,],[6,7,8],[1,2,9]]
console.log(group[2])
console.log(group[2][2])
console.log(group[2][1])

// // 3d,4d array

let collection = [[3,4,5,[10,11,12,[17,18,19]]],[6,7,8],[1,2,9]]

console.log(collection[0][3][3][2])

// // array methods

let arr = ['a','b','c','d','e']

// // push - add elements to the end and "returns" the new length

arr.push('f')
console.log(arr)

// pop - remove element from the end and "returns" removed value.

console.log(arr.pop( ))

// shift - removes 1st element from start of the array and "returns" removed value

console.log(arr.shift( ))

// unshift - add element to start of array and "returns" new length.
console.log(arr.unshift('a'))

// delete - delete an element with its index value and returns - place gets empty and undefined

delete arr[2]
console.log(arr[2])

// splice - remove element in any place and remove-also replace with another new element and without delete add an element in a position.

arr.splice(0,1)
console.log(arr)

arr.splice(2,2,'j','k')
console.log(arr)

arr.splice(2,0,'m')
console.log(arr)

// Slice method

// slice(starting index,ending index)
// ending index not included

let e = [1,2,3,4,5,6]
console.log(e.slice(0,-1))

// reverse - whole array reversed permanently

console.log(e.reverse())

// join - array to a string

console.log(e.join())

// split - string to array

let f = "1,2,3"
console.log(f.split(","))

let g = "van=car=cycle"
console.log(g.split("="))

// concat and spread operator
 let firstarr = [1,2,3,10]
 let secondarr = [4,5,6,11]

 console.log(firstarr.concat(secondarr))

console.log([...firstarr,...secondarr])

// Excercise

let arr1 = [5,8,10,7,9,11]

arr1.splice(3,3,17,19,111)
console.log(arr1)

arr1.unshift(100)
console.log(arr1)

arr1.push(1000)
console.log(arr1)

console.log(arr1.length)

arr1.splice(3,0,0)
console.log(arr1)

// When you call yourself an Indian or a Muslim or a Christian or a European or anything else, you are being violent. Do you see why it is violent ? Because you are seperating yourself from the rest of mankind. When you seperate yourself by belief, by nationality, by tradition, it breeds violence. - J.Krishnamurti


