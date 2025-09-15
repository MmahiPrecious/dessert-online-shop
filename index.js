{/* 
  console.log("Hello, World!");

let name = "Precious"
console.log(name);

let age = "20 years"
console.log(age);

let occupation = "Student"
console.log(occupation);

console.log(`${name} is a ${occupation} and she is ${age} old.`);
console.log(`${name} is a ${occupation} and she is ${age} old.`);

console.log(true && false);

console.log(false || false);

console.log(!true);

let grade = "A";

if (grade === "A") {
    console.log("You got an A, so here's a Chocolate for you!");
} else if (grade === "B") {
    console.log("You got a B, here's a Cookie for you!");
} else if (grade === "C") {
    console.log("You got a C, there's room for improvement and here's your Candy!");
} else {
    console.log("No reward for you");
}


for (let x = 0; x < 10; x++) {
    console.log(x);
  }

  let heads = 0;
let tails = 0;
for (x = 1; x <= 10; x++) {
  if (Math.random() < 0.5) {
    tails++;
  } else {
    heads++;
  }
}
console.log("Tossed the coin ten times");
console.log(`Number of heads: ${heads}`);
console.log(`Number of tails: ${tails}`);

console.log(Math.random());


let i = 0;

while (i < 6) {
  console.log(`The value of i = ${i}`);
  i++;
}


for (let i = 1; i <= 5; i++) {
         let stars = "";
        for (let j = 1; j <= i; j++) {
            stars += "*";
        }
        console.log(stars);
    }

function greet(name = "Ebere") {
  console.log(`Hello, ${name}!`);
  console.log("Nice weather today, right?");
}
      greet("Precious");
      greet()

function waveHello() {
  alert("Hello, World!");
}

function sayHello(name, age) {
  console.log(`${name} is ${age} years old.`);
}

const num = function() {
  return 5;
}
let result = num() * 3;
console.log(`The value of the result is ${result}`);

const multiply = (a, b) => {
  let result = a * b;
  return result;
};
console.log(multiply(5, 10));

let m = 1;
while(m <= 5 ){
  console.log(m);
  m++;
}

let sum = 0;
let n = 1;
while(n <= 100){
  sum += n;
  n++;
}
console.log(sum);

let p = 20;
while(p >= 1){
  if (p % 4 !== 0) {
    console.log(p);
  }
  p--;
}

let q = 1;
while(q <= 100){
  if (q % 7 === 0) {
    console.log(q);
  }
  q++;
}

let nums = 0;
let r = 1;
while(r <= 50){
  nums ++;
  r += 2;
}
console.log(`There are ${nums} odd numbers`);

let date = new Date();
console.log(`Today's date is ${date.toDateString()}`);

const map = new Map()
map.set("name", "Precious");
map.set("age", 20);
for (const [key, value] of map) {
    console.log(`${key}: ${value}`);
}

const wish = new Map();
wish.set("greeting", "Hello");
wish.set("name", "Precious");
console.log(wish.size);

var myStr = "Firstline\n\t\\Secondline\nThirdline"
console.log(myStr);

function testIf (val){
  if (val < 5){
    return "Tiny";
  } else if (val < 10){
    return "Medium";
  }else {
    return "Large";
  }
}
console.log(testIf(15));  
*/}

let cartQuantity = 0;

let calculation = "";



let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
}

if (!score) {
  score = {
    wins: 0,
    losses: 0,
    ties: 0
  };
}


function playGame(playerMove) {
  const computerMove = pickComputerMove();
  let result = '';

    if (playerMove === 'Scissors') {
        if (computerMove === 'Rock') {
          result = 'You lose';
      }else if (computerMove === 'Paper'){
          result = 'You win';
      } else if (computerMove === 'Scissors') {
          result = 'Tie';
      }
    } else if (playerMove === 'Paper') {
        if (computerMove === 'Rock') {
          result = 'You win';
      }else if (computerMove === 'Paper'){
          result = 'Tie';
      } else if (computerMove === 'Scissors') {
          result = 'You lose';
      }
    } else if (playerMove === 'Rock') {
        if (computerMove === 'Rock') {
          result = 'Tie';
      }else if (computerMove === 'Paper'){
          result = 'You lose';
      } else if (computerMove === 'Scissors') {
          result = 'You win';
      }
    }

    if (result === 'You win') {
      score.wins++;
    } else if (result === 'You lose') {
      score.losses++;
    } else if (result === 'Tie') {
      score.ties++;
    }

    localStorage.setItem('score', JSON.stringify(score));

    alert(`You picked ${playerMove}. Computer chose ${computerMove}. ${result}
Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`);  
}
function pickComputerMove() {
  const randomNum = Math.random();
  let computerMove = '';

    if (randomNum >= 0 && randomNum < 1/3) {
       computerMove = ('Rock'); 
    } else if (randomNum >= 1/3 && randomNum < 2/3) {
        computerMove = ('Paper');
    } else if (randomNum >= 2/3 && randomNum < 1) {
        computerMove = ('Scissors');
    }
    return computerMove;
}

function greet (name) {
  
  if (!name) {
    console.log("Hi there!");
  } else {
    console.log(`Hi ${name}!`);
  }
}
  greet('Precious');


function convertToFahrenheit(celsius) {
  let fahrenheit = (celsius * 9/5) + 32;
    return fahrenheit;
}
  console.log(convertToFahrenheit(45));

function convertToCelsius(fahrenheit) {
  let celsius = (fahrenheit - 32) * 5/9;
    return celsius;
}
  console.log(convertToFahrenheit(15));

function convertTemperature(degrees, unit) {
  if (unit === 'C') {
    return convertToFahrenheit(degrees);
  } else if (unit === 'F') {
    return convertToCelsius(degrees);
  } else {
    return 'Invalid unit';
  }
}
console.log(convertTemperature(100, 'C'));




function subscribe() {
  const buttonElement = document.querySelector('.js-subscribe-btn');

   if (buttonElement.innerText === 'Subscribe') {
         buttonElement.innerHTML = 'Subscribed';
         buttonElement.classList.add('is-subscribed');

   } else {
         buttonElement.innerHTML = 'Subscribe';
         buttonElement.classList.remove('is-subscribed');
   }
}


function handleCostKeyDown(event) {
  if (event.key === 'Enter') {
    calculateTotal();
  }
}
function calculateTotal() {
  const inputElement = document.querySelector('.js-cost-input');
  let cost = Number(inputElement.value);

  if (cost < 40) {
    cost += 10;
  }
  document.querySelector('.js-total-cost')
  .innerHTML = `$${cost}`
}


function playGame1(playerMove1) {
  let wins = '';
  if (playerMove1 ==='heads') {
    wins = 'You chose heads!';
  }else if (playerMove1 === 'tails') {
    wins = 'You chose tails!';
  } else {
    wins = 'Invalid move!';
  }
  document.querySelector('.js-wins').innerHTML = wins;
}


function handleNameKeyDown(event) {
  if (event.key === 'Enter') {
    inputName();
  }
}

function inputName() {
  const nameInput = document.querySelector('.js-name-input');
  let nameDisplay = document.querySelector('.js-name-display');

  if (nameInput.value) {
    nameDisplay.innerHTML = `Hello, ${nameInput.value}!`;
  } else {
    nameDisplay.innerHTML = 'Please enter your name.';
  }
}

const todoList = [{
  name: 'make dinner',
  dueDate: '2023-04-04'
}, {
  name: 'wash dishes',
  dueDate: '2023-04-05'
}]

renderTodoList();
function renderTodoList() {
  let todoListHTML = '';

  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    const {name, dueDate }= todoObject;
   
    const html = `<div>${name}</div>
     <div>${dueDate}</div>
    <button class ="delete-btn" onclick = " 
      todoList.splice(${i}, 1);
      renderTodoList();
    ">Delete</button>`;
    todoListHTML += html;
  }
  document.querySelector('.js-todo-list').innerHTML = todoListHTML;
}
function addToDo() {
  const todoInput = document.querySelector('.js-todo-input');
  let name = todoInput.value;
  const todoDateInput = document.querySelector('.js-todo-date-input');
  let dueDate = todoDateInput.value;
  
  todoList.push({
    name,
    dueDate});

  todoInput.value = '';
  renderTodoList();
}

