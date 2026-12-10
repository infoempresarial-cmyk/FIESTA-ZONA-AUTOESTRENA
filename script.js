// =========================================================
// 1. LÓGICA DEL CONTADOR (Solo corre en index.html)
// =========================================================
const countdownEl = document.getElementById("countdown");

if (countdownEl) {
  const eventDate = new Date("2026-12-18T18:30:00").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance <= 0) {
      document.getElementById("days").textContent = "00";
      document.getElementById("hours").textContent = "00";
      document.getElementById("minutes").textContent = "00";
      document.getElementById("seconds").textContent = "00";
      document.getElementById("countdown-status").textContent = "🎉 ¡Llegó el momento! ¡A celebrar en Zona Auto Estrena!";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
  }

  setInterval(updateCountdown, 1000);
  updateCountdown();
}

// =========================================================
// 2. LÓGICA DEL KARAOKE (Solo corre en karaoke.html)
// =========================================================
const singersListEl = document.getElementById("singersList");

if (singersListEl) {
  const karaokeList = [
    {
      integrante: "Integrante 1 (Ej. Carlos Pérez)",
      cancion: "La Bikina - Karaoke",
      videoUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4"
    },
    {
      integrante: "Integrante 2 (Ej. Laura Gómez)",
      cancion: "El Rey - Karaoke",
      videoUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4"
    },
    {
      integrante: "Integrante 3 (Ej. Miguel Ángel)",
      cancion: "Persiana Americana - Karaoke",
      videoUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4"
    },
    {
      integrante: "Integrante 4 (Ej. Sofía Martínez)",
      cancion: "Como La Flor - Karaoke",
      videoUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4"
    }
  ];

  const videoContainerEl = document.getElementById("videoContainer");
  const currentSingerTitleEl = document.getElementById("currentSingerTitle");

  function getEmbedUrl(url) {
    const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (ytMatch && ytMatch[1]) {
      return {
        type: "youtube",
        src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`
      };
    }
    return { type: "mp4", src: url };
  }

  function playKaraoke(item, buttonElement) {
    document.querySelectorAll(".singer-btn").forEach(btn => btn.classList.remove("active"));
    buttonElement.classList.add("active");

    currentSingerTitleEl.textContent = `${item.integrante} — ${item.cancion}`;
    const media = getEmbedUrl(item.videoUrl);

    if (media.type === "youtube") {
      videoContainerEl.innerHTML = `
        <iframe 
          src="${media.src}" 
          title="Karaoke de ${item.integrante}" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowfullscreen>
        </iframe>`;
    } else {
      videoContainerEl.innerHTML = `
        <video controls autoplay playsinline>
          <source src="${media.src}" type="video/mp4">
          Tu navegador no soporta la reproducción de video.
        </video>`;
    }

    document.getElementById("playerCard").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  karaokeList.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = "singer-btn";
    btn.innerHTML = `
      <div class="play-circle">▶</div>
      <div class="singer-info">
        <span class="singer-name">${item.integrante}</span>
        <span class="song-title">🎵 ${item.cancion}</span>
      </div>
    `;
    btn.addEventListener("click", () => playKaraoke(item, btn));
    singersListEl.appendChild(btn);
  });
}