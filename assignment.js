// Question 1. Square and sum the array elements using the arrow function and then find the average of the array. 
let arr = [1,2,3,4,5,6,7,8,9,10];
let squareAndSum = (arr) => {
   let sum = 0;
   arr.forEach((element) => {
    sum += element;
    console.log("Square of the Every array element", element*element);
    });

    console.log("Sum of array elements ", sum );
    console.log("Average of array elements ", sum/arr.length);
}
squareAndSum(arr);

// Question 2. Create a new array using the map function whose each element is equal to the original element plus 5.
 let newArr = arr.map( (el) =>{
    return el+5;
 })
 console.log(newArr);

//  Question 3. Create a new array whose elements are in uppercase of words present in the original array. 
   let str = ["Mango", "Apple", "Grapes", "Banana", "Orange"];
   let newArr2 = str.map( (el) => {
    return el.toUpperCase();
   });
   console.log(newArr2);

//    Question 4. Write a function called doubleandReturnsArgs which accepts an array and a variable number of arguments. the function should return a new array with the original array values and all of the additional arguments doubled. 

let doubleAndReturnArgs = (arr, ...args) => [
    ...arr,...args.map( (el)=>{
        return el*2;
    })
];
console.log(doubleAndReturnArgs([1,2,3,4,5],6,7));


// Question 5. write a function called mergeObjects that accepts two objects and return a new object which contains all the keys and values of the first object and second object. 
const mergeObjects = (obj1,obj2) => ({...obj1, ...obj2});
console.log(mergeObjects({a:1,b:2}, {c:3,d:4}));