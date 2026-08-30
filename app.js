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


const user={
  accountHolder:"aryna",
  showBlance:function (){

    const arrowFn =()=>{
      console.log(this.accountHolder);
      
    }
    arrowFn();
  }

}

console.log(user.showBlance());
