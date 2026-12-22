//Prototype  and classes

// const { Children } = require("react");

// const obj = {
//     name:"Rohit",
//     age:30,
//     greet: function(){
//         console.log("Hello Madam");
//     }
// };
// console.log(obj.name);
// console.log(globalThis);

//learn about this keyword

// 'use strict'
// console.log(this);

//Function

const user = {
    name:"Rohit",
    age:30,
    greet:function(){
        console.log(`h1 ${this.user}`);
    }
}
user.greet();
