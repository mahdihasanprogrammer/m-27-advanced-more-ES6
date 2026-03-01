
function add(a, b, c){
    console.log(arguments[3])
    const result = a+b+c;
    return result
}
const arg = add(2,4,6,8,10);
console.log(arg)