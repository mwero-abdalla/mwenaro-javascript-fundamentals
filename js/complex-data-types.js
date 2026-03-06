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

console.log("updated student:", student);
