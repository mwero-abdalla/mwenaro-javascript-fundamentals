function greet() {
    console.log("Hello");
}

function greetByName(name, greeting = "Hello") {
    console.log(greeting + " " + name);
}

greet();
greetByName("John", "Good morning");
greetByName("Alex");

function add(a, b) {
    return a + b;
}

function difference(a, b) {
    return a - b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

const sumResult = add(5, 6);
const differenceResult = difference(100, 9);
const divisionResult = divide(8, 4);

console.log("sum:", sumResult);
console.log("difference:", differenceResult);
console.log("division:", divisionResult);