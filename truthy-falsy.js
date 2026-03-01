
let data = 0;
data=1;
data = '';
data = ' ';
data = '0';
data = null;
data = undefined;
data = false;
data =true;
data={};
data =[];

if(data){
    console.log('truthy');
}else{
    console.log("falsy")
}


let price =false;
if(!price){
    console.log('price is falsy')
}
else{
    console.log('price is truthy')
}

let value = 0;
if(!!value){
    console.log('is a falsy value')
}else{
    console.log("is a truthy value")
}

if(""){
    console.log('truthy')
}else{
    console.log('falsy')
}