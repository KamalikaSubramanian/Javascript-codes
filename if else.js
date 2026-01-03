// if else - conditional statement

// 1st type
let name_correct = false

if(name_correct){
    console.log("Your name was correct")
}
else{
    console.log("Incorrect format")
}

// 2nd type using operators

// comparison operators : == === != !== < > >= <= ?:(conditional/ternary operator- 3 operants used - )
// // logical operators : && || !

let age = 20
let dob = "12"
 if(age>18 & dob === "12"){
    console.log("You are eligible to study in college")
 }
 else{
    console.log("Not eligible")
 }

//  let email = "kamali-gmail.com"
//  let password = "1234"
//  if(email != "kamali-gmail.com" || password == 1234 ){
//     console.log("accept")
//  }


//  3rd type - storing data in a variable using if else condition with operators

let a = 40, b = 20
let max
if(a>b)
    max = a

else(b>a)
    max = b

max = a>b?a:b
console.log(max)

    