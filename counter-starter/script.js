const add = (step) => {
  let numberElement = document.getElementById("number");
  let number = numberElement.innerText;
  number = parseInt(number) + step;
  numberElement.innerText = number;
};

const minus = (step) => {
  let numberElement = document.getElementById("number");
  let number = numberElement.innerText;
  number = parseInt(number) - step;
  numberElement.innerText = number;
};

const multiply = (step) => {
  let numberElement = document.getElementById("number");
  let number = numberElement.innerText;
  number = parseInt(number) * step;
  numberElement.innerText = number;
}

const reset = (step) => {
  let numberElement = document.getElementById("number");
  let number = numberElement.innerText;
  number = parseInt(step);
  numberElement.innerText = number;
};