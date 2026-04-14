const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Responsive canvas
function resizeCanvas() {
  canvas.width = window.innerWidth - 20;
  canvas.height = window.innerHeight * 0.6;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let painting = false;
let color = "#000000";
let brushSize = 5;

// 🖱️ MOUSE EVENTS
canvas.addEventListener("mousedown", () => painting = true);

canvas.addEventListener("mouseup", () => {
  painting = false;
  ctx.beginPath();
});

canvas.addEventListener("mousemove", draw);

// 📱 TOUCH EVENTS
canvas.addEventListener("touchstart", () => painting = true);

canvas.addEventListener("touchend", () => {
  painting = false;
  ctx.beginPath();
});

canvas.addEventListener("touchmove", (e) => {
  e.preventDefault(); // stop scrolling

  const rect = canvas.getBoundingClientRect();
  const touch = e.touches[0];

  draw({
    offsetX: touch.clientX - rect.left,
    offsetY: touch.clientY - rect.top
  });
});

// ✏️ DRAW FUNCTION
function draw(e) {
  if (!painting) return;

  ctx.lineWidth = brushSize;
  ctx.lineCap = "round";
  ctx.strokeStyle = color;

  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
}

// 🎨 COLOR PICKER
document.getElementById("colorPicker").addEventListener("input", (e) => {
  color = e.target.value;
});

// 📏 BRUSH SIZE
document.getElementById("brushSize").addEventListener("input", (e) => {
  brushSize = e.target.value;
});

// 🧽 ERASER
document.getElementById("eraserBtn").addEventListener("click", () => {
  color = "#ffffff";
});

// 🗑️ CLEAR
document.getElementById("clearBtn").addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});