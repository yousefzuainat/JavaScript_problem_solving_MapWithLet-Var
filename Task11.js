function sumNumbers(arr){
    return arr.reduce((sum,num) => sum + num,0);
}

console.log(sumNumbers([1,2,3,4,5]));