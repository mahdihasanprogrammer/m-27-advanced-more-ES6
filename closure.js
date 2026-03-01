function outer(){

//     function inner(){
//        console.log('inner function is here');
//        return 'i am returning inner'
//     }
    
//     return inner
// }

// const result =  outer();
// console.log(result())


    function inner(){
       console.log('inner function is here');
       return 'i am returning inner'
    }
    
     console.log(inner())
}


outer();
// console.log(result);



function counter(){
    let count =0;

    function innerFunction(){
        count = count+1;
        console.log('update count of ', count)
    }
    return innerFunction;
}

const output = counter();
const output1 =counter()
output();
output();
output();
output1()
output1()
output1()
output1()


output()
output()
output()
output()



