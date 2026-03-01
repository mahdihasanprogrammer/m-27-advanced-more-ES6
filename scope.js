
const price = 40;

// doubleIt(5);

function add(a, b){
    const factor = 0.5;
    const result = price - ((a+b)*factor);
    return(result)
  
    
}

console.log(add(10,20))


function doubleIt(num){
   const total = (num + add(10,20));

   console.log(total)

   function addTwo(){
    const result =total *2;
    return result
   }
   console.log(addTwo())
}








