// console.log('a')
// console.log('b')
// console.log('c')
// console.log('d')

// for(let i=0; i< 1000000; i++){
//     console.log(i)
// }
// console.log('end')

//generic flow of JS ->


//I can offload the tasks to some other system 

//browser -> 


// 1second -> || it will take atleast 1second
// setTimeout(()=>{
//     console.log('start')
// }, 1000) //assign

// //block krta  -. thread self handle krne pdte
// for(let i=0; i< 1000000; i++){
//     console.log(i)
// }
// for(let i=0; i< 1000000; i++){
//     console.log(i)
// }

// for(let i=0; i< 1000000; i++){
//     console.log(i)
// }

// console.log('end')
//current task khatam krna padta then only it can take the 
//task that he previously assigned to someone else

//blocking task 
//non blocking task

// console.log('here 1')

// setTimeout(()=>{
//     console.log('here2')
// },0)

// console.log('end')

//here 1 
//end 
//here2

//callback 
// setInterval(()=>{
//     console.log('every t second')
// }, 1000)

//modern things -> 
//callbacks -> 

//promises -> 

// setTimeout(()=>{
//     console.log('executing')

// }, 1000)

//after the 1 second timeout I want to run another big task 

// setTimeout(()=>{
//     console.log('executing')
//     setTimeout(()=>{
//         console.log('do another big task')

//         setTimeout(()=>{
//             console.log('new task')
//         }, 4000)
//     }, 2000)
// }, 1000)

//libraries level apply -> 
//we had to send our code to somebody elses code level -> 
//we are dependent on another to execute our code well
// we are not getting the 

//inversion of control -> 

//promises -> 

//async pending -> resolved
//library
//Promise <pending>
const newPromise = new Promise((resolved, rejected) => {
    //we do not have async task so we are temporarily delying using settimeout
    setTimeout(()=>{
        const randomNumber = Math.random();
        if(randomNumber > 0.5){
            rejected('ahhhhh error aa gaya')
        }
        else{
            resolved('Data aa gaya, maze aa gye')
        }
    }, 1000)
})
//
// console.log(newPromise); 
//when you logged the promise, it did not know the answer
console.log(newPromise)
newPromise
    .then((data)=>{
        console.log('hre',data)
    })
    .catch((err)=>{
        console.log('Error',err)
    })

//0.02 seconds
console.log('end') //print

setTimeout(()=>{
    console.log(newPromise)
},0)


//practical saath me chiz dikhauga -> fetch () 
//then we willl again see the above code 
// we will convert the above code into a function based promise rather than variable based (you will do)