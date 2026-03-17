function countBig(arr){
    return arr.filter(num => num > 50).length;
}

console.log(countBig([20,60,80,100,40]));