function makeUsernames(arr){
    let temp = arr.map(person => person.username);
    // return temp.join("@ ");
    for(let i = 0; i < temp.length; i++){
        temp[i] ="@" + temp[i] 
        ;
    }
    return temp;
}





console.log(makeUsernames([
  {username:"ahmad"},
  {username:"sara"}
 ]));