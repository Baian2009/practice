let neme = document.querySelector(".neme");
let resultSum = document.querySelector(".sum");

neme.textContent = "Hello World!";

let numbers = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let sum = 0;

for(let i = 0; i < numbers.length; i++) {
    sum += numbers [i];
}
resultSum.textContent = `результат: $(sum)`;