
let canvas;
let ctx;
let width = 600;
let height = 400;
let windowSizeX = 5;
let windowSizeY = 10;

function House(x, y, floors, windows, color) {
  this.x = x;
  this.y = y;
  this.floors = floors;
  this.windows = windows;
  this.color = color;
}

function greyHouseColor() {
  return "#708090";
}

function tealHouseColor() {
  return "#0EA7A5";
}

House.prototype.draw = function() {
  let blockSizeX = 3 * windowSizeX;
  let blockSizeY = 2 * windowSizeY;
  let sizeY = this.floors * blockSizeY;
  let sizeX = this.windows * blockSizeX;
  ctx.fillStyle = this.color;
  ctx.fillRect(this.x, height - this.y - sizeY, sizeX, sizeY);
  ctx.lineWidth = 2;
  ctx.fillStyle = "#000000";
  ctx.strokeRect(this.x, height - this.y - sizeY, sizeX, sizeY);
  for (let floor = 0; floor < this.floors; floor++) {
    for (let w = 0; w < this.windows; w++) {
      ctx.fillStyle = Math.random() > 0.5
          ? "#E0D268"
          : "#000000";
      let x = this.x + windowSizeX + w * blockSizeX;
      let y = (height - this.y - blockSizeY + 0.5*windowSizeY) -
            (floor * blockSizeY);
      ctx.fillRect(x, y,  windowSizeX, windowSizeY);
    }
  }
}

let houses = [];

function draw() {
  // Draw background.
  ctx.fillStyle = "#222222";
  ctx.fillRect(0, 0, width, height);
  // Draw ground.
  ctx.fillStyle = "#004400";
  ctx.fillRect(0, height - 20, width, height);
  // Draw houses.
  houses.forEach(i => { i.draw() });
}

function randInt(start, end) {
  return Math.floor(Math.random() * (end - start)) + start;
}

function buildHouses() {
  let numberOfHouses = randInt(1, 15);
  let backRowCount = numberOfHouses / 2;
  for (let i = 0; i < numberOfHouses; i++) {
    let floors = randInt(1, 8);
    let windows = randInt(1, 6);
    let x = randInt(0, width);
    let y = 10;
    if (i < backRowCount) {
      y += 5;
    }
    let color = Math.random() > 0.5
        ? greyHouseColor()
        : tealHouseColor();
    let h = new House(x, y, floors, windows, color);
    houses.push(h);
  }
}

function onClick() {
  // Make new houses and redraw.
  houses = [];
  buildHouses();
  draw();
}

function begin() {
  canvas = document.getElementById("the_canvas");
  ctx = canvas.getContext("2d");
  canvas.addEventListener('click', onClick, false);
  buildHouses();
  draw();
}

window.addEventListener("load", begin);