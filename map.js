const numbers =[1,2,3,4,5];

// const doubled =[];
// for(const num of numbers){
//     doubled.push(num*2)
// }
// console.log(doubled)

const doubled =numbers.map(num => num+5);
// console.log(doubled);
const doubled1 = function (num){
    return num*5;
}

// console.log(numbers.map(doubled1));

const names =['saif','Mahdi','Taskin','Injamam'];
const firstLetter = names.map(name => name[0]);
// console.log(firstLetter)


const products =[
    {name:'tablet', price:15000},
    {name:'Laptop', price:45000},
    {name:'mobile', price:30000},
]
const name =products.map((pd, index,productsArray ) =>{
    const upper = pd.name.toUpperCase();
    // console.log(upper, index,productsArray)
    return upper
});
// console.log(name)



// for each example:
const nums = [10,20,30,40,5,54];
const newNums =nums.forEach(n =>{
    if(n%2===1){
        console.log(n)
    }
})


const items =[12,24,22,66];
function forMap(num){
    return num*2;
}

const doubledItem = items.map(forMap);
console.log(doubledItem)



