// ------------------ 1. Template Literals + Expressions ------------------

console.log(`5 + 7 = ${5 + 7}`);

const multiLine = `This is line 1
This is line 2
This is line 3`;
console.log(multiLine);

const firstName = "John", lastName = "Doe";
console.log(`Full Name: ${firstName} ${lastName}`);


// ------------------ 2. Arrow Functions & this ------------------

const square = (n) => n * n;
console.log(square(5));

/*
Explanation:
Arrow functions don't have their own 'this'. 
They use the surrounding lexical scope's 'this',
so inside an object they won't correctly access object values.
*/
const obj = {
  value: 50,
  test: () => console.log(this.value)
};
obj.test(); // undefined

// Corrected version using normal function
const obj2 = {
  value: 50,
  test() {
    console.log(this.value);
  }
};
obj2.test();


// ------------------ 3. Rest, Spread & Copying Objects ------------------

const product = { name: "Pen", price: 10 };
const copyProduct = { ...product };
console.log(copyProduct);

const a = { x: 1 };
const b = { y: 2 };
const mergedObj = { ...a, ...b };
console.log(mergedObj);

const maxValue = (...nums) => Math.max(...nums);
console.log(maxValue(10, 50, 30, 99));


// ------------------ 4. Destructuring & Optional Chaining ------------------

const arr = [10, 20, 30];
const [a1, b1] = arr;
console.log(a1, b1);

const laptop = { brand: "Dell", ram: "8GB" };
const { brand } = laptop;
console.log(brand);

const info = {};
console.log(info?.user?.data); // undefined safely


// ------------------ 5. Scoping (let/var/const) ------------------

for (var i = 0; i < 3; i++) {}
console.log(i); // 3 because var is function-scoped

for (let j = 0; j < 3; j++) {}
// console.log(j); // ReferenceError because let is block-scoped

// Const is used for values not meant to be reassigned, ensuring safety and clarity.


// ------------------ 6. Ternary Operator ------------------

let kmph = 70;
let speed = kmph > 60 ? "Fast" : "Normal";
console.log(speed);

let age = 17;
console.log(age >= 18 ? "Adult" : "Minor");

let num = -5;
console.log(num > 0 ? "Positive" : num === 0 ? "Zero" : "Negative");


// ------------------ 7. Spread, Rest & Arrays ------------------

const nums = [1, 2, 3];
const newNums = [...nums, 4, 5];
console.log(newNums);

const arrA = ["x", "y"];
const arrB = ["z"];
console.log([...arrA, ...arrB]);

const printNames = (...names) => names;
console.log(printNames("A", "B", "C"));


// ------------------ 8. Object Destructuring & Shorthand ------------------

const user1 = { id: 101, status: "active" };
const { id, status } = user1;
console.log(id, status);

// shorthand
const id2 = 101;
const role = "admin";
const user2 = { id2, role };
console.log(user2);

// shorthand method
const item = {
  name: "Book",
  price: 200,
  show() {
    console.log(`Item: ${this.name}`);
  }
};
item.show();


// ------------------ 9. Template Literals (More Practice) ------------------

console.log(`Today's Date: ${new Date().toDateString()}`);
console.log(`Hello John, your score is 88/100`);


// ------------------ 10. Arrow Function Shorthands ------------------

const add = (x, y) => x + y;
console.log(add(5, 10));

const isAdult = (age) => age >= 18;
console.log(isAdult(20));

const double = x => x * 2;
console.log(double(8));


// ------------------ 11. Spread Operator ------------------

const arrClone = [...nums];
console.log(arrClone);

const with100 = [100, ...nums];
console.log(with100);

const objMerge = { ...user1, status: "inactive" }; 
console.log(objMerge);


// ------------------ 12. Optional Chaining (More Practice) ------------------

const user3 = {
  name: "Alex",
  address: {
    city: "Bangalore"
  }
};

console.log(user3.address?.city);
console.log(user3.job?.title); // safe undefined

const student2 = {};
console.log(student2.profile?.details?.email); // prevents error
