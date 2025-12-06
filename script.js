// sequence of playful messages for each card
const cardMessages = [
  "okay, first: you officially made it to the secret rooftop section of the internet. that alone is kind of impressive.",
  "second: there is no actual magic trick here. it’s just me trying very hard to be less awkward and more \"cool night sky\".",
  "third: tiny dare — read this one in your head using your own voice, but imagine mine stubbornly interrupting with jokes.",
  "last one: after this card there’s no more distraction. just the part I’ve been low‑key building up to all along."
];

let currentIndex = 0;

// meteor effect
function spawnMeteor() {
  const layer = document.querySelector(".meteor-layer");
  if (!layer) return;

  const meteor = document.createElement("div");
  const startTop = Math.random() * 40;
  const startLeft = -10;

  Object.assign(meteor.style, {
    position: "absolute",
    width: "2px",
    height: "2px",
    borderRadius: "50%",
    background: "#fff",
    boxShadow: "0 0 12px 3px rgba(255,255,255,0.9)",
    top: `${startTop}%`,
    left: `${startLeft}%`
  });

  layer.appendChild(meteor);

  const travelX = 120 + Math.random() * 50;
  const travelY = 40 + Math.random() * 25;

  gsap.to(meteor, {
    xPercent: travelX,
    yPercent: travelY,
    opacity: 0,
    duration: 2 + Math.random() * 0.8,
    ease: "power2.out",
    onComplete: () => meteor.remove()
  });
}

setInterval(spawnMeteor, 2600);

// hide scroll hint after small scroll
window.addEventListener("scroll", () => {
  const hint = document.getElementById("scrollHint");
  if (hint && window.scrollY > 30) hint.style.display = "none";
});

// helper: open card logic
function setupCards() {
  const cards = [
    document.getElementById("card1"),
    document.getElementById("card2"),
    document.getElementById("card3"),
    document.getElementById("card4")
  ];

  const panel = document.getElementById("messagePanel");
  const text = document.getElementById("messageText");
  const nextBtn = document.getElementById("nextMessage");
  const finalScene = document.getElementById("finalScene");

  if (cards.some((c) => !c) || !panel || !text || !nextBtn || !finalScene) {
    console.warn("rooftop: missing DOM pieces");
    return;
  }

  function openCard(index) {
    const card = cards[index];
    if (!card || card.classList.contains("locked")) return;

    currentIndex = index;
    card.classList.add("opened");

    text.textContent = cardMessages[index];
    panel.classList.remove("hidden");

    // unlock next card if exists
    if (cards[index + 1]) {
      cards[index + 1].classList.remove("locked");
    }
  }

  cards.forEach((card, index) => {
    card.addEventListener("click", () => {
      if (card.classList.contains("locked")) return;
      openCard(index);
    });
  });

  nextBtn.addEventListener("click", () => {
    panel.classList.add("hidden");

    // if last card, reveal final scene
    if (currentIndex === cards.length - 1) {
      finalScene.classList.remove("hidden");
      finalScene.scrollIntoView({ behavior: "smooth" });

      gsap.from(".final-card", {
        opacity: 0,
        y: 40,
        duration: 0.7,
        ease: "power3.out"
      });
    }
  });
}

// initial entrance animations
window.addEventListener("DOMContentLoaded", () => {
  gsap.from(".moon-orbit", {
    opacity: 0,
    scale: 0.4,
    duration: 1.5,
    ease: "elastic.out(1,0.6)"
  });

  gsap.from(".hero-title", {
    opacity: 0,
    y: 30,
    duration: 0.9,
    delay: 0.5,
    ease: "power3.out"
  });

  gsap.from(".hero-subtitle", {
    opacity: 0,
    y: 18,
    duration: 0.9,
    delay: 0.8,
    ease: "power3.out"
  });

  gsap.from(".step-card", {
    opacity: 0,
    y: 30,
    duration: 0.6,
    delay: 1.2,
    stagger: 0.15,
    ease: "back.out(1.6)"
  });

  // tiny extra meteors at start
  setTimeout(() => {
    spawnMeteor();
    setTimeout(spawnMeteor, 600);
  }, 800);

  setupCards();
});
