console.log("Hello, World!");

alert("Welcome to JavaScript!");
const shouldContinue = confirm("Do you want to continue?");
const fullName = prompt("Enter your name:");
console.log("confirm result:", shouldContinue);
console.log("prompt result:", fullName);

let age;
age = 12;
age = 18;

const studentName = "Mwero";
const isAdmin = false;
const account = null;

console.log(age, typeof age);
console.log(studentName, typeof studentName);
console.log(isAdmin, typeof isAdmin);
console.log(account, typeof account);

const num1 = 8;
const num2 = 3;

console.log("8 + 3 =", num1 + num2);
console.log("8 - 3 =", num1 - num2);
console.log("8 * 3 =", num1 * num2);
console.log("8 / 3 =", num1 / num2);
console.log("8 % 3 =", num1 % num2);
console.log("8 ** 3 =", num1 ** num2);

let counter = 10;
counter += 2;
counter -= 1;
counter *= 3;
counter /= 3;
console.log("counter:", counter);

const a = 5;
const b = "5";
const c = 3;

console.log("a == b", a == b);
console.log("a === b", a === b);
console.log("a > c", a > c);
console.log("a < c", a < c);
console.log("a >= c", a >= c);
console.log("a <= c", a <= c);

const myAge = 10;
const isKenyan = true;
console.log("adult and kenyan", myAge >= 18 && isKenyan);
console.log("adult or kenyan", myAge >= 18 || isKenyan);
console.log("not true", !true);



