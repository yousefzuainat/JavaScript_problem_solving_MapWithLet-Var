function addAdult(arr) {
    return arr.map(person => ({
        ...person,
        adult: person.age >= 18
    }));
}

console.log(addAdult([
    { name: "Ali", age: 20 },
    { name: "Sara", age: 15 }
]));
