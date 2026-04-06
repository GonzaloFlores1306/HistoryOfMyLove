document.addEventListener("DOMContentLoaded", () => {
  // 1. Inicializar animaciones al hacer scroll
  AOS.init({
    once: true,
    offset: 100,
    duration: 800,
    easing: "ease-out-cubic",
  });

  // 2. Animación del cursor de corazón
  const cursor = document.querySelector(".cursor-heart");
  document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });

  // 3. Lógica de la Música (Archivo Local audio.mp3)
  const bgMusic = document.getElementById("bg-music");
  const musicBtn = document.getElementById("music-toggle");
  const icon = musicBtn.querySelector("i");
  let isPlaying = false;

  // Configurar volumen inicial
  bgMusic.volume = 0.5;

  // Botón manual de Play/Pause
  musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isPlaying) {
      bgMusic.pause();
      icon.classList.remove("fa-pause");
      icon.classList.add("fa-play");
    } else {
      bgMusic.play();
      icon.classList.remove("fa-play");
      icon.classList.add("fa-pause");
    }
    isPlaying = !isPlaying;
  });

  // Autoplay al primer clic en cualquier parte de la página
  document.body.addEventListener(
    "click",
    () => {
      if (!isPlaying) {
        bgMusic
          .play()
          .then(() => {
            icon.classList.remove("fa-play");
            icon.classList.add("fa-pause");
            isPlaying = true;
          })
          .catch((err) => {
            console.log("Esperando interacción para reproducir...");
          });
      }
    },
    { once: true },
  );

  document.body.addEventListener(
    "click",
    function playOnFirstClick() {
      if (!isPlaying) {
        youtubeIframe.postMessage(
          '{"event":"command","func":"playVideo","args":""}',
          "*",
        );
        icon.classList.remove("fa-play");
        icon.classList.add("fa-pause");
        isPlaying = true;
      }
    },
    { once: true },
  );

  // 4. Contador de Días
  const startDate = new Date("2025-06-13T00:00:00");
  const today = new Date();
  const diffTime = Math.abs(today - startDate);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  const finalDaysText = document.getElementById("final-days-text");
  if (finalDaysText) finalDaysText.innerText = diffDays;

  const counterElement = document.getElementById("days-count");
  let currentCount = 0;
  const duration = 2000;
  const stepTime = Math.abs(Math.floor(duration / diffDays));

  const counterInterval = setInterval(() => {
    currentCount += 1;
    counterElement.innerText = currentCount;
    if (currentCount >= diffDays) {
      clearInterval(counterInterval);
      counterElement.innerText = diffDays;
    }
  }, stepTime);

  // 5. Efecto de Máquina de Escribir (Carta)
  const letterText =
    "Mi vida... Han pasado cientos de momentos desde que comenzó nuestra historia, y cada segundo a tu lado ha sido el mejor regalo. Eres mi alegría, mi paz y mi amor más grande. Gracias por ser tú, por cada sonrisa, cada abrazo y cada instante compartido. Te amo con todo mi corazón, hoy y siempre.";
  const textContainer = document.getElementById("typewriter-text");
  let i = 0;
  let isTyping = false;

  function typeWriter() {
    if (i < letterText.length) {
      textContainer.innerHTML += letterText.charAt(i);
      i++;
      setTimeout(typeWriter, 40);
    }
  }

  // Detectar cuando la carta sale en pantalla para empezar a escribir
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !isTyping) {
        isTyping = true;
        setTimeout(typeWriter, 500);
      }
    },
    { threshold: 0.5 },
  );

  observer.observe(document.getElementById("letter"));

  // 6. Sección de Sorpresa (Botón y Corazones)
  const surpriseBtn = document.getElementById("surprise-btn");
  const hiddenMessage = document.getElementById("hidden-message");
  const surpriseSection = document.getElementById("surprise");

  surpriseBtn.addEventListener("click", () => {
    surpriseBtn.style.display = "none";
    hiddenMessage.style.display = "block";
    hiddenMessage.classList.add("glass-card");

    for (let j = 0; j < 30; j++) {
      createHeart();
    }
  });

  function createHeart() {
    const heart = document.createElement("i");
    heart.classList.add("fas", "fa-heart", "falling-heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    heart.style.opacity = Math.random();
    heart.style.fontSize = Math.random() * 20 + 10 + "px";

    surpriseSection.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }
});
