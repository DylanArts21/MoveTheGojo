const myBox = document.getElementById("myBox");
const area = document.querySelector(".area");
const indicator = document.getElementById("indicator");
const log = document.getElementById("log");
const finish = document.getElementById("finish");
const result = document.getElementById("result");
const arahBawah = document.getElementById("arahBawah");
const arahKanan = document.getElementById("arahKanan");
const buttonDown = document.getElementById("buttonDown");
const buttonRight = document.getElementById("buttonRight");
const buttonUp = document.getElementById("buttonUp");
const buttonLeft = document.getElementById("buttonLeft");
const controls = document.getElementById("controls");

const moveAmount = 10;

let moveInterval = null;
const moveSpeed = 150; // ms (semakin kecil = semakin cepat)

let x = 0;
let y = 0;

window.innerWidth < 600
  ? (controls.style.display = "flex")
  : (controls.style.display = "none");

document.addEventListener("keydown", (event) => {
  if (!event.key.startsWith("Arrow")) return;
  myBox.style.backgroundColor = "green";
  myBox.style.transition = "background-color 0.2s, border-radius 0.2s";
  myBox.style.borderRadius = "50%";
});
document.addEventListener("keyup", (event) => {
  indicator.textContent = "";
  myBox.style.backgroundColor = "red";
  myBox.style.borderRadius = "0%";
  myBox.style.transition = "background-color 0.2s, border-radius 0.2s";
});

document.addEventListener("keydown", (event) => {
  if (event.key.startsWith("Arrow")) {
    event.preventDefault();

    const maxX = area.clientWidth - myBox.offsetWidth;
    const maxY = area.clientHeight - myBox.offsetHeight;

    switch (event.key) {
      case "ArrowUp":
        y -= moveAmount;
        indicator.textContent = "⬆";
        log.textContent = "atas";
        break;
      case "ArrowDown":
        y += moveAmount;
        indicator.textContent = "⬇";
        log.textContent = "bawah";
        break;
      case "ArrowLeft":
        x -= moveAmount;
        indicator.textContent = "⬅";
        log.textContent = "kiri";
        break;
      case "ArrowRight":
        x += moveAmount;
        indicator.textContent = "➡";
        log.textContent = "kanan";
        break;
    }
    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(0, Math.min(y, maxY));

    myBox.style.left = `${x}px`;
    myBox.style.top = `${y}px`;

    const boxRectNow = myBox.getBoundingClientRect();
    const finishRect = finish.getBoundingClientRect();

    const tolerance = 5;

    const isFinish =
      boxRectNow.left >= finishRect.left - tolerance &&
      boxRectNow.right <= finishRect.right + tolerance &&
      boxRectNow.top >= finishRect.top - tolerance &&
      boxRectNow.bottom <= finishRect.bottom + tolerance;

    if (isFinish) {
      result.style.color = "lightgreen";
      window.innerWidth < 600
        ? (result.style.fontSize = "2rem")
        : (result.style.fontSize = "3rem");
      result.textContent = "FINISH!";

      arahBawah.style.display = "none";
      arahKanan.style.display = "none";
    } else {
      result.style.color = "white";

      //   if (window.innerWidth < 600) {
      //     result.style.fontSize = "1rem";
      //   } else {
      //     result.style.fontSize = "1.5rem";
      //   }
      // Refactored using ternary operator
      window.innerWidth < 600
        ? (result.style.fontSize = "1rem") &&
          (arahBawah.style.right = "30%") &&
          (arahKanan.style.top = "0px")
        : (result.style.fontSize = "1.5rem");
      result.textContent = "Arahkan Gojo ke kotak FINISH";

      arahBawah.style.display = "block";
      arahKanan.style.display = "block";
    }
  }
});

function move(direction) {
  const maxX = area.clientWidth - myBox.offsetWidth;
  const maxY = area.clientHeight - myBox.offsetHeight;

  myBox.style.backgroundColor = "green";
  myBox.style.borderRadius = "50%";

  switch (direction) {
    case "up":
      y -= moveAmount;
      indicator.textContent = "⬆";
      log.textContent = "atas";
      break;
    case "down":
      y += moveAmount;
      indicator.textContent = "⬇";
      log.textContent = "bawah";
      break;
    case "left":
      x -= moveAmount;
      indicator.textContent = "⬅";
      log.textContent = "kiri";
      break;
    case "right":
      x += moveAmount;
      indicator.textContent = "➡";
      log.textContent = "kanan";
      break;
  }

  x = Math.max(0, Math.min(x, maxX));
  y = Math.max(0, Math.min(y, maxY));

  myBox.style.left = `${x}px`;
  myBox.style.top = `${y}px`;

  checkFinish();
}

//? Fungsi untuk memulai pergerakan berulang

function startMove(direction) {
  if (moveInterval) return; // cegah dobel interval

  move(direction); // gerak sekali saat awal ditekan
  moveInterval = setInterval(() => {
    move(direction);
  }, moveSpeed);
}

function stopMove() {
  clearInterval(moveInterval);
  moveInterval = null;

  indicator.textContent = "";
  myBox.style.backgroundColor = "red";
  myBox.style.borderRadius = "0%";
}

//===========================================================

function checkFinish() {
  const boxRectNow = myBox.getBoundingClientRect();
  const finishRect = finish.getBoundingClientRect();
  const tolerance = 5;

  const isFinish =
    boxRectNow.left >= finishRect.left - tolerance &&
    boxRectNow.right <= finishRect.right + tolerance &&
    boxRectNow.top >= finishRect.top - tolerance &&
    boxRectNow.bottom <= finishRect.bottom + tolerance;

  if (isFinish) {
    result.style.color = "lightgreen";
    result.style.fontSize = window.innerWidth < 600 ? "2rem" : "3rem";
    result.textContent = "FINISH!";

    arahBawah.style.display = "none";
    arahKanan.style.display = "none";
  } else {
    result.style.color = "white";
    result.style.fontSize = window.innerWidth < 600 ? "1rem" : "1.5rem";
    result.textContent = "Arahkan Gojo ke kotak FINISH";

    arahBawah.style.right = "30%";
    arahKanan.style.top = "0px";

    arahBawah.style.display = "block";
    arahKanan.style.display = "block";
  }
}

buttonDown.addEventListener("touchstart", (e) => {
  e.preventDefault(); // cegah scroll
  startMove("down");
});
buttonDown.addEventListener("touchend", stopMove);

buttonRight.addEventListener("touchstart", (e) => {
  e.preventDefault(); // cegah scroll
  startMove("right");
});
buttonRight.addEventListener("touchend", stopMove);

buttonLeft.addEventListener("touchstart", (e) => {
  e.preventDefault(); // cegah scroll
  startMove("left");
});
buttonLeft.addEventListener("touchend", stopMove);

buttonUp.addEventListener("touchstart", (e) => {
  e.preventDefault(); // cegah scroll
  startMove("up");
});
buttonUp.addEventListener("touchend", stopMove);

// buttonDown.addEventListener("click", () => {
//   move("down");
// });

// buttonRight.addEventListener("click", () => {
//   move("right");
// });
// buttonUp.addEventListener("click", () => {
//   move("up");
// });

// buttonLeft.addEventListener("click", () => {
//   move("left");
// });
