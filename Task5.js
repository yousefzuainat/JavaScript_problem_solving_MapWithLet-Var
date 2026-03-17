function getNames(arr){
    return arr.map(person => person.name);
}

console.log(getNames([
  {name:"Ali",age:20},
  {name:"Sara",age:25}
 ]));