// # JavaScript Practice – Arrays & Objects
// 1. Write a function that uses `forEach()` to calculate the total sum of an array.
// 2. Write a function that uses `map()` to return a new array where each number is squared.
// 3. Write a function that uses `filter()` to return only numbers greater than 50
// 4. Write a function that checks whether two values are strictly equal using `===`.
// 5. Write a function that demonstrates array mutability by modifying the original array using `push()`.
// 6. Write a function that removes the last element immutably (without modifying original array).
// 7. Write a function that sorts numbers in ascending order using a proper compare function.
// 8. Write a function that sorts strings alphabetically.
// 9. Write a function that reverses an array without using `reverse()`.
// 10. Write a function that merges two arrays using `concat()` and returns the result.
// 11. Write a function that merges two arrays and removes duplicate values.
// 12. Write a function that manually checks whether a value exists in an array (withot using `includes()`).
// 13. Write a function that uses `includes()` to check if an array contains a specific value.
// 14. Write a function that filters strings starting with "A" using `startsWith()`.
// 15. Write a function that uses `find()` to return the first number greater than 100.
// 16. Create an object and write a function that returns all its keys using a loop.
// 17. Write a function that adds a new property to an object immutably.
// 18. Write a function that updates a property in an object.
// 19. Write a function that checks whether a specific key exists inside an object.
// 20. Write a function that converts an object into an array of key-value pairs.

arr = [1,5,3,2,4]

function sumOfArray(){
  let sum = 0
  arr.forEach(element => {
      sum+=element
    });
    
  return sum
}
// console.log(sumOfArray())



function squareOfArray(){
  let arr2 = arr.map((element)=>{
    return element*element
  })
  return arr2
}
// console.log(squareOfArray())



function greaterThan50(){
  let arr2 = arr.filter((element)=>{
    return element>50
  })
  return arr2
}
// console.log(greaterThan50())




function strictlyEqual(a,b){
  if(a===b){
    return 'Yes'
  }
  else{
    return 'No'
  }
}
// console.log(strictlyEqual(1,'1'))





function mutability(){
  arr.push(50)
  return arr
}
// console.log(mutability())





function removeLast(){
  console.log(arr.slice(0,arr.length-1))
}
// console.log(removeLast())
// console.log(arr)




function sort(){
  return arr.sort((a,b)=>a-b)
}
// console.log(sort())





function alphabetically(){
  let arr = ['a','z','s','g']
  return arr.sort()
}
// console.log(alphabetically())





function reverse(){
  arr2 = []
  for(let i=arr.length-1;i>=0;i--){
    arr2.push(arr[i])
  }
  return arr2
}
// console.log(reverse())





function concat(){
  arr2 = [5,6,7,8]
  return arr.concat(arr2)
}
// console.log(concat())




function mergeUnique(){
  arr2 = [5,1,2,6]
  concat = arr.concat(arr2);
  final = [];

    for (let i = 0; i < concat.length; i++) {
        if (final.indexOf(concat[i]) === -1) {
            final.push(concat[i]);
        }
    }
    return final;
}
// console.log(mergeUnique())




function check(a){
  for(let i =0;i<=arr.length-1;i++){
    if(a==arr[i]){
      return 'Yes'
    }
    else { 
      return 'No'
    }
  }
}
// console.log(check())



function check(a){
  return arr.includes(a)
}
// console.log(check(10))


function checkA(arr){
  let arr2 = arr.filter((element)=>{
    return element.startsWith('A')
  })
  return arr2
}
// console.log(checkA(['Abhinav','bixi']))



function greaterThan100(arr){
  return arr.find(i=>i>100)
}
// console.log(greaterThan100([101,99,98]))



function object(){
  obj = {
    name:'test',
    age:10
  }
  return Object.keys(obj)
}

// console.log(object())



function add(){
  obj = {
    name:'test'
  }
  newObj = {...obj,age:1}
  return newObj
}
// console.log(add())


function update(a){
  obj = {
    name:'test'
  }
  obj.name = a
  return obj
}
// console.log(update('test2'))




function exist(a){
  obj = {
    name:'test'
  }
  if(Object.keys(obj).includes(a)){
    return 'Yes'
  }
  else{
    return "No"
  }
}
// console.log(exist('name2'))

function convert(){
  obj = {
    name:'test'
  }
  return Object.entries(obj)
}
// console.log(convert())