// // Funtions - performs specific task can be called multiple times optionally takes input as parameters and optionally returns value

// //  Function declaration - hositing
// // function - name of function -parameter- define (these 3 will be there in function declaration)

// // function expression - no hoisting
// // assigned inside variable -function - name of function(optional) -parameter - define (these 4 will be there in function expression)

// // arrow function
// // arrow function - variable-(without function and its name)- paramter => {define} - console
// // curly braces for parameter(define) can also be not given for small codes

// // recursion
// // function declaration 

// // inside curly braces - (parameter) and inside console - (argument) 

function isPositive(num) { 
    return num > 0
}
console.log(isPositive(-5))

function sayHello() {
    console.log('hello')
}

sayHello()

// // hoisting - js interpreter reads the function with its order, we need not to align it in the order and write the code

// // or

// // process whereby the interpreter appears to move the declaraction of functions, variables or classes to the top of their scope, prior to execution of the code

// // example 

console.log(findProduct(4, 7))

function findProduct(a, b) {
    return a * b
}

console.log(findProduct)

// // here this function act as a variable

console.log(typeof findProduct)

// // default paramaters

function greet(name = 'Prakash') {
    console.log('Hi', name)
}
greet('Ram')
greet()


// // recursion - function calling itself
// // factorial - product of first n numbers
// // 5! - 5*4*3*2*1 = 5*4!

function factorial(n) {
    if (n == 1)
        return 1
    return n * factorial(n - 1)
}

console.log(factorial(5))

// // function expression - no hositing occurs here
// // assignes to a variable as object
// // the code should be written in aligned order after defining ,calling the function should be done 


let isEven = function (num) {
    return num % 2 == 0
}
console.log(isEven(5))
console.log(isEven)

let arr = [10, 12]
let findsum = function (arr) {
    let sum = 0
    for (let val of arr) {
        sum += val
    }
    return sum
}
console.log(findsum(arr))

let volume = function(l,b,h){
    return(l*b*h)
}

// // arrow function

let volumes = (l, b, h) => { return l * b * h }
console.log(volumes(2, 3, 4))

let sumofarr = (arr) => {
    let sum = 0
    for (let val of arr) {
        sum += val
    }
    return sum
}
console.log(sumofarr(arr))

let area = r => Math.floor(Math.PI * r * r)
console.log(area(5))

// // variable arguments - rest parameters(bcs of more arguments we collected)
// // ...args represents more arguments given( 3 dots represent the spread operator)

let prod = function (...args) {
    let result = 1
    for (let val of args)
        result *= val
    return result
}

let prod2 = function () {
    let result = 1
    for (i = 0; i < arguments.length; i++)
        result *= arguments[i]
    result *= val
    return result
}
console.log(prod(7, 6, 5, 8))

// // Generators

function* indexGenerator() {
    let index = 1
    while (true) {
        yield index++
    }
}
const gen = indexGenerator()
console.log(gen.next().value)
console.log(gen.next().value)
console.log(gen.next().value)
console.log(gen.next().value)

// callback - function passed as argument(function inside the function to be continous)
function greetconsole(name) {
    console.log('hello', name)
}

function greetheading(name) {
    const heading = document.querySelector('h1')
    heading.innerHTML = 'hello' + name
}

function greet(callback) {
    callback("Ram")
}
greet(greetconsole)
// greet(greetheading)

// // can also be passed as arrow function without mentioning a callback function seperately

greet(name => {
    const heading = document.querySelector('h1')
    heading.innerHTML = 'hello' + name
})

// // Foreach - method(because it called.dot(invoked))

arr = ['deepa', 'kamali', 'yuva']

arr.forEach(print)

function print(val) {
    console.log(val)
}

arr.forEach(val => console.log(val))

arr.forEach((val, index, arr) => {
    arr[index] = val.toUpperCase()
})
console.log(arr)

array = ['ECE', 'IT', 'PHARMA', 'EEE']

array.forEach(val => {
    const opt = document.createElement('option')
    opt.textContent = val
    opt.value = val
    document.getElementById('branch').appendChild(opt)
});

// // create list of elements present in the array

array.forEach(val => {
    const items = document.createElement('li')
    items.textContent = val
    document.getElementById('list').appendChild(items)
})

// // sum of positive numbers in the array using forEach

Input = [6, -5, 7, -2, 4, 6, 1]

function sumup(val) {
    let sum = 0;
    Input.forEach(val => {
        if (val > 0)
            sum += val
    })
    return sum
}
console.log(sumup(Input))

// //map - executes callback arrray for each array element ans returns new array.

// // using map
let priceUSD = [20, 15, 13]
let priceINR = priceUSD.map(x => x * 83)
console.log(priceINR)

// // using for each by changing only its value
priceUSD.forEach(x =>{
    const priceinr = x*83
    console.log(priceinr)
})


// // // using for each to change its value by mentioining,arr-index-val.
priceUSD.forEach((val, index, priceUSD ) => {
    priceUSD[index] = val*83
})
console.log(priceUSD)

priceINR = priceUSD.map(convert)

function convert(val) {
    return val * 83
}
console.log(priceINR)

// // array of objects
const input = [{ name: 'Subramanian', age: 54 },
{ name: 'kamali', age: 19 },
{ name: 'Yuva', age: 25 },
{ name: 'Geetha', age: 49 }
]

const ages = input.map(x => x.age)
console.log(ages)
// // Filter - returns new array by checking each value of original arr using call back fn
let cost = [35, 234, 12, 34, 54, 123]

let lessthan100 = cost.filter(x => x < 100)
console.log(lessthan100)

// // reduce - executes reducer callback and returns accumulated result
// // accumulator is a 1st parameter

let cartTotal = cost.reduce((total, el) => total + el, 1000)
console.log(cartTotal)

arr2d = [
    ["a", "b", "c"],
    ["c", "d", "f"],
    ["d", "f", "g"],
]

// // result = {a:1,b:1,c:1,d:2....}
// // flat converts array from 2d to 1d
// // converting them to a object

let count = arr2d.flat().reduce(
    (accumulator, currval) => {
        if (accumulator[currval])
            accumulator[currval]++
        else
            accumulator[currval] = 1
        return accumulator
    }
    , {})
console.log(count)

let numbers = [4, 6, 3, 1, 1, 3, 5, 7, 8, 4, 3]

let duplicates = numbers.filter((x,index) =>{
    return numbers.indexOf(x)===index;
})

console.log(duplicates)
// returning functions - higher order functions
// lexical scoping - inner space can access
//Closure is the function of  a function bundles with references to its surrounding state (the lexical environment).
let a = 100
function func1(){  
    // local varibles - those variables which is assignes inside the function (let b,c =) 
    console.log(a)
}
func1()

function outer(name){
    let outervariable = 'bread'
    function inner(){
        let innervariable = 'butter'
        console.log('inner variable is', innervariable)
        console.log('outer variable is', outervariable)
        console.log("hello",name)
    }
    return inner
}

let call1 = outer("vidhya")
call1()

let call2 = outer('John')
call2()

function makeadder(x){
    return function(y){
        return x+y
    }
}
let add5 = makeadder(5)
console.log(add5(10))

let add100 = makeadder(100)
console.log(add100(20))

let bigNum = 9004567893452674567n

const bigNum2 = BigInt(9004567893452674567)
console.log(bigNum2)

// Primitive data types
// ere the changed value of c doez not reflects in b, the value b is 100 and c is 200. stored as seperate address in the STACK segment.
let b = 100
let c=b
c = 200
console.log(b)
console.log(c)

// reference data types - arrays, objects, functions
// Here the changed value of age of obj 1 reflects in obj 2, the addrres or pointer for obj1 and obj2 will be same  in STACK segement because both are equal and the data stored in HEAP will be same


let obj1 = {name:'kamali', age:23}
let obj2 = obj1
obj1.age = 45
console.log(obj1)
console.log(obj2)
