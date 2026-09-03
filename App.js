// sayHi()

// var sayHi=function(){
//     console.log('hi dubey');    
// // }

// console.log( sayHi);
// var sayHi = function() {
//   console.log("hi");
// };

// function chai()
// {
// console.log(this);

// }

// chai();


// function User(){

// console.log(this)


// }

// User();

// console.log(this)

// const user={
//   name : "aryan",
//   age:26,
//   greate:function(){
//     console.log(this.name);

//   }
// }

// const greetFn=user.greate;
// greetFn();


// const user={
//   accountHolder:"aryna",
//   showBlance:function (){

//     const arrowFn =()=>{
//       console.log(this.accountHolder);

//     }
//     arrowFn();
//   }

// }

// console.log(user.showBlance());




// Object



// const user={

//   name:"aryan",
//   age:26,
//   address:"pBH"
// }

// console.log(Object.getOwnPropertyDescriptor(user,"name"))


// const user = {
//   name: "Aryan",
//   age: 26
// };

// Object.defineProperty(user, "age", {
//   writable: false,      // ab age change nahi ho sakti
//   enumerable: false,
//   configurable: false
// });
// console.log(Object.keys(user));
// delete user.age;

// user.age = 30; // koshish karo change karne ki
// console.log(user); // kya print hoga?

// function createUser(){
//   let age = 26

//   return {

//     name: "aryan",
//     getAge:function(){

//       return age;
//     }
//   }
// }

// const user=createUser();
// console.log(user.age);
// console.log(user.getAge())


// function Car(brand) {
//   this.brand = brand;
// }

// Car.prototype.honk=function(){
//   console.log(`${this.brand} says beep`);

// }

// const car1=new Car("Toyota");
// const car2=new Car("Honda")


// console.log(car1.honk === car2.honk);
// console.log(car1 === car2.honk);
