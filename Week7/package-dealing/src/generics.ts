// function getValue(value: any): any{
//     return value
// }

// function getValue(value: string| number| boolean): string | number | boolean {
//     return JSON.stringify(value)
// }

// const result1 = getValue(100);
// const result2 = getValue('hello');
// const result3 = getValue(true);

// if(typeof result1 !== 'string' && typeof result1 !== 'boolean'){
//     // console.log(result1.toFixed(2)); //error dena shuru krdega
// }
// console.log(result2);
// console.log(result3);


//this is satisfying our TS and we are getting no errors

//but problem? any is basically you are not using typescript 
//you are just by passing it 

//we are letting the function know that you have a generic type
// fixed type -> 
// function getValue2<hat> (value: hat): string{
//     return JSON.stringify(value);
// }

// const numberResult = getValue2<number>(100);
// const stringResult = getValue2<string>("hello");
// const booleanResult = getValue2<boolean>(true)

// console.log(stringResult) //i cannot do this
 
// function getFirstElement<T>(arr: T[]): T| undefined{
//     return arr[0]
// }
// const result = getFirstElement(['a', 'b', 'c']);
// // const result10 = getFirstElement([]);
// console.log(result) //if i put up over here a number 

// //I want to create a generic typescript based function to reverse 
// //an array

// function reverseArray<T>(arr: T[]): T[]{
//     return arr.reverse()
// }
// const reversedArr = reverseArray(['a', 'b', 'c']);
// // const result10 = getFirstElement([]);
// console.log(reversedArr) //if i put up over here a number 


// //multiple generic types -> 
// function createAPair<T, U>(first: T, second: U){
//     return {
//         first, second
//     }
// }
// const pair = createAPair("age", 28)
// console.log(pair)

// console.log(pair.first) //choddd 

// interface HasLength { length: number; } 

// function logLength<T extends HasLength>(item: T): T { 
// console.log(item.length); // Safe access guaranteed! 
//   return item; 
// } 

// logLength("Hello TypeScript"); // OK 
// logLength([1, 2, 3]); // OK // 
// logLength(123); // Error: number has no length


// api deal -> 
// product | user api

//api -> major contract sturcutre same 

//every api that we create 
//irrespective whether it is user, product or anything else

//success, data -> now I want to take advantage of this situaiton
// help me create something which can be done for this. 

interface ApiResponse<T> {
    success: boolean,
    data: T
}

interface IUser {
    id: string,
    name: string
}
interface IProduct {
    id: string, 
    price: number
}

const productResponse: ApiResponse<IProduct> = {
    success: true,
    data: {
        id: "101",
        price: 200
    }
}

// interface IUserResponse {
//     success: boolean;
//     data: {
//         id: string,
//         name: string
//     }
// }

// interface IProductResponse {
//     success: boolean,
//     data: {
//         id: string, 
//         price: number
//     }
// }

// interface Entry<k,v> {
//     key: k, 
//     value: v
// }

// const item: Entry<string,number> = {
//     key: 'age',
//     value: 28
// }


type UserRoles = Record<string, string>

const roles: UserRoles = {
    admin: 'Full access',
    editor: "edit access",
    viewer: 'view access'
}

type Role = "admin" | "viewer" | "editor"

type userPermissions = Record<Role, string>
const permissions: userPermissions = {
    admin: 'content access',
    viewer: 'view anything',
    editor: 'edit anything'
}


interface User{
    id: number;
    name: string;
    email: string;
}

type UserMap = Record<number, User>

const users: UserMap = {
    1: {
        id: 2,
        name: 'naam',
        email: 'naaam',
    }
}