// Array Methods 
    // 1. forEach 
    // 2. map 
    // 3. filter 
    // 4. every 
    // 5. some 
    // 6. reduce 

// 1. forEach 
//    Syntax : --> arr.forEach(some function definition or name);

    // first Way 
    let arr = [1,2,3,4,5];
    let print = function (el){
        console.log(el);
    }
    arr.forEach(print);

    // Second Way 
    // let arr = [1,2,3,4,5];
    arr.forEach(function(el){
        console.log(el);
    });

    // Array of object 
    let student = [{
        name : "aman",
        marks : 95
    },
    {
        name : "mohan",
        marks : 88
    },
    {
        name : "rohit",
        marks : 96
    }];

    student.forEach((obj) => {
        console.log(obj);
        console.log(obj.marks);
    });


    // 2. map : --> let newArr = arr.map(some function definition or name);
    // map() : ye  complete new Array return karta hai 
       arr2 = [1,2,3,4,5];
      let double = arr2.map((el)=>{
        return el*2;
       })
       console.log(double);

       let cgpa = student.map( (obj) =>{
        return obj.marks / 10;
       })
       console.log(cgpa);


     // 3. filter : --> let newArr = arr.filter(some function definition or name);
    // filter() : filter mathod true or false pe kaam karta hai agar filter true value return karta hai to new array mai value add kar dege agar value false return karta hai  to new array mai value nahi add karege
    let nums = [2,4,1,5,6,2,7,8,9];
    let even = nums.filter( (num) => {
      return num%2==0
     } );
    console.log(even);


    // 4. every : --> Returns true if every element of array gives true for some function. Else return false. 
    // arr.every(some function definition or name)
    // let arr4 = [1,2,3,4,5];
    let arr4 = [2,4,6];
    let n = arr4.every( (el)=>{
        return el%2 == 0;
    });
    console.log(n);


    // 5. some : --> Returns true if some element of array gives true for some function. Else return false. 
    // arr.some(some function definition or name)
    // let arr5 = [1,2,3,4,5];
    let arr5 = [2,4,6];
    let n1 = arr5.some( (el)=>{
        return el%2 == 0;
    });
    console.log(n1);


    // 6. reduce : --> Reduces the array to a single value. 
    // arr.reduce(reducer function with 2 variables for (accumulater, element));
    let arr6 = [1,2,3,4,5];
    let red = arr.reduce( (res, el) =>{
        return res+el;
    });
    console.log(red);


    // Finding maximum in an array 
    let arr7 = [2,3,4,5,3,4,7,8,10,2];
    let result = arr7.reduce( (max, el) =>{
        if(el>max){
            return el;
        }
        else{
            return max;
        }
    });
    console.log(result);


    // Question 1. Check if all numbers in our array are multiples of 10 or not. 
    let arr8 = [10,20,40,50,60,70,80];
    let res = arr8.every( (el)=> {
        return el%10 == 0;
    });
    console.log(res);

    // Question 2. Create a function to find the min number in an array. 
    let arr9 = [22,45,78,96,54,87];
    let result1 = arr9.reduce( (min, el) =>{
        if(min < el){
            return min;
        }
        else{
            return el;
        }
    });
    console.log(result1);


    // Default Parameters : --> Giving a default value to the arguments. 
    //    Syntax : function funcName(a, b=2){
           // do something
    //    }

    function sum(a,b=6){
        return a+b;
    }
    console.log(sum(5));


    // Spread : --> Expands an iterable into multiple values
    //  function funcName(...arr){
        // do something
    //  }

    let arr10 = [1,2,3,4,5,6,8,9];
    console.log(arr10);
    console.log(...arr10);

    let str = "Hare Krishna";
    console.log(...str);

    // Spread with array Literals
    let arr11 = [1,2,3,4,5];
    console.log(arr11);
    let newArr = [...arr11]
    console.log(newArr);

    let chars = [..."Krishna"];
    console.log(chars);

    let odd = [1,3,5,7,9];
    let even1 = [2,4,6,8];
    let merge = [...odd, ...even1];
    console.log(merge);

    // Spread with Object Literals
    let data = {
        email : "krishna@gmail.com",
        password : "abcd"
    };
    let datacopy = {
        ...data,
        id : 123
    };
    console.log(data);
    console.log(data.email);
    console.log(datacopy);
    console.log(datacopy.password);
    console.log(datacopy.id);

    let obj1 = {..."Krishna"};
    console.log(obj1);



    // Rest : --> Allows a function to take indefinite number of arguments and bundle them in an array. 

    function sum4(...args){
        for(let i=0; i<args.length; i++){
            console.log("you give us :", args[i]);
        }
    }
    sum4();

    function min(){
        console.log(arguments);
        console.log(arguments.length);
    }
    min(1,2,3,4);


    function sum5(msg, ...args){
        console.log(msg);
        return args.reduce((sum, el)=>(sum+el));
    }
    console.log(sum5("Hare Krishna",1,2,3,4,5,6));


    // Destructuring : --> Storing values of array into multiple variables
    let names = ["tony", "bruce", "steve", "peter"];
    let [winner, runnerup] = names;
    console.log(winner, runnerup);

    let names1 = ["tony", "bruce", "steve", "peter", "mohan", "rohan"];
    let [winner1, runnerup2, thirdrunner, ...other] = names1;
    console.log(winner1, runnerup2, thirdrunner, other);

    // Destructuring Objects
    const student3 = {
        name : "Krishna",
        class : 9,
        age : 15,
        subjects : ["hindi", "english", "math", "science", "social acience"],
        username : "krishna123",
        password : 1234,
    };
    const {age, name} = student3;
    const {username : user, password : pass, city = "mumbai"} = student3;
    console.log(user, pass, city);
    console.log(age, name);
    
