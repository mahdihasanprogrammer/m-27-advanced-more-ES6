function arrSum(arr1, arr2){
    arr1[0]= 100;
    arr2[0]=200;

    const first = arr1[0];
    const second = arr2[0];
    const total = first+second;
    return total;
}

const arr1 = [50,20,30];
const arr2 = [20,40,80];

console.log("before calling",arr1, arr2,);
console.log(arrSum(arr1,arr2));
console.log("after calling", arr1, arr2);



