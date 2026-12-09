const product = {
  name: "PS5",
  price: 56000,
  storage: "1tb",
};

let pTag = document.getElementById("demo");

for (const key in product) {
  let element = product[key];

  let span = document.createElement("span");

  span.textContent = `${key} : ${element}`;
  span.style.display = "block";

  pTag.prepend(span);
}

const profile = {
  username: "Deep",
  follower: 500,
  following: 400,
  bio: "Cake murder 21",
  posts: 12,
};

for (const element in profile) {
  console.log(` ${element}  : ${profile[element]}`);
}

const btn = document.getElementById("btn").addEventListener("click", toggle);

let isDark = false;

function toggle() {
  isDark = !isDark;
  document.body.style.backgroundColor = `${isDark ? "black" : "white"}`;
  document.body.style.color = `${!isDark ? "black" : "white"}`;
}

// 3 div tags

const box = document.querySelectorAll(".box");

for (let i = 0; i < 3; i++) {
  let pTag = document.createElement("p");

  pTag.textContent = `box ${i}`;
  pTag.style.display = "block";

  box[i].append(pTag);
}

const details = {
  name: "deep",
  age: 21,
  empId: 456,
};

for (let element in details) {
  console.log("--------------------------------------------------------");
  console.log(` ${element} : ${details[element]} `);
}

console.log("-------------------------------------------------------------");

// let a = prompt("Enter the number");

// if (a % 3 === 0) {
//   console.log(a + " is divisible by 3");
// } else {
//   console.log(a + " is not divisible by 3");
// }

// make a arrow function for the multiplication
// print the multiplication of the table

// create a function using the keyword function that takes string as the argument and return the number of vowels inculded in that string

// function is associated with some operation on the string and the array is know as the method

//callback - it is a a fucntion passed as the argument for the fuction

// high order funtions - a fucntion which either takes other function as parameter or return any other funcituon as value e.g foreach

//print the squeare or cube of  each value using the foreach loop

// similar to foreach map is to perforn some operation on the each of the elements in the array
// the difference is that it will return the new array while the the foreach does not return the array

// filter - it creates a new array of the element that give true for the given condtion

// reduce - it perfoms some operation and reduces the array to a asingle value that return a single value

//we have given the array of marks of stundent filter out the marks of student who scored 90+

// take an number input from the end user and create an array of a number from the 1 to N, and use reduce to reduce the array to the calculate the sum and the product of the array.

// String : sqequence of charachter used to represent text
// all strings have inbuilt functions and properties, tehy are called Methods
// string interpolation - to create a string by doing subsituition of placeholder e.g  ` cost of the pen is ${price} `

let arr = [21, 45, 748, 45, 78];
console.log(arr);

arr.unshift(99);

console.log(arr);

arr.shift();
console.log(arr);

arr.splice();

//create an array to store the compaines { list of companies }
// a) remove first companies from the array
// b) remove uber and add ola in it
// c) add amazon at end

const takeString = (name) => {
  console.log(name);
  name.toLowerCase();
  let count = 0;
  for (let i = 0; i < name.length; i++) {
    if (
      name[i] == "a" ||
      name[i] == "e" ||
      name[i] == "i" ||
      name[i] == "o" ||
      name[i] == "u"
    )
      count++;
  }
  return count;
};

const res = takeString("hello");

console.log(res);

let sqArr = [2, 4, 5, 7, 8, 9];

console.log("Squares");
sqArr.forEach((element) => {
  console.log(element ** 2);
});
console.log("Cubes");
sqArr.forEach((element) => {
  console.log(element ** 3);
});

let marksArrr = [84, 95, 85, 94, 92, 90, 84, 99];

const filteredMarks = marksArrr.filter((element) => {
  return element > 90;
});

console.log(filteredMarks);

// let inputArr = [];
// const N = Number(prompt());

// for (let i = 1; i <= N; i++) {
//   inputArr.push(i);
// }

// console.log(
//   inputArr.reduce((prev, curr) => {
//     return prev + curr;
//   }),
// );
// console.log(
//   inputArr.reduce((prev, curr) => {
//     return prev * curr;
//   }),
// );

// promt the user to enter thier full name, genrate a username for them based on the input {start username with @ followed by thier full name and ending with the full name length}.

// let fullName = prompt();

// let trimedName = fullName.replaceAll(" ", "");

// let userName = "@" + trimedName + trimedName.length;

// console.log(userName);

//create an array to store the compaines { list of companies }
// a) remove first companies from the array
// b) remove uber and add ola in it
// c) add amazon at end

const companiesArr = ["google", "oracle", "ibm", "uber", "amd"];

console.log(companiesArr.slice(1));

companiesArr.forEach((element, i) => {
  if (element == "uber") companiesArr[i] = "ola";
});

console.log(companiesArr);
companiesArr.push("Amazon");
console.log(companiesArr);
