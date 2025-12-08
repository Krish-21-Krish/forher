// ========================================
// SPLASH SCREEN WITH CONFETTI
// ========================================

function createConfetti() {
  const container = document.getElementById('confettiContainer');
  if (!container) return;

  const confettiCount = 50;
  const colors = ['#ffd700', '#ff69b4', '#4fd1ff', '#c9a4ff'];

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';

    // Random position
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = -10 + 'px';

    // Random size
    const size = 8 + Math.random() * 8;
    confetti.style.width = size + 'px';
    confetti.style.height = size + 'px';

    // Random color
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];

    // Random animation duration and delay
    const duration = 3 + Math.random() * 2;
    const delay = Math.random() * 2;
    confetti.style.animationDuration = duration + 's';
    confetti.style.animationDelay = delay + 's';

    container.appendChild(confetti);
  }
}

// ========================================
// MAIN INITIALIZATION
// ========================================

function initializeApp() {
  console.log('🚀 Birthday Site Initialized');

  const splashScreen = document.getElementById('splashScreen');
  const mainSite = document.getElementById('mainSite');
  const splashTimer = document.getElementById('splashTimer');

  const SPLASH_DURATION = 5000; // 5 seconds minimum
  let canSkip = false;

  // ALWAYS SHOW SPLASH (no localStorage check)
  console.log('🎂 Showing splash screen');

  // Create confetti
  createConfetti();
  console.log('🎉 Confetti created');

  // Countdown timer
  let countdown = 5;
  if (splashTimer) {
    splashTimer.textContent = `Entering in ${countdown}...`;

    const countdownInterval = setInterval(() => {
      countdown--;
      if (countdown > 0) {
        splashTimer.textContent = `Entering in ${countdown}...`;
      } else {
        splashTimer.textContent = 'Click anywhere to continue';
        canSkip = true;
        clearInterval(countdownInterval);
      }
    }, 1000);
  }

  // Auto-transition after 5 seconds
  setTimeout(() => {
    transitionToMainSite();
  }, SPLASH_DURATION);

  // Allow clicking to skip after countdown
  function handleSplashClick() {
    if (canSkip) {
      console.log('⏩ User skipped to main site');
      transitionToMainSite();
    }
  }

  splashScreen.addEventListener('click', handleSplashClick);
  document.addEventListener('keydown', function keyHandler(e) {
    if (canSkip && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      transitionToMainSite();
      document.removeEventListener('keydown', keyHandler);
    }
  });

  function transitionToMainSite() {
    if (!splashScreen || !mainSite) return;

    // Remove event listeners
    splashScreen.removeEventListener('click', handleSplashClick);

    // Fade out splash
    splashScreen.classList.add('fade-out');

    setTimeout(() => {
      splashScreen.style.display = 'none';
      mainSite.classList.remove('hidden');

      setTimeout(() => {
        mainSite.classList.add('visible');
        initMainSiteAnimations();
        console.log('✅ Transitioned to main site');
      }, 50);
    }, 800);
  }

  // ========================================
  // CARD MESSAGES
  // ========================================

  const cardMessages = [
    "First of all I wanna wish you a very happy birthday! 🎉🎂🎈 And Something magical is waiting for you",
    "Well you wanna know a secret? I am a Magician Myself... Don't believe me? Open the next card to see!",
    "Try Saying 'All of You' without your lips touching... You did realize what i made ya do right 😁",
    "Well I made this little site just for you, because you deserve all the best things today and always."
  ];

  const nextCardInstructions = [
    "✨ Now tap Card 02 to continue",
    "💫 Ready for Card 03?",
    "🌟 One more! Tap Card 04",
    "🎯 All done! Scroll down to see the final message"
  ];

  let currentCardIndex = 0;
  let meteorInterval = null;
  let isPageVisible = true;
  let allCardsOpened = false;

  // ========================================
  // MODAL CONTROLLER
  // ========================================

  const messageModal = document.getElementById('messageModal');
  const modalMessage = document.getElementById('modalMessage');
  const modalInstruction = document.getElementById('nextCardInstruction');
  const closeModalBtn = document.getElementById('closeModal');

  function showModal(message, instruction) {
    if (!messageModal || !modalMessage) return;

    modalMessage.textContent = message;

    if (instruction && modalInstruction) {
      modalInstruction.textContent = instruction;
      modalInstruction.classList.remove('hidden');
    } else if (modalInstruction) {
      modalInstruction.classList.add('hidden');
    }

    document.body.classList.add('modal-open');
    messageModal.classList.remove('hidden');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        messageModal.classList.add('visible');
      });
    });

    if (closeModalBtn) {
      setTimeout(() => closeModalBtn.focus(), 350);
    }
  }

  function hideModal() {
    if (!messageModal) return;

    messageModal.classList.remove('visible');

    setTimeout(() => {
      messageModal.classList.add('hidden');
      document.body.classList.remove('modal-open');

      // Check if this was the last card (index 3 = card 4)
      if (currentCardIndex === 3 && !allCardsOpened) {
        console.log('🎊 All cards opened! Revealing final scene...');
        setTimeout(revealFinalScene, 400);
      }
    }, 300);
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', hideModal);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && messageModal && messageModal.classList.contains('visible')) {
      hideModal();
    }
  });

  if (messageModal) {
    messageModal.addEventListener('click', (e) => {
      if (e.target === messageModal) {
        hideModal();
      }
    });
  }

  // ========================================
  // METEOR EFFECT
  // ========================================

  function spawnMeteor() {
    const layer = document.querySelector('.meteor-layer');
    if (!layer || !isPageVisible) return;

    const meteor = document.createElement('div');

    Object.assign(meteor.style, {
      position: 'absolute',
      width: '2px',
      height: '2px',
      borderRadius: '50%',
      background: '#fff',
      boxShadow: '0 0 12px 3px rgba(255,255,255,0.9)',
      top: Math.random() * 40 + '%',
      left: '-10%',
      willChange: 'transform'
    });

    layer.appendChild(meteor);

    if (typeof gsap !== 'undefined') {
      gsap.to(meteor, {
        xPercent: 120 + Math.random() * 50,
        yPercent: 40 + Math.random() * 25,
        opacity: 0,
        duration: 2 + Math.random() * 0.8,
        ease: 'power2.out',
        onComplete: () => meteor.remove()
      });
    }
  }

  function startMeteorSystem() {
    if (meteorInterval) return;

    setTimeout(() => {
      spawnMeteor();
      setTimeout(spawnMeteor, 600);
    }, 800);

    meteorInterval = setInterval(spawnMeteor, 2600);
  }

  function stopMeteorSystem() {
    if (meteorInterval) {
      clearInterval(meteorInterval);
      meteorInterval = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    isPageVisible = !document.hidden;

    if (isPageVisible && mainSite && mainSite.classList.contains('visible')) {
      startMeteorSystem();
    } else {
      stopMeteorSystem();
    }
  });

  // ========================================
  // SCROLL HINT
  // ========================================

  let scrollHintTimeout;

  function hideScrollHint() {
    const hint = document.getElementById('scrollHint');
    if (hint && window.scrollY > 30) {
      hint.style.opacity = '0';
      setTimeout(() => hint.style.display = 'none', 300);
    }
  }

  function showScrollHintIfIdle() {
    const hint = document.getElementById('scrollHint');
    if (hint && window.scrollY < 30 && (!messageModal || !messageModal.classList.contains('visible'))) {
      hint.style.display = 'block';
      hint.style.opacity = '1';
    }
  }

  window.addEventListener('scroll', () => {
    hideScrollHint();
    clearTimeout(scrollHintTimeout);

    if (window.scrollY < 30) {
      scrollHintTimeout = setTimeout(showScrollHintIfIdle, 5000);
    }
  });

  // ========================================
  // CARD SETUP
  // ========================================

  function setupCards() {
    const cards = [
      document.getElementById('card1'),
      document.getElementById('card2'),
      document.getElementById('card3'),
      document.getElementById('card4')
    ];

    if (cards.some(c => !c)) {
      console.error('❌ Card elements missing');
      return;
    }

    // ENSURE FINAL SCENE IS HIDDEN ON LOAD
    const finalScene = document.getElementById('finalScene');
    if (finalScene) {
      finalScene.classList.add('hidden');
      console.log('🔒 Final scene hidden (will show after all cards)');
    }

    function openCard(index) {
      const card = cards[index];
      if (!card || card.classList.contains('locked')) return;

      currentCardIndex = index;
      card.classList.add('opened');
      card.setAttribute('aria-expanded', 'true');

      console.log(`📬 Opened card ${index + 1}`);
      showModal(cardMessages[index], nextCardInstructions[index]);

      // Unlock next card
      if (cards[index + 1]) {
        cards[index + 1].classList.remove('locked');
        cards[index + 1].setAttribute('aria-disabled', 'false');
      }
    }

    cards.forEach((card, index) => {
      card.addEventListener('click', () => {
        if (!card.classList.contains('locked')) {
          openCard(index);
        }
      });

      card.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !card.classList.contains('locked')) {
          e.preventDefault();
          openCard(index);
        }
      });
    });
  }

  // ========================================
  // FINAL SCENE (ONLY AFTER ALL CARDS)
  // ========================================

  function revealFinalScene() {
    if (allCardsOpened) {
      console.log('⚠️ Final scene already revealed');
      return;
    }

    const finalScene = document.getElementById('finalScene');
    if (!finalScene) {
      console.error('❌ Final scene element not found');
      return;
    }

    allCardsOpened = true;
    finalScene.classList.remove('hidden');

    console.log('🎊 REVEALING FINAL SCENE!');

    setTimeout(() => {
      finalScene.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);

    if (typeof gsap !== 'undefined') {
      gsap.from('.final-card', {
        opacity: 0,
        y: 40,
        duration: 0.7,
        ease: 'power3.out',
        delay: 0.3
      });
    }
  }

  // ========================================
  // MAIN SITE ANIMATIONS
  // ========================================

  function initMainSiteAnimations() {
    console.log('🎬 Starting main site animations');

    if (typeof gsap === 'undefined') {
      console.warn('⚠️ GSAP not loaded');
      setupCards();
      return;
    }

    gsap.from('.moon-orbit', {
      opacity: 0,
      scale: 0.4,
      duration: 1.5,
      ease: 'elastic.out(1,0.6)'
    });

    gsap.from('.hero-title', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      delay: 0.5,
      ease: 'power3.out'
    });

    gsap.from('.hero-subtitle', {
      opacity: 0,
      y: 18,
      duration: 0.9,
      delay: 0.8,
      ease: 'power3.out'
    });

    gsap.from('.step-card', {
      opacity: 0,
      y: 30,
      duration: 0.6,
      delay: 1.2,
      stagger: 0.15,
      ease: 'back.out(1.6)'
    });

    startMeteorSystem();
    setupCards();
  }

  window.addEventListener('beforeunload', () => {
    stopMeteorSystem();
  });
}

// ========================================
// START APP WHEN DOM READY
// ========================================

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initializeApp, 100);
  });
} else {
  setTimeout(initializeApp, 100);
}