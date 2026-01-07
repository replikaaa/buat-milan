let opened = false;

function openLetter() {
  if (opened) return;
  opened = true;

  // 🔊 PLAY AUDIO
  const sound = document.getElementById("openSound");
  sound.currentTime = 0;
  sound.volume = 0;
sound.play();

let v = 0;
const fade = setInterval(() => {
  v += 0.05;
  sound.volume = Math.min(v, 0.7);
  if (v >= 0.7) clearInterval(fade);
}, 100);


  // buka amplop
  document.querySelector(".envelope").classList.add("open");

  // tampilkan surat
  document.getElementById("letter").classList.add("show");

  // 🦋 spawn butterflies
  for (let i = 0; i < 12; i++) {
    setTimeout(createButterfly, i * 200);
  }

  // tampilkan button
  setTimeout(() => {
    document.getElementById("nextBtn").classList.add("show");
  }, 900);
}

function createButterfly() {
  const b = document.createElement("div");
  b.className = "butterfly";

  b.innerHTML = `
  <svg viewBox="0 0 64 64">
    <path class="left-wing"
      d="M32 32 C10 5, 0 25, 20 40 C25 45, 30 38, 32 32"
      fill="url(#gradL)" />
    <path class="right-wing"
      d="M32 32 C54 5, 64 25, 44 40 C39 45, 34 38, 32 32"
      fill="url(#gradR)" />
    <rect x="30" y="28" width="4" height="18" rx="2" fill="#333"/>
    <defs>
      <linearGradient id="gradL" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ff8fab"/>
        <stop offset="100%" stop-color="#ff4d6d"/>
      </linearGradient>
      <linearGradient id="gradR" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ff8fab"/>
        <stop offset="100%" stop-color="#ff4d6d"/>
      </linearGradient>
    </defs>
  </svg>
  `;

  b.style.left = Math.random() * window.innerWidth + "px";
  b.style.bottom = "-60px";

  const duration = 4 + Math.random() * 3;
  b.style.animationDuration = duration + "s";

  document.body.appendChild(b);
  setTimeout(() => b.remove(), duration * 1000);
}


function goNext() {
  document.getElementById("openSound").pause();
  window.location.href = "confetti.html";
}

document.getElementById("nextBtn").addEventListener("click", goNext);
