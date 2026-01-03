// Promise - this or this(resolve(success), reject(failure)of process)
// function name created, then return new Promise() - a inbuild class in js.
// resolve - using keyword "then" and reject- using keyword 'catch'
function tatkalBook() {
    return new Promise((resolve, reject) => {
        let bookingsuccess = true;
        if (bookingsuccess)
            resolve(850)
        else
            reject()
    })
}

tatkalBook().then((amount) => console.log(`Thanks buddy! I have transfered the Rs.${amount}.`)).catch(() => console.log('Okey thanks buddy, I will book the bus ticket'))

function tossCoin() {
    return new Promise((resolve, reject) => {
        const rand = Math.floor(Math.random() * 2)
        if (rand = 0)
            resolve()
        else
            reject()
    })
}

tossCoin().then(() => console.log("Congrats! Its head you won.")).catch(() => console.log('Sorry! Its tail you lost.'))

let reachA = new Promise((resolve, reject) => {
    const reached = true
    if (reached)
        setTimeout(resolve, 3000, 'Vidhya reached')
    else
        reject("Vidhya not reached")
})

let reachB = new Promise((resolve, reject) => {
    const reached = true
    if (reached)
        setTimeout(resolve, 3000, 'Tintu reac hed')
    else
        reject("Tintu not reached")
})

let reachC = new Promise((resolve, reject) => {
    const reached = true
    if (reached)
        setTimeout(resolve, 3000, 'kamali reached')
    else
        reject("kamali not reached")
})

// Promise - pending, resolved, rejected.
Promise.all([reachA,reachB,reachC]).then((msg)=>console.log(msg)).catch((msg)=>console.log(msg))
Promise.allSettled ([reachA,reachB,reachC]).then((msg)=>console.log(msg)).catch((msg)=>console.log(msg))
Promise.race([reachA, reachB, reachC]).then((message) => console.log(message)).catch((message) => console.log(message))


// code which can become error can be given in try block{}- throw and catch{} error. This is exceptional handling
try{
    num = prompt("Enter a number")
    if(num==='')//empty
        throw 'Cannot be empty'
    if(isNaN(num))//not a number
        throw "Enter a valid number"
    console.log(num**2)
}

catch(error){
    console.log(error)
}

finally{//this finally runs in both presence and absence of error
    console.log('Bye')
}


// Async - async functions always returns a promise, inside resolve will run
//  await

async function fn() {
    return 'hello'
}
console.log(fn())

fn().then((msg) => console.log(msg))

let reachD  = new Promise((resolve, reject) => {
    const reached = true
    if (reached)
        setTimeout(resolve, 3000, 'Vidhya reached')
    else
        reject("Vidhya not reached")
})
// await is only valid in async function
// to remove uncaught error use try and catch block and to get only resolve scenario use async function with await .

async function asyncstatus() {
    try {
        console.log('Hi...')
        const res = await reachA //promise statement waits until it gets fullfilled
        console.log(res)
        console.log("Bye")
    }
    catch (err) {
        console.log(err)
    }
}
asyncstatus()

function tatkalBook() {
    return new Promise((resolve, reject) => {
        let bookingsuccess = true;
        if (bookingsuccess)
            resolve(850)
        else
            reject("Failed")
    })
}

async function takal(){
    try{
        const status = await tatkalBook()
        console.log(status)
    }
    catch(err){
        console.log(err)
    }
}
takal()


let json1 = "Karthik"
let json2 = 4
let json3 = true
let json4 = [4,5,6,7]
let json5 = {
    'Stock':'TCS',
    'Price':3500
}
// this json model can give the object in a string format
const json6 = `[
    {
        "Stock":"Hull",
        "Price":2500
    },
    {
        "Stock":"SBI",
        "Price":2550
    },
    {
        "Stock":"Bull",
        "Price":4000
    }
]`
// In string to collect specific object from JSON use JSON.parse(), use JSON.stringify() to change them to a string format of only object.
console.log(json6)
let parsed = JSON.parse(json6)
console.log(parsed)
console.log(JSON.stringify(parsed))

fetch('https://official-joke-api.appspot.com/jokes/programming/random')
.then((res)=>res.json())
.then((msg)=>console.log(msg[0].setup,msg[0].punchline))
.catch((err)=>console.log(err))
 