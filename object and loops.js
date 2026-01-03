// //  items - curly braces, key:value or function run (format)
// // variable.key = value (access yes)
// // variable.variable-(where key is stored) = value (acess no)
// // inside object, function id running - so this means a METHOD
let item = {
    name:'phone',
    price:25000,
    quantity:1
}

console.log(item)

// // // Another way to create object

let item2 = new Object()

item2.name = 'charger'
item2.price = 700
item2.quantity = 1

console.log(item2)

// // // accessing object
// // // dot notation
console.log(item2.price)
item2.price = 900

console.log(item2.price)

item.returnable = true
console.log(item)

// // // square bracket not notation
console.log(item['price'])
item['returnable'] = false

let key = 'price'
item[key] = 2750
console.log(item)
// // nesting objects

let object = {
    name:'lap',
    price:35000,
    quantity:3,
    dimensions:{
        length:7,
        breadth:8,
        height:5
    }
}

console.log(object.dimensions[0])
// console.log(object["dimensions"])
let item3 = {
    name:'lap',
    price:35000,
    quantity:3,
    buy:function(){
        console.log('items are in a cart')
    }
}


item3.buy()


// // Excercise

let user = {
    Name : "Kamalika.SB",
    Date_of_Birth :"29-08-2004",
    Email_id : "kkkkk@gmail.com",
    Phone_number :333888993,
}
console.log(user)
console.log(user.Name)
console.log(user["Name"])
user.Name = "navayuvan"
 let other = "Name"
 user[other] = "kkkk"


// LOOP - need counter - let variable(starts)
// 1st - i=1 (where it need to start), 2nd where it need to stop - i<=5(CONDITION - where checking does), i++(i increase at eah time )
// console.log('hello')

// for, while, do-while, break,continue

// for loop - within loop(initialisation, condition, increment/decrement)

// while loop - 1st line-("initialisation") + within loop("condition") + curley braces - after console ("increment/decrement")

// / do-while loop - initialisation,  do(after console increment/decrement) , while(condition)

//1. for loop

// 1st method - upt 5 print
let v
for(v=1;v<=5;v++){
    console.log(v)
}

// 2nd method - also print 6 (becuase the value of m at last is 6 but it has not been print due to rejected by its condition)
let m
for(m=1;m<=5;m++){
    console.log(m)
}
console.log(m)


// // print 10 to 1
let b
for(b=10;b>=1;b--){
    console.log(b)
}

console.log('outside loop',b)

// 2.while 
c = 1
while(c<=10){
    console.log(c)
    c++;
}
console.log('outisde loop',c)

//3. do-while loop - initialisation,  do(after console increment/decrement) , while(condition)

d=1
do{
    console.log(d)
    d++;
}while(d<=10)

// 4.break
 
while(true){
    let value = Number(prompt('enter a number'))
    if(!isNaN(value))
        break;
}

// continue - skips the current iteration - iteration(each function done after each initialisation is called iteration)

// before console continue should be given

for (e = 1; e <= 10; e++) {
    if (e % 3 == 0)
        continue
    console.log(e)
}

// // for...of - ARRAY access
// // i is considered as index
let arr = ['apple', 'orange', 'grapes', 'mango']

for (i = 0; i < arr.length; i++)
    console.log(arr[i])

for (let fruit of arr)
    console.log(fruit)

// // for ...in - OBJECT access

item = {
    name:'kamali',
    dob:'29.08.2004',
    Religion:"Hindu",
}

for(let value in item){
    console.log(item[value])
}