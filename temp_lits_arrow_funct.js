// TODO: Create a multiline string using template literals
const username = "Nicholas"
const surname = "Wolfaardt"
const varsity = "Varsity College"
const work = "Life Choices"
const multiline = `Hi! My name is ${username} ${surname}. I first learned coding and programming over ${varsity} and then I started learning thru ${work} and I like the languages I am learning now.`
console.log(multiline);

// TODO: Create a function that uses template literals for HTML generation
const isActive = true
const cardHTML = `
<div class="card ${isActive ? 'active' : 'inactive'}">
  <h2>${username} ${surname}</h2>
  <p>Education: ${varsity}</p>
  <p>Work: ${work}</p>
</div> `;

// TODO: Convert regular functions to arrow functions

//Used AI to generate functions that I will turn into arrow functions

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function toTitleCase(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function reverseString(str) {
  return str.split("").reverse().join("");
}

const arrowCapitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
console.log(arrowCapitalize("Overview"))

const arrowToTitleCase = (str) => str.toLowerCase().split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
console.log(arrowToTitleCase("Overview"))

const arrowReverseString = (str) => str.split("").reverse().join("")
console.log(arrowReverseString("Overview"))

// TODO: Use arrow functions with array methods
let arr = [1,1,2,2,3,3,4,4,5]
function last(arr) {
  return arr[arr.length - 1];
}

function sum(arr) {
  return arr.reduce((total, n) => total + n, 0);
}

function unique(arr) {
  return [...new Set(arr)];
}

const arrowLast = (arr) => arr[arr.length - 1];
console.log(arrowLast(arr))

const arrowSum = (arr) => arr.reduce((total, n) => total + n, 0);
console.log(arrowSum(arr))

const arrowUnique = (arr) => [...new Set(arr)]
console.log(arrowUnique(arr))


