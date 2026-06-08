const wrapperElem = document.querySelector(".wrapper");
const rangeInputValue = document.querySelector(".range-input");

function setBrightness(event) {
  const inputValue = event.target.value * 0.01;
  wrapperElem.style.filter = `brightness(${inputValue})`;
  console.log(inputValue);
}

rangeInputValue.addEventListener("change", setBrightness);
