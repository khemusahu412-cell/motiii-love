
let currentPage = 1;
const totalPages = 7;

const pages = document.querySelectorAll(".page");
const pageNumber = document.getElementById("pageNumber");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

function showPage(number) {
  currentPage = Math.max(1, Math.min(totalPages, number));

  pages.forEach((page, index) => {
    page.classList.toggle("active", index === currentPage - 1);
  });

  pageNumber.textContent =
    String(currentPage).padStart(2, "0") + " / 07";

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;

  if (currentPage === 4) {
    startHeartAnimation();
  }
}

function goToPage(number) {
  showPage(number);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function changePage(direction) {
  goToPage(currentPage + direction);
}

document.addEventListener("keydown", function(event) {
  if (event.key === "ArrowRight") changePage(1);
  if (event.key === "ArrowLeft") changePage(-1);
});

// Floating heart particles
const particleBox = document.getElementById("particles");

function createParticle() {
  const particle = document.createElement("span");
  particle.className = "particle";
  particle.textContent = Math.random() > 0.5 ? "♥" : "♡";

  particle.style.left = Math.random() * 100 + "%";
  particle.style.fontSize = (10 + Math.random() * 17) + "px";
  particle.style.animationDuration = (8 + Math.random() * 10) + "s";
  particle.style.animationDelay = Math.random() * 3 + "s";

  particleBox.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 19000);
}

setInterval(createParticle, 550);

// Heart break and healing animation
let heartAnimationStarted = false;

function startHeartAnimation() {
  if (heartAnimationStarted) return;

  heartAnimationStarted = true;

  const stage = document.getElementById("heartStage");
  const caption = document.getElementById("heartCaption");
  const subcaption = document.getElementById("heartSubcaption");

  stage.classList.remove("breaking", "healing");

  caption.textContent = "कुछ एहसास टूटकर भी खत्म नहीं होते...";
  subcaption.textContent = "कभी-कभी उन्हें फिर से जोड़ने की ज़रूरत होती है।";

  setTimeout(() => {
    stage.classList.add("breaking");
    caption.textContent = "कभी-कभी दिल को भी दर्द महसूस होता है...";
    subcaption.textContent = "लेकिन हर टूटन का मतलब अंत नहीं होता।";
  }, 900);

  setTimeout(() => {
    stage.classList.remove("breaking");
    stage.classList.add("healing");

    caption.textContent = "कुछ एहसास फिर से जुड़ जाते हैं...";
    subcaption.textContent = "और पहले से भी ज़्यादा खूबसूरत बन जाते हैं। ❤️";
  }, 4200);
}

// Music play and pause
music.volume = 0.45;

musicBtn.addEventListener("click", async function() {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.textContent = "Ⅱ Pause Music";
    } catch (error) {
      musicBtn.textContent = "Music unavailable";
      alert("Music play nahi ho paya. Check kariye ki music.mp3 file folder mein hai.");
    }
  } else {
    music.pause();
    musicBtn.textContent = "♫ Play Music";
  }
});

music.addEventListener("ended", function() {
  musicBtn.textContent = "♫ Play Music";
});

showPage(1);
