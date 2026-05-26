let screen = document.getElementById("screen");

function appendValue(value) {

  if (screen.value === "0") {
    screen.value = value;
  } else {
    screen.value += value;
  }
}

function clearScreen() {
  screen.value = "0";
}

function clearEntry() {
  screen.value = "0";
}

function deleteLast() {

  screen.value = screen.value.slice(0, -1);

  if (screen.value === "") {
    screen.value = "0";
  }
}

function calculate() {

  try {

    screen.value = eval(screen.value);

  } catch {

    screen.value = "Error";
  }
}

function plusMinus() {

  screen.value = parseFloat(screen.value) * -1;
}

/* Keyboard Support */

document.addEventListener("keydown", function(e) {

  let key = e.key;

  // Numbers
  if (!isNaN(key)) {
    appendValue(key);
  }

  // Operators
  else if (key === "+" || key === "-" || key === "*" || key === "/" || key === "." || key === "%") {
    appendValue(key);
  }

  // Enter
  else if (key === "Enter") {
    calculate();
  }

  // Backspace
  else if (key === "Backspace") {
    deleteLast();
  }

  // Escape
  else if (key === "Escape") {
    clearScreen();
  }
});