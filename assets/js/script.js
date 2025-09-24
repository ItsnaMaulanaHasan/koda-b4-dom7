const btnStore = document.getElementById("stored");
const glass1 = document.querySelector(".glass1");
const glass2 = document.querySelector(".glass2");
const glass3 = document.querySelector(".glass3");

const storeGlass = (glass1, glass2) => {
  const color1 = window.getComputedStyle(glass1).backgroundColor;
  const color2 = window.getComputedStyle(glass2).backgroundColor;
  glass1.style.backgroundColor = color2;
  glass2.style.backgroundColor = color1;
};

let count = 1;

btnStore.addEventListener("click", (e) => {
  if (count === 1) {
    storeGlass(glass1, glass3);
    count++;
  } else if (count === 2) {
    storeGlass(glass2, glass1);
    count++;
  } else if (count === 3) {
    storeGlass(glass3, glass2);
    count = 1;
  }
});
