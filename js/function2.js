function sayHi() {
  console.log("Hi");
}

function greet(greeting = "Jambo") {
  console.log(greeting);
}

function area(length, width = null) {
  if (width === null) {
    return length ** 2;
  }
  return length * width;
}

sayHi();
greet("Hello");
greet();
console.log("square area:", area(10));
console.log("rectangle area:", area(10, 4));

function addDeclaration(a, b) {
  return a + b;
}

const addArrow = (a, b) => a + b;

const anonymousGreeting = function () {
  console.log("Hello from anonymous function");
};

console.log("declaration result:", addDeclaration(5, 8));
console.log("arrow result:", addArrow(5, 8));
anonymousGreeting();

const square = (num) => num ** 2;
console.log("square:", square(13));

function getPercentage(score, outOf) {
  return Math.round((score / outOf) * 100);
}

function getTotalPercentage(scores, toPercentage) {
  let total = 0;
  for (const score of scores) {
    total += toPercentage(score.mark, score.outOf);
  }
  return total;
}

const marks = [
  { mark: 24, outOf: 30 },
  { mark: 25, outOf: 50 },
  { mark: 63, outOf: 70 },
  { mark: 80, outOf: 100 },
];

console.log("total percentages:", getTotalPercentage(marks, getPercentage));

function print(input) {
  console.log(input);
}

function salamu(name, greeting, callback) {
  callback(greeting + " " + name);
}

salamu("Mwero", "Hola!", print);

(function () {
  console.log("IIFE: this runs immediately after definition");
})();

((name) => {
  console.log("IIFE with parameter:", name);
})("Mwero");