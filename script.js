// Configuração de vídeos do Instagram
const videoLinks = [
  "https://www.instagram.com/p/DTvyIbnifE2/",
  "https://www.instagram.com/p/DUB2J85CQjS/",
  "https://www.instagram.com/p/DUBMOSiAK26/",
  "https://www.instagram.com/p/DTyeFE4jvUO/",
  "https://www.instagram.com/p/DTyduApDvLN/",
  "https://www.instagram.com/p/DTyVOXPCaV0/",
  "https://www.instagram.com/p/DTfiwNPgCWU/",
  "https://www.instagram.com/p/DTeBy91gAcD/",
  "https://www.instagram.com/p/DTEbdsUDNEr/",
  "https://www.instagram.com/p/DTA-0A2gM1G/",
  "https://www.instagram.com/p/DQUnUv8iVf7/",
  "https://www.instagram.com/p/DQE3OHfgB9B/"
];

const whatsappNumber = "5562991620784";

// Função para enviar mensagem WhatsApp com o link do vídeo
function sendWhatsAppFromCard(card, durationSeconds, index, durationLabel) {
  const videoLink = videoLinks[index] || "";
  const message = `Pronto! Quero esse modelo:\n\nLink do vídeo: ${videoLink}\nDuração: ${durationSeconds} segundos (${durationLabel})\n\nAgora vou te enviar o texto:`;
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  window.open(whatsappUrl, "_blank");
}

// Event listeners para os cartões de vídeo
document.querySelectorAll(".video-card").forEach((card, index) => {
  const playBtn = card.querySelector(".play-btn");
  const durationBtns = card.querySelectorAll(".duration-btn");

  // Evento de clique no botão de play
  if (playBtn) {
    playBtn.addEventListener("click", () => {
      window.open(videoLinks[index], "_blank");
    });
  }

  // Eventos dos botões de duração
  durationBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const duration = parseInt(btn.getAttribute("data-duration"), 10);
      const durationLabel = btn.getAttribute("data-label") || "";
      sendWhatsAppFromCard(card, duration, index, durationLabel);
    });
  });
});

// Carregar SDK do Instagram para embeds
window.addEventListener("load", () => {
  if (window.instgrm) {
    window.instgrm.Embeds.process();
  }
});
