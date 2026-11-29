// STEP 02: decorative password gate + transition to the envelope.
const passwordForm = document.querySelector("#passwordForm");
const passwordInput = document.querySelector("#secretPassword");
const errorMessage = document.querySelector("#errorMessage");
const passwordScreen = document.querySelector("#passwordScreen");
const envelopeScreen = document.querySelector("#envelopeScreen");
const glassCard = document.querySelector(".glass-card");
const openSurprise = document.querySelector("#openSurprise");
const toast = document.querySelector("#toast");

// For local preview only: set your own temporary passphrase here.
// IMPORTANT: This is NOT secure authentication. Do not deploy this as real protection.
// We'll replace it with hosting/server-side access control before publishing.
const PREVIEW_PASSWORD = "Tanu";

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const entered = passwordInput.value;

  if (entered === PREVIEW_PASSWORD) {
    errorMessage.textContent = "";
    passwordScreen.classList.add("hidden");
    envelopeScreen.classList.remove("hidden");
    passwordInput.classList.remove("invalid");
    return;
  }

  errorMessage.textContent = "Oops! That's not our little secret ♡";
  passwordInput.classList.add("invalid");
  glassCard.classList.remove("shake");
  void glassCard.offsetWidth;
  glassCard.classList.add("shake");
  passwordInput.select();
});

passwordInput.addEventListener("input", () => {
  passwordInput.classList.remove("invalid");
  errorMessage.textContent = "";
});

openSurprise.addEventListener("click", () => {

  const envelopeScreen = document.getElementById("envelopeScreen");
  const scrapbook = document.getElementById("scrapbook-section");

  envelopeScreen.classList.add("hidden");
  scrapbook.classList.remove("hidden");

  scrapbook.scrollIntoView({
    behavior: "smooth"
  });

});

function openMemory(card) {
  const image = card.querySelector("img");
  const caption = card.querySelector(".polaroid p");

  document.getElementById("popup-image").src = image.src;
  document.getElementById("popup-caption").textContent = caption.textContent;

  document.getElementById("memory-popup").classList.add("active");
}

function closeMemory() {
  document.getElementById("memory-popup").classList.remove("active");
}


/* ===== VIDEO MEMORY POPUP ===== */


/* ===== VIDEO MEMORY POPUP ===== */

document.addEventListener("click", (event) => {

  const card = event.target.closest(".video-memory-card");

  if (!card) return;

  const video = card.querySelector("video");
  const caption = card.querySelector("p");

  const popup = document.getElementById("video-popup");
  const popupVideo = document.getElementById("popup-video");
  const popupCaption = document.getElementById("popup-video-caption");

  popupVideo.src = video.getAttribute("src");
  popupCaption.textContent = caption.textContent;

  popup.classList.add("active");

  popupVideo.play().catch(() => {
    console.log("Video playback needs user interaction.");
  });

});

/* ===== CLOSE VIDEO POPUP ===== */

function closeVideo() {

  const popup = document.getElementById("video-popup");
  const popupVideo = document.getElementById("popup-video");

  popupVideo.pause();
  popupVideo.removeAttribute("src");
  popupVideo.load();

  popup.classList.remove("active");
}

// VINTAGE WAX SEAL OPENING

document.addEventListener("click", function(event) {

  const seal = event.target.closest(".wax-seal");

  if (!seal) return;

  const letter = seal.closest(".letter-paper");

  if (!letter) return;

  seal.classList.add("opened");

  letter.classList.remove("sealed");
  letter.classList.add("opened");

});

// HIDDEN NOTES POPUP

document.addEventListener("DOMContentLoaded", () => {

  const notePopup = document.getElementById("notePopup");
  const popupTitle = document.getElementById("popupTitle");
  const popupMessage = document.getElementById("popupMessage");
  const closeNote = document.getElementById("closeNote");

  if (!notePopup || !popupTitle || !popupMessage || !closeNote) {
    console.error("Hidden Notes popup HTML element missing!");
    return;
  }

  const noteMessages = [
    {
      title: "A Little Smile ♡",
      message: "Hey Tanu! Never forget how special you are. Keep smiling and spreading happiness wherever you go. You deserve all the beautiful things in life! 🌷"
    },
    {
      title: "A Little Reminder ♡",
      message: "No matter how busy life gets or how far apart we are, you will always have friends who care about you. Never forget that! 💗"
    },
    {
      title: "One More Thing ♡",
      message: "Thank you for being a part of so many beautiful memories. And remember, our masti and endless conversations are not going anywhere! 🌻"
    }
  ];

  document.querySelectorAll(".note-envelope").forEach((button) => {
    button.addEventListener("click", () => {
      const noteIndex = Number(button.dataset.note);
      const note = noteMessages[noteIndex];

      if (!note) return;

      popupTitle.textContent = note.title;
      popupMessage.textContent = note.message;

      notePopup.classList.add("active");
    });
  });

  closeNote.addEventListener("click", () => {
    notePopup.classList.remove("active");
  });

  notePopup.addEventListener("click", (event) => {
    if (event.target === notePopup) {
      notePopup.classList.remove("active");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      notePopup.classList.remove("active");
    }
  });

});

// BIRTHDAY CAKE - GRAND CELEBRATION

document.addEventListener("DOMContentLoaded", () => {

  const wishButton = document.getElementById("wishButton");
  const candleFlame = document.getElementById("candleFlame");
  const finalMessage = document.getElementById("birthdayFinalMessage");
  const cakeArea = document.querySelector(".birthday-cake-area");

  if (!wishButton || !candleFlame || !finalMessage || !cakeArea) {
    console.error("Birthday Finale elements missing!");
    return;
  }

  function createConfetti() {

    const colors = [
      "#d88d9e",
      "#e6bd78",
      "#fff0c9",
      "#bd7890",
      "#ffffff",
      "#c49a5d"
    ];

    const shapes = ["rectangle", "circle", "heart"];

    for (let i = 0; i < 160; i++) {

      const piece = document.createElement("span");

      const shape = shapes[Math.floor(Math.random() * shapes.length)];

      piece.className = "grand-confetti " + shape;

      piece.style.left = Math.random() * 100 + "vw";
      piece.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];

      piece.style.animationDuration =
        (3 + Math.random() * 3) + "s";

      piece.style.animationDelay =
        Math.random() * 1.5 + "s";

      piece.style.setProperty(
        "--drift",
        (Math.random() * 300 - 150) + "px"
      );

      document.body.appendChild(piece);

      setTimeout(() => piece.remove(), 7000);
    }
  }

  wishButton.addEventListener("click", () => {

    candleFlame.classList.add("flame-out");

    wishButton.textContent = "Your Wish Has Been Made! ♡";
    wishButton.disabled = true;

    createConfetti();

    setTimeout(() => {
      finalMessage.classList.add("show");
    }, 2200);

  });

});

// FLOATING PETALS & HEARTS

document.addEventListener("DOMContentLoaded", () => {

  const decorations = ["🌸", "🌷", "♡", "✿", "🌼"];

  function createFloatingPetal() {

    const petal = document.createElement("span");

    petal.classList.add("floating-petal");

    petal.textContent =
      decorations[Math.floor(Math.random() * decorations.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.animationDuration =
      (8 + Math.random() * 8) + "s";

    petal.style.animationDelay =
      Math.random() * 3 + "s";

    petal.style.fontSize =
      (14 + Math.random() * 13) + "px";

    document.body.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, 17000);
  }

  setInterval(createFloatingPetal, 900);

});

// SMOOTH SCROLL REVEAL ANIMATION

document.addEventListener("DOMContentLoaded", () => {

  const revealElements = document.querySelectorAll(
    ".memory-card, .video-memory-card, .letter-paper, .hidden-notes, .birthday-finale"
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal-element");
  });

  const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        revealObserver.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });

});


// Keep all memory videos at normal playback speed

document.addEventListener("DOMContentLoaded", () => {

  const memoryVideos = document.querySelectorAll(
    ".video-memory-card video"
  );

  memoryVideos.forEach((video) => {

    video.defaultPlaybackRate = 1;
    video.playbackRate = 1;

    video.addEventListener("loadedmetadata", () => {
      video.playbackRate = 1;
    });

  });

});




/* ===== SEQUENTIAL VIDEO PLAYBACK ===== */

function setupSequentialVideos() {

  const videos = Array.from(
    document.querySelectorAll(".video-memory-card video")
  );

  if (!videos.length) return;

  videos.forEach((video, index) => {

    video.addEventListener("ended", () => {

      const nextIndex = (index + 1) % videos.length;
      const nextVideo = videos[nextIndex];

      nextVideo.currentTime = 0;

      nextVideo.play().catch(() => {
        console.log("Next video needs user interaction.");
      });

    });

  });

}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupSequentialVideos);
} else {
  setupSequentialVideos();
}


/* ===== GLASS MUSIC PLAYER CONTROLS ===== */

const backgroundMusic = document.getElementById("backgroundMusic");
const musicPlayPause = document.getElementById("musicPlayPause");
const musicProgress = document.getElementById("musicProgress");
const musicCurrentTime = document.getElementById("musicCurrentTime");
const musicDuration = document.getElementById("musicDuration");

function formatMusicTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

musicPlayPause.addEventListener("click", () => {

  if (backgroundMusic.paused) {
    backgroundMusic.play().catch(() => {
      console.log("Add a music file before playback.");
    });
  } else {
    backgroundMusic.pause();
  }

});

backgroundMusic.addEventListener("play", () => {
  musicPlayPause.textContent = "Ⅱ";
  musicPlayPause.setAttribute("aria-label", "Pause music");

  document
    .getElementById("glassMusicPlayer")
    .classList.add("music-playing");
});

backgroundMusic.addEventListener("pause", () => {
  musicPlayPause.textContent = "▶";
  musicPlayPause.setAttribute("aria-label", "Play music");

  document
    .getElementById("glassMusicPlayer")
    .classList.remove("music-playing");
});

backgroundMusic.addEventListener("pause", () => {
  musicPlayPause.textContent = "▶";
  musicPlayPause.setAttribute("aria-label", "Play music");
});

backgroundMusic.addEventListener("loadedmetadata", () => {
  musicDuration.textContent = formatMusicTime(backgroundMusic.duration);
});

backgroundMusic.addEventListener("timeupdate", () => {

  musicCurrentTime.textContent =
    formatMusicTime(backgroundMusic.currentTime);

  if (backgroundMusic.duration) {
    musicProgress.style.width =
      `${(backgroundMusic.currentTime / backgroundMusic.duration) * 100}%`;
  }

});
