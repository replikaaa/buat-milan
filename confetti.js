const audio = document.getElementById("fireSound");
const text = document.querySelector(".love-text");

/* 🎵 AUDIO FADE IN */
function playAudio() {
  audio.volume = 0;
  audio.play();

  let v = 0;
  const fade = setInterval(() => {
    v += 0.05;
    audio.volume = Math.min(v, 0.7);
    if (v >= 0.7) clearInterval(fade);
  }, 120);
}

/* ❤️ TEXT MUNCUL */
setTimeout(() => {
  text.classList.add("show");
}, 500);

/* 🎊 CONFETTI BERTAHAP */
setTimeout(() => {
  setInterval(() => {
    for (let i = 0; i < 6; i++) {
      const c = document.createElement("div");
      c.className = "confetti";
      c.style.left = Math.random() * innerWidth + "px";
      c.style.background = `hsl(${Math.random()*360},100%,60%)`;
      c.style.animationDuration = 3 + Math.random()*2 + "s";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 5000);
    }
  }, 500);
}, 1500);

/* 🎆 FIREWORK NAIK → MELEDAK */
setTimeout(() => {
  setInterval(() => {
    const x = Math.random() * innerWidth;
    const y = Math.random() * innerHeight * 0.4;

    for (let i = 0; i < 28; i++) {
      const p = document.createElement("div");
      p.className = "firework";

      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 120;

      p.style.left = x + "px";
      p.style.top = y + "px";
      p.style.background = `hsl(${Math.random()*360},100%,60%)`;
      p.style.setProperty("--move",
        `translate(${Math.cos(angle)*distance}px,${Math.sin(angle)*distance}px)`
      );

      document.body.appendChild(p);
      setTimeout(() => p.remove(), 1300);
    }
  }, 1000);
}, 1800);

/* 🔊 AUTOPLAY FIX */
window.addEventListener("click", playAudio, { once: true });
