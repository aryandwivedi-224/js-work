// const User={
//     name:"aryan",
//     email:"aryan@gmail.com"
// }

// const Teacher={
//     makevideo:true
// }
// const teachersupport={
//     isavailable:false
// }

// const TAsupport={
//     makeassingnment:'js assingment ',
//     fulltime:true,
//     __proto__:teachersupport
// }

// Teacher.__proto__=User



// modern syntax


// let anothername="shivam  ";
// String.prototype.truelenth=function(){
//     console.log(`${this}`);
//     console.log(`true length is : ${this.trim().length}`);
// }

// anothername.truelenth();
// "aryandubey    ".truelenth();

// console.log(`${this}`);


// function show() {
//   console.log(this);
// }
// show();

// const  st2={
//     name:"aryan@gamial.com"
// }

// const student = { name: "Ravi" };
// const teacher = {
//   name: "Aryan",
//   sayName: function () {
//     console.log(this.name);
//     // console.log(this.email);
    
//   },
// };

// teacher.sayName();       // "Aryan"
// teacher.sayName.call(st2); // "Ravi"


// function greet(greeting, punctuation) {
//   console.log(`${greeting}, ${this.name}${punctuation}`);
// }

// const person = { name: "Aryan" };

// greet.call(person, "Hello", "!"); 
// // "Hello, Aryan!"



// let otp=""
//  function otpgenrator(l){
//      for(let i=1; i<=l; i++)
//      {
//         otp=otp+Math.floor(Math.random()*10)
//      }
//  }
//    otpgenrator(6);
//  console.log(otp);
 


// let otp=""

//  function otpgenrator(l){
//      for(let i=1; i<=l; i++)
//      {
//         otp=otp+Math.floor(Math.random()*10)
//      }
//  }
//    otpgenrator(6);
//  console.log(otp);



// class User{
//   constructor(username,email,password)
//   {
//     this.username=username;
//     this.email=email;
//     this.password=password;
//   }


// encryptPassword(){
//   return  `${this.password}abc`

// }
// changeUsername(){
//   return `${this.username.toUpperCase()}`
// }

// }
// const  obj=new User("aryan","aryan@gmail.com","123")

// console.log(obj.encryptPassword());
// console.log(obj.changeUsername());



// class User  {
//   constructor(username){
//     this.username=username;
//   }
//   logMe(){
//     console.log(`USERname is ${this.username}`);
    
//   }
// }

// class Teacher extends User {
//   constructor(username , email,password){
//     this.email=email;
//     this.password=password;
//   }
//   addCourse(){
//     console.log(`A new course was added by ${this.username}`);
    
//   }
// }
// const obj=new User("aryan","aryan@gmail","123")
//  obj.logMe()

//  const obj2=new User("masalachai")
//  obj2.logMe();

//  console.log(obj instanceof User);
//  console.log(obj2 instanceof User);




// conversion


// let score=undefined;
// console.log(typeof score);
// console.log(typeof (score));

// let valueInNUmber=Number(score);

// console.log(typeof valueInNUmber);
// console.log(valueInNUmber);

// const arr=["aryan", "dwivedi"];
// arr[0]="legend";
// console.log(arr[0]);
// console.log(arr);
// arr=["this array may be overwrite "]// here the cosnt arr is fixed the refrence of the value but we can change the inner value of arrya and
// also not be assing new array


// let arr=["aryan", "dwivedi"];
// arr[0]="legend";
// console.log(arr[0]);
// console.log(arr);
// arr=["this array may be overwrite "]
// console.log(arr);


arr=[1,2,3, 3]
arr[7]=7;
console.log(arr);
// console.log();
// console.log(arr.indexOf(7));

let pos=arr.findI   


