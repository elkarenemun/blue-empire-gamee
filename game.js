
document.addEventListener("keydown", function(e) {
  if (e.key === "ArrowRight") {
    x = Math.min(c.width - 48, x + 15);
  }
  if (e.key === "ArrowLeft") {
    x = Math.max(0, x - 15);
  }
  if (e.key === "ArrowUp") {
    y = Math.max(0, y - 15);
  }
  if (e.key === "ArrowDown") {
    y = Math.min(c.height - 27, y + 15);
  }
});

document.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    mission();
  }
});
