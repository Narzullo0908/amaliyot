let icon = document.querySelector(".menuicon");
let close = document.querySelector(".close");
let menu = document.querySelector(".menu");
let p = document.querySelectorAll(".plus");
let m = document.querySelectorAll(".minus");
let counter = document.querySelectorAll(".counter");

icon.addEventListener("click", () => {
  menu.classList.add("menuactive");
});

close.addEventListener("click", () => {
  menu.classList.remove("menuactive");
});

p.forEach((item1, i) => {
  item1.addEventListener("click", () => {
    counter[i].textContent = +counter[i].textContent + 1;
  });
});

m.forEach((item1, i) => {
  item1.addEventListener("click", () => {
    let currentVal = +counter[i].textContent;

    if (currentVal > 0) {
      counter[i].textContent = currentVal - 1;
    }
  });
});
