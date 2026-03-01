const numbers = [1,2,3,4,5,6,7,8];
// function checkNumber(num){
//     if( num%2===0){
//         return num;
//     }
// }
// console.log(checkNumber(2))
// console.log(checkNumber(4))
// console.log(checkNumber(6))
// const evenNumber = numbers.filter(checkNumber)


const evenNumber = numbers.filter(num => num%2===0);
console.log(evenNumber)




const friends =['salman','hp', 'sahil', 'taskin','saifi', 'mustafiz'];
const friend = friends.filter( frd => frd.length != '5');
console.log(friend);

// function callback(name){
//     if(name.length !='5'){
//         return name;
//     }
// }
// console.log(callback('salman'))
// console.log(callback('hp'))
// console.log(callback('saifi'))


// const frd = [];
// for(const fdr of friends){
//     if(fdr.length != '5'){
//         frd.push(fdr)
//     }
// }
// console.log(frd);


const students =[
    {name:'Ahmad',age:25},
    {name:'Ahmad',age:61},
    {name:'Ahmad',age:15},
    {name:'Ahmad',age:35},
    {name:'Ahmad',age:41},
    {name:'Ahmad',age:50},
];

// ---------------------------older system;
// const obj = [];
// for(const student of students){
//     if(student.age <30){
//         obj.push(student)
//     }
// }
// console.log(obj);


// --------------------------------new system using filter; short code;
const youngestStudent = students.filter(student =>student.age <30);
console.log(youngestStudent)
