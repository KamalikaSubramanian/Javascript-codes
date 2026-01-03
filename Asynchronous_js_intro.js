//Syncronous - Step by step the process should be done.Mostly basic form of JS is syncronous. Also known as blocking.
//Asyncronous - simultaneously steps can be carried out
console.log("Hello")
function sync() {
    console.log("step 1")
    console.log("step 2")
    console.log("step 3")
}
sync()
//time is in milliseconds(minimum 4/3/2secods)
setTimeout(() => console.log('step 1'), 4000)
setTimeout(() => console.log('step 2'), 2000)
setTimeout(() => console.log('step 3'), 1000)

setInterval(()=>console.log('Hi'),2000)

// This is asynchronous