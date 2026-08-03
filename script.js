(() => {
  "use strict";

  const byId = (id) => document.getElementById(id);

  window.addEventListener("DOMContentLoaded", () => {
    const giftBtn = byId("giftBtn");
    const musicBtn = byId("musicBtn");
    const giftBox = byId("giftBox");
    const bgm = byId("bgm");
    const typing = byId("typing");
    const hearts = byId("hearts");
    const audioStatus = byId("audioStatus");

    const message = "Chúc cưng tuổi mới thật nhiều niềm vui, luôn luôn xinh đẹp, may mắn và Jet Jet kkk ❤️";
    let index = 0;

    const typeMessage = () => {
      if (index < message.length) {
        typing.textContent += message[index++];
        window.setTimeout(typeMessage, 45);
      }
    };
    typeMessage();

    giftBtn.addEventListener("click", () => {
      const willHide = !giftBox.classList.contains("hidden");
      giftBox.classList.toggle("hidden");
      giftBox.setAttribute("aria-hidden", String(willHide));
      giftBtn.textContent = willHide ? "🎁 Mở quà" : "🎁 Đóng quà";

      if (!willHide) {
        giftBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    const showAudioStatus = (text) => {
      audioStatus.textContent = text;
    };

    bgm.addEventListener("playing", () => {
      musicBtn.textContent = "⏸️ Tắt nhạc";
      showAudioStatus("");
    });

    bgm.addEventListener("pause", () => {
      if (!bgm.ended) musicBtn.textContent = "🎵 Bật nhạc";
    });

    bgm.addEventListener("error", () => {
      showAudioStatus("Không tải được file nhạc. Hãy kiểm tra thư mục music trên GitHub.");
    });

    musicBtn.addEventListener("click", async () => {
      if (!bgm.paused) {
        bgm.pause();
        return;
      }

      showAudioStatus("Đang tải nhạc...");
      try {
        bgm.load();
        await bgm.play();
      } catch (error) {
        console.error("Audio playback error:", error);
        musicBtn.textContent = "🔄 Thử lại nhạc";
        showAudioStatus(
          "Không phát được nhạc. Hãy nhấn Ctrl + F5, sau đó bấm lại nút nhạc."
        );
      }
    });

    window.setInterval(() => {
      const heart = document.createElement("span");
      heart.className = "heart";
      heart.textContent = Math.random() > 0.5 ? "❤️" : "💖";
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${16 + Math.random() * 24}px`;
      heart.style.animationDuration = `${5 + Math.random() * 5}s`;
      hearts.appendChild(heart);
      window.setTimeout(() => heart.remove(), 10500);
    }, 500);

    const canvas = byId("stars");
    const ctx = canvas.getContext("2d");
    let stars = [];

    const resizeCanvas = () => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      stars = Array.from({ length: 70 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.8 + 0.4,
        a: Math.random()
      }));
    };

    const drawStars = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const star of stars) {
        star.a += (Math.random() - 0.5) * 0.08;
        star.a = Math.max(0.15, Math.min(1, star.a));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.a})`;
        ctx.fill();
      }
      window.requestAnimationFrame(drawStars);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    drawStars();
  });
})();
