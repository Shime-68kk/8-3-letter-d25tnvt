const bgContainer = document.querySelector(".floating-hearts");
const revealLines = document.querySelectorAll(".reveal-line");
const closeBtn = document.querySelector(".close-btn");
const letter = document.querySelector(".letter");

const musicToggle = document.getElementById("musicToggle");
const bgMusic = document.getElementById("bgMusic");

/* Âm lượng mặc định vừa phải */
bgMusic.volume = 0.45;

let isMusicPlaying = false;

/* Tim nền */
function createBackgroundHeart() {
  const heart = document.createElement("span");
  heart.className = "bg-heart";
  heart.textContent = Math.random() > 0.45 ? "❤" : "💗";

  const size = 12 + Math.random() * 18;
  const left = Math.random() * 100;
  const duration = 6 + Math.random() * 4;
  const driftX = -45 + Math.random() * 90;
  const rotate = -25 + Math.random() * 50;
  const opacity = 0.2 + Math.random() * 0.2;

  heart.style.left = `${left}vw`;
  heart.style.fontSize = `${size}px`;
  heart.style.animationDuration = `${duration}s`;
  heart.style.color = `rgba(255,255,255,${opacity})`;
  heart.style.setProperty("--drift-x", `${driftX}px`);
  heart.style.setProperty("--rotate", `${rotate}deg`);

  bgContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

/* Hiệu ứng hiện chữ */
function revealTextSequentially() {
  revealLines.forEach((line, index) => {
    setTimeout(() => {
      line.classList.add("show");
    }, 500 + index * 850);
  });
}

function updateMusicButton() {
  if (isMusicPlaying) {
    musicToggle.classList.add("is-playing");
    musicToggle.classList.remove("is-muted");
    musicToggle.setAttribute("aria-label", "Tắt nhạc");
  } else {
    musicToggle.classList.remove("is-playing");
    musicToggle.classList.add("is-muted");
    musicToggle.setAttribute("aria-label", "Bật nhạc");
  }
}

async function playMusic() {
  try {
    await bgMusic.play();
    isMusicPlaying = true;
    updateMusicButton();
  } catch (error) {
    isMusicPlaying = false;
    updateMusicButton();
  }
}

function pauseMusic() {
  bgMusic.pause();
  isMusicPlaying = false;
  updateMusicButton();
}

musicToggle.addEventListener("click", async () => {
  if (isMusicPlaying) {
    pauseMusic();
  } else {
    await playMusic();
  }
});

/* Hỗ trợ mobile: lần chạm đầu tiên trên trang sẽ thử phát nhạc */
document.addEventListener(
  "click",
  async () => {
    if (!isMusicPlaying) {
      await playMusic();
    }
  },
  { once: true }
);

/* chạy hiệu ứng */
setInterval(createBackgroundHeart, 320);
window.addEventListener("load", () => {
  revealTextSequentially();
  updateMusicButton();
});

/* nút đóng */
closeBtn.addEventListener("click", () => {
  letter.style.transition = "opacity 0.35s ease, transform 0.35s ease";
  letter.style.opacity = "0";
  letter.style.transform = "scale(0.96)";
});