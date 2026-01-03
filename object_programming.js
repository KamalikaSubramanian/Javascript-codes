//import Car from `./car.`
//let car1 = new Car()
//car1.drive()

 // this.name (name of the object which is on present(to be printed))
// new Set(), new String(), new Map()

let user1 = {
    name: 'kamali',
    age: 22,
    login() {
        console.log('You are logged in')
        console.log('I am', this.age, 'years old')
    },
    logout() {
        console.log('You are logged out')
    }
}

user1.login()
let user2 = {
    name: 'Yuva',
    age: 25,
    login() {
        console.log('You are logged in')
    },
    logout() {
        console.log('You are logged out')
    }
}

let user3 = {
    name: 'Geetha',
    age: 48,
    login() {
        console.group('Hi', this.name)
        console.log('You are logged in')
    },
    logout() {
        console.log('You are logged out')
    }
}

user3.login()

// class- common template- class name starts with caps- need to write constructor
// class is a template of properties
// example - Account class 
// 1. Data- Account No, Name
// 2. Methods - Transfer, checkbalance
// primitive data types can also be assessed as wrapper class  as same like class created for objects,arrays,functions etc...(reference types)
// prototype - if it is represented, it is considered as object
// static - classname.static function/variable - common for class
// same as
// User.displayTotalUsers() ----- Math.sqrt()
// non static call - objectname.nonstatic function/variable 
//  class implemented in ES6

class User {//base class, parent class, super class
    static numberOfUsers = 0;
    constructor(name, age) {
        // instance variable - variable allocated for each object
        this.name = name;
        this.age = age;
        User.numberOfUsers++;
    }

    login() {
        console.group('Hi', this.name)
        console.log('You are logged in')
    } 
    logout() {
        console.log('You are logged out')
    }
    static displayTotalUsers(){
        console.log('Total number of users is'+ User.numberOfUsers++)
    }
}
let userOne = new User('vidhya', 21)
let userTwo = new User('Ramesh', 33)
let userThree = new User('Suresh', 40)
userOne.login()
userTwo.logout()
// console.log('Number of users',User.numberOfUsers)
User.displayTotalUsers()
let movie ='PS1'

let music = new String('ARR')

// inheritance - by mentioning extends, usage of all properties and functions of one class in another class.(for extra properties to be added)

// derived class, child class, sub class
class Paiduser extends User{
    constructor(name,age){
        super(name,age);
        this.storage = 100;
    }
    message(){
        console.log('You have 100GB free storage')
    }
    // overriding - overwriting the same function in subclass
    login(){
        console.log('Thank you for your support')
        return this
    }
}

let paidUser1 = new Paiduser('Dhana',22)
paidUser1.login()
paidUser1.message()
console.log(paidUser1)

// method chaining

paidUser1.login().message()

