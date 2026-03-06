const nums = [2, 30, 40, 10];

console.log("length:", nums.length);
console.log("first value:", nums[0]);
console.log("last value:", nums[nums.length - 1]);

for (let index = 0; index < nums.length; index++) {
  console.log("value", nums[index], "index", index);
}

nums[4] = 100;
nums[1] = 200;
console.log("updated nums:", nums);

const lastValue = nums.pop();
console.log("removed with pop:", lastValue);

nums.push(300, 500);
console.log("after push:", nums);

const firstValue = nums.shift();
console.log("removed with shift:", firstValue);

nums.unshift(5);
console.log("after unshift:", nums);

const colors = [];
colors[0] = "Red";
colors[1] = "Blue";
console.log("assigned colors:", colors);

colors[1] = "Green";
console.log("updated colors:", colors);

const deletedBySplice = colors.splice(0, 1);
console.log("deleted by splice:", deletedBySplice, "remaining:", colors);

const studentData = [605, "Mwero", "Abdalla", 57, "M", true];
console.log("studentData:", studentData);

const student = {
  admNo: 605,
  name: { first: "Mwero", last: "Abdalla" },
  age: 57,
  gender: "M",
  isKenyan: true,
  scores: [70, 66, 57],
};

console.log("student:", student);
console.log("first name:", student.name.first);
console.log("last name:", student["name"]["last"]);

student.title = "Senior Dev";
student.skills = ["JS", "TS"];
student.name.first = "Ali";

student.country = "Kenya";
student["school"] = "GoMyCode";
student["age"] = 58;
delete student.isKenyan;

console.log("updated student:", student);

console.log("Object.keys:", Object.keys(student));
console.log("Object.values:", Object.values(student));
console.log("Object.entries:", Object.entries(student));

const extraInfo = { cohort: "new-cohort" };
const mergedStudent = Object.assign({}, student, extraInfo);
console.log("mergedStudent:", mergedStudent);

const objectLiteral = { topic: "Object literal" };
const builtInDate = new Date();

class Learner {
  constructor(name) {
    this.name = name;
  }
}

const customObject = new Learner("Amina");

console.log("object literal type:", typeof objectLiteral);
console.log("built-in object example:", builtInDate.toDateString());
console.log("custom/class object:", customObject);
