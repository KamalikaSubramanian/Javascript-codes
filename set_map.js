// Set object - Collection of values(repetive values cannot be stored, only unique values can be stored)
// only primitive types are strictly unique, reference types are not unique because of its different address

// add - .add() for Set()

let arr = [1,1,2,3,4,5,5,6,7,8,9,9]
let myset1 = new Set(arr)
console.log(arr)
console.log(myset1)

let myset2 = new Set()
 myset2.add(4)
 myset2.add(5)
 myset2.add('kamali')
 myset2.add({a:2,b:4})
 myset2.add([12,13,14])
 myset2.add(4)
 console.log(myset2)

let obj = {a:2,b:4}
myset2.add(obj)
console.log(myset2.size)
console.log(myset2.has(5)) 
console.log(myset2.delete(4))
// for array change (Array.from)
let arr2 = Array.from(myset2)
console.log(arr2)

// map objects are collections of key-value pairs.
//A key in the map may only occur once
// key or value can be object
// duplicate keys not inserted but replaced in old value

// add = .set() for Map()
let map1 = new Map()
map1.set('a',1)
map1.set('b',2)
map1.set('c',3)
console.log(map1)
console.log(map1.size)
console.log(map1.has('a'))
console.log(map1)
console.log(map1.get('a'))

map1.set('d',3)
map1.set('e',4)

for(let i of map1)
    console.log(i)

for(let [k,v] of map1)
    console.log(k)
   
for (let k of map1.keys()){
    console.log(k)
}
map1.forEach((v,k)=>{
    console.log('key',k,'value',v)
})

// 2d array to map
 let kvarray = [['a',1],['b',1]]
let map2 = new Map(kvarray)
console.log(map2)

