const promptInput = document.querySelector("#promptInput");
const generateBtn = document.querySelector("#generateBtn");
const copyBtn = document.querySelector("#copyBtn");
const gallery = document.querySelector("#gallery");
const statusText = document.querySelector("#statusText");
const themeToggle = document.querySelector("#themeToggle");
const presetButtons = document.querySelectorAll(".preset");

const visualStyle =
  "watercolor texture, soft Japanese animation atmosphere, warm natural lighting, hand-painted background, gentle colors, cinematic composition";

const presetDetails = {
  "cozy bookstore": {
    ko: "아늑한 서점",
    colors: ["#f7c58e", "#b9785f", "#654734"],
    motif: "stacked books, warm lamps, wooden shelves"
  },
  "quiet café": {
    ko: "조용한 카페",
    colors: ["#e7c6a5", "#8fb6a6", "#6a4d43"],
    motif: "steaming cups, window seats, soft curtains"
  },
  "rainy street": {
    ko: "비 오는 거리",
    colors: ["#9bb7c9", "#596d88", "#f2b36d"],
    motif: "wet pavement, umbrellas, glowing shop signs"
  },
  "forest path": {
    ko: "숲길",
    colors: ["#b8d8a9", "#6d9a72", "#d9b879"],
    motif: "mossy path, sunbeams, drifting leaves"
  },
  "girl reading a book": {
    ko: "책 읽는 소녀",
    colors: ["#f5b7b1", "#f4d6a0", "#7d8fa3"],
    motif: "a quiet girl, open book, glowing afternoon light"
  },
  "small village": {
    ko: "작은 마을",
    colors: ["#f0c987", "#9dbb9d", "#b77865"],
    motif: "tiled roofs, tiny lanes, distant hills"
  }
};

let activePreset = "cozy bookstore";
const generatedImages = [];

function buildPrompt() {
  const userPrompt = promptInput.value.trim() || "평화로운 오후의 풍경";
  const detail = presetDetails[activePreset];
  return `${userPrompt}, ${activePreset}, ${detail.motif}, ${visualStyle}`;
}

function setStatus(message) {
  statusText.textContent = message;
}

function drawWatercolorScene(prompt, preset) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 900;
  const ctx = canvas.getContext("2d");
  const details = presetDetails[preset];
  const [light, mid, dark] = details.colors;

  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, light);
  gradient.addColorStop(0.52, mid);
  gradient.addColorStop(1, dark);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.globalAlpha = 0.24;
  for (let i = 0; i < 70; i += 1) {
    ctx.beginPath();
    ctx.fillStyle = i % 2 ? "#fff8e8" : "#3f5449";
    ctx.ellipse(
      Math.random() * canvas.width,
      Math.random() * canvas.height,
      40 + Math.random() * 180,
      18 + Math.random() * 90,
      Math.random() * Math.PI,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  ctx.globalAlpha = 0.92;
  ctx.fillStyle = "rgba(255, 244, 217, 0.5)";
  ctx.beginPath();
  ctx.arc(970, 165, 95, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 0.44;
  for (let layer = 0; layer < 4; layer += 1) {
    ctx.beginPath();
    ctx.moveTo(0, 560 + layer * 42);
    for (let x = 0; x <= canvas.width; x += 80) {
      ctx.lineTo(x, 500 + layer * 42 + Math.sin(x * 0.015 + layer) * 36);
    }
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fillStyle = layer % 2 ? dark : mid;
    ctx.fill();
  }

  drawPresetMotif(ctx, preset, canvas.width, canvas.height);

  ctx.globalAlpha = 0.88;
  ctx.fillStyle = "rgba(255, 250, 238, 0.82)";
  roundRect(ctx, 80, 665, 1040, 150, 34);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#3b2b24";
  ctx.font = "bold 42px system-ui, sans-serif";
  ctx.fillText(details.ko, 120, 730);
  ctx.font = "30px system-ui, sans-serif";
  wrapText(ctx, prompt, 120, 775, 960, 38);

  return canvas.toDataURL("image/png");
}

function drawPresetMotif(ctx, preset, width, height) {
  ctx.globalAlpha = 0.72;
  ctx.lineWidth = 10;
  ctx.strokeStyle = "rgba(62, 42, 34, 0.45)";
  ctx.fillStyle = "rgba(255, 246, 226, 0.52)";

  if (preset === "cozy bookstore") {
    for (let i = 0; i < 6; i += 1) {
      roundRect(ctx, 145 + i * 145, 260, 88, 330, 16);
      ctx.fill();
      ctx.stroke();
    }
  } else if (preset === "quiet café") {
    roundRect(ctx, 250, 250, 700, 280, 32);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(560, 520, 95, 0, Math.PI * 2);
    ctx.stroke();
  } else if (preset === "rainy street") {
    for (let i = 0; i < 18; i += 1) {
      ctx.beginPath();
      ctx.moveTo(130 + i * 60, 95);
      ctx.lineTo(70 + i * 60, 680);
      ctx.stroke();
    }
  } else if (preset === "forest path") {
    for (let i = 0; i < 7; i += 1) {
      ctx.beginPath();
      ctx.moveTo(130 + i * 155, 650);
      ctx.lineTo(160 + i * 135, 210);
      ctx.stroke();
    }
  } else if (preset === "girl reading a book") {
    ctx.beginPath();
    ctx.arc(width / 2, 325, 82, 0, Math.PI * 2);
    ctx.fill();
    roundRect(ctx, 455, 420, 290, 135, 22);
    ctx.stroke();
  } else {
    for (let i = 0; i < 6; i += 1) {
      ctx.beginPath();
      ctx.moveTo(135 + i * 160, 450);
      ctx.lineTo(210 + i * 160, 350);
      ctx.lineTo(285 + i * 160, 450);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";

  words.forEach((word) => {
    const testLine = `${line}${word} `;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = `${word} `;
      y += lineHeight;
    } else {
      line = testLine;
    }
  });

  ctx.fillText(line, x, y);
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  })[character]);
}

function renderGallery() {
  if (!generatedImages.length) {
    gallery.innerHTML = '<div class="empty-state">아직 생성된 이미지가 없습니다. 프롬프트를 입력하고 생성 버튼을 눌러보세요.</div>';
    return;
  }

  gallery.innerHTML = generatedImages
    .map(
      (image, index) => `
        <article class="image-card">
          <img src="${image.url}" alt="${escapeHTML(image.presetKo)} 스타일로 생성된 수채화 이미지" />
          <div class="image-card-content">
            <h3>${escapeHTML(image.presetKo)}</h3>
            <p>${escapeHTML(image.shortPrompt)}</p>
            <a class="download-button" href="${image.url}" download="watercolor-anime-${index + 1}.png">이미지 다운로드</a>
          </div>
        </article>
      `
    )
    .join("");
}

function generateImage() {
  const prompt = buildPrompt();
  const imageUrl = drawWatercolorScene(prompt, activePreset);
  generatedImages.unshift({
    url: imageUrl,
    presetKo: presetDetails[activePreset].ko,
    shortPrompt: prompt.length > 120 ? `${prompt.slice(0, 120)}...` : prompt
  });
  renderGallery();
  setStatus("이미지가 갤러리에 추가되었습니다.");
}

presetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activePreset = button.dataset.preset;
    presetButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    setStatus(`${button.textContent} 프리셋이 선택되었습니다.`);
  });
});

generateBtn.addEventListener("click", generateImage);

copyBtn.addEventListener("click", async () => {
  const prompt = buildPrompt();

  if (navigator.clipboard) {
    await navigator.clipboard.writeText(prompt);
  } else {
    const helper = document.createElement("textarea");
    helper.value = prompt;
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }

  setStatus("프롬프트가 클립보드에 복사되었습니다.");
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️ 라이트 모드" : "🌙 다크 모드";
});

renderGallery();
