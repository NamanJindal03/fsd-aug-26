// "use strict"
// const obj = {
//     name:'naman',
//     age: 10,
//     random: function(){
//         return this
//     }
// }

// console.log(obj.name);
// console.log(obj.random()) //function call hua kaise??? kis point pe

// const randomFuncStorage = obj.random;
// global.randomFuncStorage = randomFuncStorage;
// //
// console.log(randomFuncStorage()); //global
// console.log(globalThis.randomFuncStorage())

//explicit binding -> 
// call bind apply -> 

//using these methods -> you try to exactly assign which value of this 
// you want to supply to function

// function greet(lang) {
//   console.log(`${lang}: Hello ${this.name}`);
// }
// const person = { name: "Sarah" };

//I want to pass a context to greet keyword, in which I am specifying
// the value

// greet.call(person, "En") //we informed that person will be the value of this
// greet.apply(person, ["Gujrati"])
// const returnFunc= greet.bind(person, ["tamil"])
// returnFunc();
// returnFunc();
// returnFunc();
// returnFunc();
// returnFunc();

// greet("en"); //non strict mode -> 


// const object = {
//   message: 'Hello, World!',
//   getMessage() {
//     const message = 'Hello, Earth!';
//     return this.message;
//   }
// };
// console.log(object.getMessage()); // What is logged?


// const obj = {
//     name:'naman',
//     age: 10,
//     random: () => {
//         return this
//     }
// }
// console.log(obj.random())
// console.log(this) //

// const naman = {age: 10}
// const obj = {
//     name:'naman',
//     age: 10,
//     random: function(){
//         //this: naman
//         return () => {
//             return this
//         }
//     }
// }
// const insideFunc = obj.random;
// console.log(insideFunc.call(naman)())


// const object = {
//   message: 'Hello, World!',
//   logMessage() {
//     console.log(this.message); // What is logged?
//   }
// };
// setTimeout(object.logMessage, 1000);

/* () {
    console.log(this.message); // What is logged?
  } 

  globalthis -> message -> does not exist 
    */
//node -> global attach hone nhi deta

// var length = 4;
// function callback() {
//   console.log(this.length); // What is logged?
// }
// const object = {
//   length: 5,
//   method(callback) {
//     callback();
//   }
// };
// object.method(callback, 1, 2);

//global.courseList 
// let user = {
//     firstName: 'naman',
//     lastName: 'jindal',
//     age: 23,
//     courseList: [],
//     buyCourse: (courseName) => {
//         this.courseList.push(courseName) //error
//     },
//     getCourse: function(){
//         console.log(this.courseList);
//     }
// }
// // user.buyCourse('rect');
// user.getCourse(); []

// const world = {
// 	pName: 'Earth',
// 	greet(){
// 		return `I am from the planet ${this.pName}`
// 	},
// 	bye: () => {
// 		return `see you later ${this.pName}`
// 	}
// }
// console.log(world.greet());
// console.log(world.bye());


// class ClickTracker { //this
//   count = 0;

//   // Auto-bound arrow function property
//   handleClick = () => {
//     console.log(this)
//     this.count++;
//     console.log(`Count: ${this.count}`);
//   };
// }

// const tracker = new ClickTracker();
// const detached = tracker.handleClick;
// detached();

//class -> that is derived from the type of functions
// function ClassBased(){
//     //this = {} ->blank
//     // console.log(this)
//     const that = this
//     function random(){
//         console.log(this)
//     }
// }

// class ClassBased2 {
//     constructor(){
//         const that = this;
//         console.log(that)

//         this.abcd = 10101;
//         this.naman = 'nj'
//     };
//     method = () => {
//         console.log(this)
//     }
// }


// const instance1 = new ClassBased();
// const instance2 = new ClassBased2();
// instance2.method()

// function Outer() {
//   this.name = "outer";
//   this.innerFunction = function() {
//     console.log(this.name);
//   };
// }

// const outer1 = new Outer();
// const outer2 = new Outer();

// outer1.innerFunction(); //outer
// const innerFunction2 = outer2.innerFunction;
// innerFunction2(); 

// function Pet(name) {
//   this.name = name;
//   this.getName = () => this.name;
// }
// const cat = new Pet('Fluffy');

// console.log(cat.getName()); // What is logged? Fluffy


// const { getName } = cat;
// console.log(getName());     // What is logged? Fluufy


