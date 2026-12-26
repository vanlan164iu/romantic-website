"use strict";

/* ==========================================================
   CHỈNH SỬA NỘI DUNG TẠI ĐÂY
   Giữ nguyên dấu nháy '...' và dấu phẩy ở cuối mỗi dòng.
   ========================================================== */
const CONFIG = {
  herName: "Lan", // tên người yêu
  introTitle: "Có những điều anh muốn nói với em...",
  messageLines: [
    "Anh không biết phải bắt đầu những lời này như thế nào, vì có những cảm xúc thật sự rất khó diễn tả thành lời.",
    "Chỉ biết rằng, từ khi có em, cuộc sống của anh đã trở nên đặc biệt hơn rất nhiều.",
    "Một tin nhắn nhỏ của em cũng đủ khiến anh vui, một nụ cười của em cũng có thể làm tan biến những mệt mỏi trong ngày.",
    "Anh trân trọng từng khoảnh khắc chúng ta bên nhau, dù là những điều bình dị và nhỏ bé nhất.",
    "Có thể anh không hoàn hảo, cũng chẳng phải lúc nào cũng biết cách thể hiện tình cảm, nhưng những gì anh dành cho em đều xuất phát từ trái tim.",
    "Cảm ơn em vì đã xuất hiện, vì đã khiến anh biết rằng có một người để thương, để nhớ và để mong chờ mỗi ngày là một điều hạnh phúc đến nhường nào.",
    "Và anh có một điều muốn nói với em, bằng tất cả sự chân thành của mình...",
  ],
  photos: [
    {
      src: "images/photo1.jpg",
      caption: "Ảnh bọn mình chụp khi ngồi ở công viên 🫶🏻🫰🏻",
    },
    {
      src: "images/photo2.jpg",
      caption: "Khoảnh khắc chúng mình cùng đi dạo Hồ Gươm 💕",
    },
    { src: "images/photo3.jpg", caption: "Buổi đi dạo ở Hàng Đậu 💗" },
  ],
  cards: [
    "Cảm ơn em vì đã xuất hiện trong cuộc đời anh, khiến những ngày bình thường trở nên vui vẻ và ý nghĩa hơn.",
    "Cảm ơn em vì đã luôn ở bên anh, cùng anh chia sẻ những niềm vui, nỗi buồn và cả những lúc chẳng biết nói gì.",
    "Anh luôn trân trọng những khoảnh khắc bình dị của chúng mình, bởi đôi khi chính những điều nhỏ bé ấy lại là hạnh phúc lớn nhất.",
    "Anh mong rằng chúng ta sẽ còn cùng nhau đi qua thật nhiều mùa, tạo thêm thật nhiều kỷ niệm và luôn nắm tay nhau trên chặng đường phía trước.",
  ],
  promise: [
    "Anh không hứa sẽ mang đến cho em một thế giới hoàn hảo, nhưng anh mong có thể cùng em tạo nên một thế giới nhỏ thật hạnh phúc của riêng hai chúng mình.",
    "Anh sẽ luôn cố gắng để trở thành một người đủ tốt, đủ chân thành và đủ yêu thương, cùng em đi qua những ngày vui vẻ lẫn những lúc khó khăn.",
    "Anh muốn được cùng em tạo nên thật nhiều kỷ niệm đẹp, cùng nhau trưởng thành, cùng sẻ chia mọi điều và viết tiếp câu chuyện tình yêu của chúng mình.",
    "Cảm ơn em vì đã xuất hiện, vì đã mang đến cho anh thật nhiều cảm xúc đẹp và trở thành một phần mà anh luôn muốn trân trọng trong cuộc sống này. 💕💕💕",
  ],
  question: "Em có đồng ý cùng anh viết tiếp câu chuyện tình yêu này không? 💗",
  answers: ["Em đồng ý ❤️", "Em đồng ý rất nhiều 💕"],
  finalMessage:
    "Anh yêu em! ❤️\nCảm ơn em vì đã đến bên anh và cùng anh tạo nên những kỷ niệm thật đẹp.\nAnh mong rằng dù thời gian có trôi qua, chúng ta vẫn sẽ luôn yêu thương, thấu hiểu, cùng nhau trưởng thành và nắm tay nhau đi qua thật nhiều mùa nữa.\nMong rằng sau này, khi nhìn lại, chúng ta vẫn có thể mỉm cười và tự hào vì đã chọn ở bên nhau. 💗",
  musicFile: "", // để trống = nhạc hộp có sẵn; hoặc ví dụ 'audio/nhac.mp3'
};

/* ===== Hàm hỗ trợ ===== */
const $ = (selector) => document.querySelector(selector);
const el = (tag, props) => Object.assign(document.createElement(tag), props);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

/* ===== Đổ nội dung ra trang ===== */
const texts = {
  to: `Gửi ${CONFIG.herName},`,
  introTitle: CONFIG.introTitle,
  messageTitle: `Dành riêng cho ${CONFIG.herName}`,
  question: CONFIG.question,
};
document.querySelectorAll("[data-text]").forEach((node) => {
  node.textContent = texts[node.dataset.text];
});

CONFIG.photos.forEach(({ src, caption }) => {
  const figure = el("figure", { className: "polaroid reveal" });
  figure.append(
    el("img", { src, alt: caption, width: 720, height: 720 }),
    el("figcaption", { textContent: caption }),
  );
  $("#album").append(figure);
});

const icons = ["🌸", "💗", "✨", "🧸"];
CONFIG.cards.forEach((text, i) => {
  const card = el("li", { textContent: text, className: "reveal" });
  card.dataset.icon = icons[i % icons.length];
  $("#cards").append(card);
});

CONFIG.promise.forEach((text, i) => {
  const line = el("p", { textContent: text });
  line.style.transitionDelay = `${i * 1.3}s`; // hiện lần lượt từng đoạn
  $("#promise").append(line);
});

CONFIG.answers.forEach((label, i) => {
  const button = el("button", {
    type: "button",
    className: i ? "btn alt" : "btn",
    textContent: label,
  });
  button.addEventListener("click", celebrate);
  $("#answers").append(button);
});

/* ===== Hiệu ứng khi cuộn ===== */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.2 },
);
document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));

/* ===== Hiệu ứng gõ chữ ===== */
async function typeMessage() {
  // Phần chữ chưa gõ được ẩn nhưng vẫn giữ chỗ, nên trang không bị giật
  const rows = CONFIG.messageLines.map((text) => {
    const typed = el("span");
    const ghost = el("span", {
      className: "ghost",
      textContent: text.normalize(),
    });
    const row = el("p");
    row.append(typed, ghost);
    $("#typing").append(row);
    return { typed, ghost };
  });

  for (const { typed, ghost } of rows) {
    const chars = Array.from(ghost.textContent);
    for (let i = reduceMotion ? chars.length : 1; i <= chars.length; i++) {
      typed.textContent = chars.slice(0, i).join("");
      ghost.textContent = chars.slice(i).join("");
      if (!reduceMotion) await sleep(55);
    }
    if (!reduceMotion) await sleep(350);
  }
  $(".hint").classList.add("show");
}

/* ===== Mở phong bì ===== */
$("#openBtn").addEventListener("click", async (event) => {
  event.currentTarget.disabled = true;
  $("#intro").classList.add("open");
  await sleep(reduceMotion ? 0 : 1900);
  $("#story").hidden = false;
  window.scrollTo(0, 0);
  $("#intro").classList.add("leave");
  await sleep(reduceMotion ? 0 : 800);
  $("#intro").hidden = true;
  typeMessage();
});

/* ===== Trái tim bay nhẹ ===== */
if (!reduceMotion) {
  for (let i = 0; i < 14; i++) {
    const heart = el("span", {
      textContent: ["❤\uFE0E", "♡", "✿", "✦"][i % 4],
    });
    heart.style.cssText =
      `left:${Math.random() * 94}%;font-size:${12 + Math.random() * 14}px;` +
      `animation-duration:${10 + Math.random() * 9}s;animation-delay:${Math.random() * 8}s`;
    $("#floating").append(heart);
  }
}

/* ===== Câu trả lời & pháo hoa trái tim ===== */
function celebrate() {
  $("#answers").hidden = true;
  $("#h-final").hidden = true;
  $("#yay").textContent = CONFIG.finalMessage;
  $("#yay").hidden = false;
  $("#final").classList.add("done");
  if (reduceMotion) return;
  for (let i = 0; i < 6; i++) setTimeout(burst, i * 450);
}

function burst() {
  const x = window.innerWidth * (0.15 + Math.random() * 0.7);
  const y = window.innerHeight * (0.15 + Math.random() * 0.5);
  for (let i = 0; i < 20; i++) {
    const heart = el("i", { textContent: ["❤️", "💗", "💕", "💖"][i % 4] });
    heart.style.cssText = `left:${x}px;top:${y}px`;
    $("#floating").append(heart);
    const angle = (i / 20) * Math.PI * 2;
    const distance = 70 + Math.random() * 90;
    heart.animate(
      [
        { transform: "translate(-50%, -50%) scale(.3)", opacity: 1 },
        {
          transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance + 60}px) scale(1.1)`,
          opacity: 0,
        },
      ],
      { duration: 1500, easing: "cubic-bezier(.15,.7,.4,1)", fill: "forwards" },
    ).onfinish = () => heart.remove();
  }
}

/* ===== Nhạc nền (chỉ phát khi bấm nút) ===== */
// Giai điệu hộp nhạc tạo bằng Web Audio: C – Am – F – G
const NOTES = [
  523, 659, 784, 659, 440, 523, 659, 523, 349, 440, 523, 440, 392, 494, 587,
  494,
];
const audio = CONFIG.musicFile ? new Audio(CONFIG.musicFile) : null;
if (audio) audio.loop = true;
let audioContext;
let timer;
let step = 0;
let playing = false;

function playNote() {
  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.frequency.value = NOTES[step++ % NOTES.length];
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 1.5);
}

$("#musicBtn").addEventListener("click", () => {
  playing = !playing;
  $("#musicBtn").textContent = playing ? "🔇 Tắt nhạc" : "🎵 Bật nhạc";
  if (audio) {
    if (!playing) return audio.pause();
    audio.play().catch(() => {
      playing = false;
      $("#musicBtn").textContent = "🎵 Bật nhạc";
    });
  } else if (playing) {
    // Cho phép iPhone phát tiếng kể cả khi đang gạt im lặng (iOS mới)
    if (navigator.audioSession) navigator.audioSession.type = "playback";
    audioContext =
      audioContext || new (window.AudioContext || window.webkitAudioContext)();
    audioContext.resume();
    playNote();
    timer = setInterval(playNote, 480);
  } else {
    clearInterval(timer);
  }
});
