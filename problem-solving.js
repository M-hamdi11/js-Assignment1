//q1
var string1 = "123";
var stringToNumber = Number(string1);
console.log(stringToNumber + 7); // Output: 130
console.log("-------------------------------------------------");
//q2
const x = 0;
if (!x) {
    console.log("invalid");
}
console.log("-------------------------------------------------");
//q3
for (let i = 0; i < 10; i++) {
    if (i % 2 == 0) {
        continue;
    }
    else {
        console.log(i);
    }
}
console.log("-------------------------------------------------");
//q4
const arr = [1, 2, 3, 4, 5];
arr.filter(function (num) {
    if (num % 2 == 0) {
        console.log(num);
    }
})
console.log("-------------------------------------------------");
//q5
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combinedArr = [...arr1, ...arr2];
console.log(combinedArr);
console.log("-------------------------------------------------");
//q6
const day = 4;
switch (day) {
    case 1:
        console.log("sunday");
        break;
    case 2:
        console.log("monday");
        break;
    case 3:
        console.log("tuesday");
        break;
    case 4:
        console.log("wednesday");
        break;
    case 5:
        console.log("thursday");
        break;
    case 6:
        console.log("friday");
        break;
    case 7:
        console.log("saturday");
        break;
}
console.log("-------------------------------------------------");
//q7
const strarray = ["122", "123232", "12345232"]
const updatedStrArray = strarray.map(function (str) {
    return str.length;
});
console.log(updatedStrArray);
console.log("-------------------------------------------------");
//q8
function isDivisible(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        return "Divisible by both 3 and 5";
    }
    else {
        return "Not divisible by both 3 and 5";
    }
}
console.log(isDivisible(15));
console.log(isDivisible(10));
console.log("-------------------------------------------------");
//q9
const square = (num) => num * num;
console.log(square(5));
console.log("-------------------------------------------------");
//q10
const person = {
    name: "mahmoud",
    age: 21,
}
function getPersonInfo(person) {
    const { name, age } = person;
    console.log(`${name} is ${age} years old.`);
}
getPersonInfo(person);
console.log("-------------------------------------------------");
//q11
function sum(...numbers) {
    for (let i = 0; i < numbers.length; i++) {
        if (typeof numbers[i] !== 'number') {
            return "Error: All arguments must be numbers.";
        }
        else {
            let total = 0;
            for (let i = 0; i < numbers.length; i++) {
                total += numbers[i];
            }
            return total;
        }
    }
}
console.log(sum(1, 2, 3, 4, 5, 6, 7, 8));
console.log("-------------------------------------------------");
//q12
function promisMe() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("success");
        }, 3000);

    })
}
promisMe().then((message) => {
    console.log(message);
    console.log("-------------------------------------------------");
});
//q13
const largestarray = [1, 2, 3, 4, 40, 80, 7, 8, 99];
function findLargest(arr) {
    let largestnum = arr[0];
    for(let i=0;i<arr.length;i++){
        if(arr[i]>=largestnum){
            largestnum=arr[i];
        }
    }
    return largestnum;

}
console.log(findLargest(largestarray))

console.log("-------------------------------------------------");
//q14
const obj={
    name:"mahmoud",
    age:21,
};
 
function convertObjToArr(obj){
const keysArray= Object.keys(obj);
return keysArray;

}
console.log(convertObjToArr(obj));
console.log("-------------------------------------------------");
function splitToArray(txt){
return txt.split(" ")
}
console.log(splitToArray("The quick brown fox"));
console.log("-------------------------------------------------");