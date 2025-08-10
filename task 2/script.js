const display = document.getElementById("display");

function appendValue(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

document.addEventListener("keydown", function (e) {
  const key = e.key;
  if (!"0123456789+-*/().%".includes(key) && key !== "Backspace" && key !== "Enter") return;

  if (key === "Enter") calculate();
  else if (key === "Backspace") deleteLast();
  else appendValue(key);
});