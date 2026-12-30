const stage = document.getElementById("stage");
const nameWrap = document.getElementById("nameWrap");
const glow = document.getElementById("cursorGlow");
let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
function setPointer(clientX, clientY) {
  const r = stage.getBoundingClientRect();
  const x = (clientX - r.left) / r.width - .5;
  const y = (clientY - r.top) / r.height - .5;
  targetY = x * 24;
  targetX = -y * 16;
  glow.style.left = `${clientX - stage.getBoundingClientRect().left}px`;
  glow.style.top = `${clientY - stage.getBoundingClientRect().top}px`;
}
stage.addEventListener("pointermove", e => {
  if (e.pointerType === "mouse" || e.pointerType === "pen") setPointer(e.clientX, e.clientY);
});
stage.addEventListener("pointerleave", () => { targetX = 0; targetY = 0; });
function animate() {
  currentX += (targetX - currentX) * .09;
  currentY += (targetY - currentY) * .09;
  nameWrap.style.transform = `rotateX(${currentX}deg) rotateY(${currentY}deg) translateZ(18px)`;
  requestAnimationFrame(animate);
}
animate();
const menu = document.getElementById("menu");
const nav = document.querySelector("#nav");
menu.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
