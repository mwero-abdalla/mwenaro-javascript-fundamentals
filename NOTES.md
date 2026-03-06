# JavaScript Notes (Beginner to Fundamentals)

These notes are structured for teaching beginners JavaScript from scratch.
Each topic includes:
- a short definition,
- key explanation,
- practical examples.

---

## 1) JavaScript Intro

### What is JavaScript?
JavaScript (JS) is a programming language used to make web pages interactive.
- HTML = structure
- CSS = styling
- JS = behavior and logic

### Why JavaScript?
- Runs in the browser (client side)
- Can also run outside browser (Node.js)
- Used for web apps, APIs, mobile apps, automation, and more

---

## 2) Connecting JavaScript to a Web Page

There are 3 common ways:

### A) Inline JavaScript (inside an HTML element)
```html
<button onclick="alert('Hello!')">Click me</button>
```
Use only for quick demos. Avoid in real projects.

### B) Internal JavaScript (inside `<script>` tag in HTML)
```html
<script>
  console.log('Hello from internal JS');
</script>
```
Good for small experiments.

### C) External JavaScript (separate `.js` file)
```html
<script src="./js/main.js"></script>
```
Best practice for real projects (clean, reusable, maintainable).

> Tip: Place script before `</body>` or use `defer` in `<head>` to ensure HTML loads first.

---

## 3) First Output in JS

### `console.log()`
Prints to browser console.
```js
console.log('Hello, World!');
```

### Pop-ups

#### `alert()`
Shows message only.
```js
alert('Welcome!');
```

#### `confirm()`
Returns `true` or `false`.
```js
const isSure = confirm('Do you want to continue?');
console.log(isSure);
```

#### `prompt()`
Takes user input as string.
```js
const name = prompt('Enter your name:');
console.log(name);
```

---

## 4) Variables: `var`, `let`, `const`

A variable stores data.

```js
let age = 20;
const country = 'Kenya';
```

### `var` (old way)
```js
var score = 10;
```
- Function-scoped (not block-scoped)
- Can be re-declared and re-assigned
- Hoisted in confusing ways
- Causes hard-to-debug bugs

### `let` (modern, mutable)
```js
let score = 10;
score = 12; // allowed
```
- Block-scoped (`{ }`)
- Can be re-assigned
- Cannot be re-declared in same scope

### `const` (modern, preferred default)
```js
const PI = 3.14;
```
- Block-scoped
- Must be initialized
- Cannot be re-assigned
- Use by default unless value must change

### Why we avoid `var`
1. Scope problems in loops/conditions
2. Re-declaration issues
3. Hoisting behavior is error-prone

Use rule:
- Start with `const`
- Use `let` only when reassignment is needed
- Avoid `var`

---

## 5) Operators (Arithmetic + common ones)

### Arithmetic operators
```js
const a = 8;
const b = 3;

console.log(a + b); // 11
console.log(a - b); // 5
console.log(a * b); // 24
console.log(a / b); // 2.666...
console.log(a % b); // 2 (remainder)
console.log(a ** b); // 512 (8^3)
```

### Assignment operators
```js
let x = 10;
x += 2; // 12
x -= 1; // 11
x *= 2; // 22
x /= 11; // 2
```

### Comparison operators
```js
console.log(5 == '5');  // true  (loose)
console.log(5 === '5'); // false (strict, preferred)
console.log(7 > 3);     // true
```

### Logical operators
```js
console.log(true && false); // false
console.log(true || false); // true
console.log(!true);         // false
```

---

## 6) Primitive Data Types

Primitive = single/simple value.

1. `number` → `10`, `3.14`, `-7`
2. `string` → `'Hello'`, `"JS"`
3. `boolean` → `true`, `false`
4. `undefined` → declared but no value
5. `null` → intentionally empty value
6. `symbol` → unique identifiers (advanced)
7. `bigint` → very large integers (advanced)

```js
let n = 12;              // number
let username = 'Asha';   // string
let isAdmin = false;     // boolean
let data;                // undefined
let selectedUser = null; // null
```

> `typeof null` returns `'object'` (historical JS quirk).

---

## 7) Complex Data Types

Complex (reference) types hold grouped values.

### A) Arrays
Ordered list (index starts at `0`).
```js
const fruits = ['Mango', 'Orange', 'Banana'];
console.log(fruits[0]); // Mango
console.log(fruits.length); // 3
```

#### Array operations: access, assign, update, delete

1. **Access values**
```js
const scores = [10, 20, 30, 40];
console.log(scores[0]); // first item
console.log(scores[scores.length - 1]); // last item
```

2. **Assign values**
```js
const colors = [];
colors[0] = 'Red';
colors[1] = 'Blue';
console.log(colors); // ['Red', 'Blue']
```

3. **Update values**
```js
const cities = ['Nairobi', 'Mombasa', 'Kisumu'];
cities[1] = 'Nakuru';
console.log(cities); // ['Nairobi', 'Nakuru', 'Kisumu']
```

4. **Delete values**
```js
const nums = [1, 2, 3, 4];

nums.pop(); // removes last -> [1,2,3]
nums.shift(); // removes first -> [2,3]
nums.splice(0, 1); // removes from index -> [3]
```

> Avoid `delete nums[1]` for arrays because it leaves an empty slot.

### B) Objects
Key-value pairs.
```js
const student = {
  admNo: 605,
  name: 'Mwero',
  age: 20,
  isKenyan: true,
};

console.log(student.name);     // dot notation
console.log(student['admNo']); // bracket notation
```

#### Object operations: access, assign, update, delete

1. **Access values**
```js
console.log(student.name); // dot notation
console.log(student['admNo']); // bracket notation
```

2. **Assign new properties**
```js
student.school = 'GoMyCode';
student['country'] = 'Kenya';
```

3. **Update existing values**
```js
student.age = 21;
student['name'] = 'Amina';
```

4. **Delete properties**
```js
delete student.isKenyan;
```

#### Common Object methods (built-in)
```js
const user = { id: 1, name: 'Ali', role: 'student' };

console.log(Object.keys(user));   // ['id', 'name', 'role']
console.log(Object.values(user)); // [1, 'Ali', 'student']
console.log(Object.entries(user)); // [['id',1],['name','Ali'],['role','student']]

const profile = { age: 20 };
const merged = Object.assign({}, user, profile);
console.log(merged);
```

#### Object types (briefly)
1. **Object literal**: `{ name: 'Ali' }` (most common)
2. **Built-in objects**: `Array`, `Date`, `Math`, `Map`, etc.
3. **Custom/class objects**: created with `class` and `new`

---

## 8) Control Structures

### A) `if`
```js
const age = 18;
if (age >= 18) {
  console.log('Adult');
}
```

### B) `if...else`
```js
if (age >= 18) {
  console.log('Adult');
} else {
  console.log('Minor');
}
```

### C) `if...else if...else`
```js
const score = 72;
if (score >= 80) {
  console.log('A');
} else if (score >= 60) {
  console.log('B');
} else {
  console.log('C');
}
```

### D) `switch`
Use when checking one variable against many exact values.
```js
const day = 2;

switch (day) {
  case 1:
    console.log('Monday');
    break;
  case 2:
    console.log('Tuesday');
    break;
  default:
    console.log('Invalid day');
}
```

---

## 9) Loops

### A) `while`
```js
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}
```

### B) `do...while`
Runs at least once.
```js
let j = 10;
do {
  console.log(j);
  j++;
} while (j < 10);
```

### C) `for`
```js
for (let k = 0; k < 5; k++) {
  console.log(k);
}
```

### D) `for...of`
For iterables (arrays, strings).
```js
const names = ['Alex', 'Mary'];
for (const name of names) {
  console.log(name);
}
```

### E) `for...in`
For object keys.
```js
const user = { name: 'Asha', age: 21 };
for (const key in user) {
  console.log(key, user[key]);
}
```

---

## 10) Functions

Function = reusable block of code.

### A) Without parameters
```js
function greet() {
  console.log('Hello');
}
greet();
```

### B) With parameters (arguments)
```js
function greetByName(name) {
  console.log('Hello ' + name);
}
greetByName('John');
```

### C) Default/optional parameters
```js
function welcome(name = 'Guest') {
  console.log('Welcome ' + name);
}

welcome();       // Welcome Guest
welcome('Amina'); // Welcome Amina
```

### D) Return values
```js
function add(a, b) {
  return a + b;
}
const total = add(5, 3); // 8
```

---

## 11) Function Types

### 1. Function Declaration
```js
function multiply(a, b) {
  return a * b;
}
```

### 2. Arrow Function
```js
const multiplyArrow = (a, b) => a * b;
```

### 3. Anonymous Function
Function without a name (often assigned or passed).
```js
const sayHi = function () {
  console.log('Hi');
};
```

### 4. Callback Function
Function passed into another function.
```js
function processUser(name, callback) {
  callback('Hello ' + name);
}

processUser('Mwero', function (message) {
  console.log(message);
});
```

### 5. Higher-Order Function (HOF)
A function that takes/returns another function.
```js
function applyOperation(a, b, operation) {
  return operation(a, b);
}

const result = applyOperation(10, 5, (x, y) => x - y);
console.log(result); // 5
```

### 6. IIFE (Immediately Invoked Function Expression)
An IIFE runs immediately after it is defined.
```js
(function () {
  console.log('I run immediately!');
})();
```

With parameters:
```js
((name) => {
  console.log('Hello ' + name);
})('Mwero');
```

Why use IIFE?
- Avoid polluting global scope
- Create private variables quickly
- Run setup code once

---

## 12) Common Array Methods

```js
const nums = [10, 20, 30];
```

- `push()` add at end
```js
nums.push(40); // [10,20,30,40]
```

- `pop()` remove from end
```js
const last = nums.pop(); // last=40
```

- `shift()` remove first item
```js
nums.shift();
```

- `unshift()` add at beginning
```js
nums.unshift(5);
```

- `includes()` check value exists
```js
console.log(nums.includes(20));
```

- `indexOf()` find index
```js
console.log(nums.indexOf(30));
```

- `slice(start, end)` copy part (non-mutating)
```js
const part = nums.slice(0, 2);
```

- `splice(start, deleteCount, ...items)` modify original
```js
nums.splice(1, 1, 99);
```

- `forEach()` loop
```js
nums.forEach((n) => console.log(n));
```

- `map()` transform
```js
const doubled = nums.map((n) => n * 2);
```

- `filter()` select matching
```js
const above15 = nums.filter((n) => n > 15);
```

- `find()` first matching value
```js
const firstBig = nums.find((n) => n > 15);
```

- `reduce()` combine into single value
```js
const sum = nums.reduce((acc, n) => acc + n, 0);
```

---

## 13) Common String Methods

```js
const text = '  JavaScript Basics  ';
```

- `length`
```js
console.log(text.length);
```

- `toUpperCase()` / `toLowerCase()`
```js
console.log(text.toUpperCase());
console.log(text.toLowerCase());
```

- `trim()` remove spaces at both ends
```js
console.log(text.trim());
```

- `includes()`
```js
console.log(text.includes('Script'));
```

- `startsWith()` / `endsWith()`
```js
console.log(text.trim().startsWith('Java'));
console.log(text.trim().endsWith('Basics'));
```

- `indexOf()`
```js
console.log(text.indexOf('Script'));
```

- `slice(start, end)`
```js
console.log(text.slice(2, 12));
```

- `replace()` / `replaceAll()`
```js
console.log('I like JS'.replace('JS', 'JavaScript'));
```

- `split()`
```js
const words = 'red,green,blue'.split(',');
console.log(words); // ['red','green','blue']
```

---

## 14) Suggested Teaching Order (Lesson Flow)

1. Intro + connect JS to HTML
2. Console output + alerts/prompts
3. Variables (`let` and `const` first, mention `var` pitfalls)
4. Primitive types + `typeof`
5. Operators
6. Control structures
7. Loops
8. Functions (basic → params → default params → return)
9. Function types (declaration, arrow, anonymous, callback, HOF, IIFE)
10. Arrays and objects
11. Common array and string methods
12. Mini practice tasks per topic

---

## 15) Beginner Pitfalls to Emphasize

- Prefer `===` over `==`
- Use `const` by default
- Remember array index starts at `0`
- `prompt()` always returns a string (convert when needed)
- `for...in` is for object keys; `for...of` is for iterable values
- Avoid mutating data accidentally (especially with arrays/objects)

---

## 16) Quick Practice Prompts for Learners

1. Ask user for two numbers using `prompt()`, convert them, and print sum.
2. Create array of 5 names and print each using `for...of`.
3. Build object `student` and print all keys and values.
4. Write function `isAdult(age)` that returns `true/false`.
5. Given `[1,2,3,4,5]`, create new array of even numbers with `filter()`.
6. Given `' hello js '`, return `'HELLO JS'` (use `trim` + `toUpperCase`).


