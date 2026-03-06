const age = 18;

if (age >= 18) {
  console.log("Adult");
}

if (age >= 20) {
  console.log("Age is 20 or above");
} else {
  console.log("Age is below 20");
}

if (age > 20) {
  console.log("Age is above 20");
} else if (age < 20) {
  console.log("Age is below 20");
} else {
  console.log("Age is exactly 20");
}

const guess = 3;

switch (guess) {
  case 1:
    console.log("Too low");
    break;
  case 2:
    console.log("Low");
    break;
  case 3:
    console.log("Correct");
    break;
  case 4:
    console.log("High");
    break;
  case 5:
    console.log("Too high");
    break;
  default:
    console.log("Invalid choice, pick 1-5");
}

let counter = 1;
while (counter <= 5) {
  console.log(counter);
  counter += 1;
}

let value = 10;
do {
  console.log(value);
  value += 1;
} while (value < 10);

for (let i = 5; i > 0; i--) {
  console.log(i);
}

const names = ["Alex", "Mary", "Sufina", "Gitonga"];
for (let index = 0; index < names.length; index++) {
  console.log(names[index]);
}

for (const name of names) {
  console.log(name);
}

const displayName = "Mwero";
for (const char of displayName) {
  console.log(char);
}

const student = {
  admNo: 605,
  age: 57,
  gender: "M",
  isKenyan: true,
};

for (const key in student) {
  console.log(key + " is " + student[key]);
}