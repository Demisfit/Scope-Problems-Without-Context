/***********************************************************************
Write a function reverseStr(str) that accepts a string and returns that string
reversed.

Write this function using a fat arrow function!

Examples:
let result1 = reverseStr("hello"); // returns "olleh"
let result2 = reverseStr("garden"); // returns "nedrag"
let result3 = reverseStr("potato"); // returns "otatop"


***********************************************************************/
reverseStr = (str) => {
  let words = str.split("");
  let reversed = []

  for (let i = words.length -1; i >= 0; i--) {
    let char = words[i];
    reversed.push(char);
  }

  return reversed.join("");
};
// Your code here

/**************DO NOT MODIFY ANYTHING UNDER THIS LINE*****************/
try {
    module.exports = reverseStr;
  } catch (e) {
    return null;
  }
