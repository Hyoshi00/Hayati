// Floating hearts animation
const heartsContainer = document.querySelector(".hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "🥰";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 30 + 10 + "px";
  heart.style.animationDuration = Math.random() * 3 + 3 + "s";
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}
setInterval(createHeart, 300);

// Audio element
const audio = document.getElementById("loveAudio");
audio.loop = true;
audio.volume = 0.3; // adjust from 0.0 (mute) to 1.0 (full volume)


// Elements
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseSection = document.getElementById("surpriseSection");
const wrongCodeSection = document.getElementById("wrongCodeSection");

surpriseBtn.addEventListener("click", () => {
  const code = prompt("Enter our anniversary code 💞 (Hint: MMDDYYYY)");
  

  // Reset sections
  surpriseSection.classList.add("hidden");
  wrongCodeSection.classList.add("hidden");
  surpriseSection.classList.remove("show");
  wrongCodeSection.classList.remove("show");

  // Stop any playing audio
  audio.pause();
  audio.currentTime = 0;

  if (code === "02042024") {
    // ✅ Correct code
    surpriseBtn.style.display = "none"; // hide button
    surpriseSection.classList.remove("hidden");
    setTimeout(() => surpriseSection.classList.add("show"), 100);

    // Play song
    audio.play();

    // Animate the photos one by one
    const photos = document.querySelectorAll(".photos img");
    photos.forEach((photo, index) => {
      setTimeout(() => {
        photo.classList.add("show");
      }, index * 600);
    });

    // After all 3 photos show, trigger the big heart splash
    setTimeout(() => {
      createBigHeart();
    }, photos.length * 600 + 800);

    // After heart splash, show the sweet message typing
    setTimeout(() => {
      typeSweetMessage();
    }, photos.length * 600 + 2500);

  } else if (code === null) {
    // Cancelled input
  } else {
    // ❌ Wrong code
    wrongCodeSection.classList.remove("hidden");
    setTimeout(() => wrongCodeSection.classList.add("show"), 100);

    const gifs = document.querySelectorAll(".sad-gifs img");
    gifs.forEach((gif, index) => {
      setTimeout(() => {
        gif.classList.add("show");
      }, index * 400);
    });

    // Auto-hide wrong section after 5 seconds
    setTimeout(() => {
      wrongCodeSection.classList.remove("show");
      setTimeout(() => wrongCodeSection.classList.add("hidden"), 1000);
    }, 5000);
  }
});

// 💖 Big Heart Splash Function
function createBigHeart() {
  const bigHeart = document.createElement("div");
  bigHeart.classList.add("big-heart");
  bigHeart.innerHTML = "❤️";
  document.body.appendChild(bigHeart);

  setTimeout(() => {
    bigHeart.classList.add("show");
  }, 50);

  // Remove heart after animation
  setTimeout(() => {
    bigHeart.classList.remove("show");
    setTimeout(() => bigHeart.remove(), 1000);
  }, 2500);
}

// 💌 Sweet Message Typing Function
function typeSweetMessage() {
  const messageContainer = document.createElement("div");
  messageContainer.classList.add("sweet-message");
  document.querySelector(".container").appendChild(messageContainer);

  const messageText = `
  Even though we're miles apart, these 7 months of loving you have been the most beautiful journey of my life.
There are days we argue, days we miss each other so much but still, we stand strong and choose love every single time.
Thank you for being my greatest blessing, Hayati.  
I promise to love you endlessly, today, tomorrow, and for all the days to come. I hope to see you soon Hayati ko 💖
`;

  const words = messageText.trim().split(" ");
  let i = 0;

  function typeWord() {
    if (i < words.length) {
      messageContainer.innerHTML += words[i] + " ";
      i++;
      setTimeout(typeWord, 200); // typing speed
    }
  }

  typeWord();
}
