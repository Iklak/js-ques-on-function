// printing my name

function printMyName() {
  console.log("my name is iklakh hussain");
}
printMyName();

// function to add two numbers
function addTwoNumber(num1, num2) {
  return num1 + num2;
}
console.log(addTwoNumber(10, 20));

// function subtract two numbers

function subtractTwoNumber(num1, num2) {
  return num1 - num2;
}
console.log(subtractTwoNumber(20, 10));

// function multiply two numbers

function multiplyTwoNumber(num1, num2) {
  return num1 * num2;
}
console.log(multiplyTwoNumber(10, 20));

// function divide two numbers

function divideTwoNumber(num1, num2) {
  return num1 / num2;
}
console.log(divideTwoNumber(20, 10));
// function to find the square of a number
function findSquare(num) {
  return num * num;
}
console.log(findSquare(5));

// function to find the cube of a number
function findCube(num) {
  return num * num * num;
}
console.log(findCube(5));

// function to find even or odd

function isEven(num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log(isEven(10)); // true
console.log(isEven(11)); // false

// funsction to find the largest of two numbers
function findLargest(num1, num2) {
  if (num1 > num2) {
    return num1;
  } else {
    return num2;
  }
}
console.log(findLargest(10, 20)); // 20
console.log(findLargest(20, 10)); // 20

// reverse a string without using built-in function
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
console.log(reverseString("hello")); // "olleh"
