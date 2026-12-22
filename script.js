// HTML elemanlarını seçiyoruz
const playerNameInput = document.getElementById("playerName");
const categorySelect = document.getElementById("categorySelect");
const startBtn = document.getElementById("startBtn");
const emojiDisplay = document.getElementById("emojiDisplay");
const answerInput = document.getElementById("answerInput");
const checkBtn = document.getElementById("checkBtn");
const message = document.getElementById("message");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const levelDisplay = document.getElementById("level");
const endScreen = document.getElementById("endScreen");
const finalPlayer = document.getElementById("finalPlayer");
const finalScore = document.getElementById("finalScore");
const finalText = document.getElementById("finalText");
const stats = document.getElementById("stats");
const restartBtn = document.getElementById("restartBtn");
const helpBtn = document.getElementById("helpBtn");
const helpBox = document.getElementById("helpBox");
const confettiCanvas = document.getElementById("confettiCanvas");
const ctx = confettiCanvas.getContext("2d");
const hintBtn = document.getElementById("hintBtn");
const highScoreDisplay = document.getElementById("highScore");
const countdownOverlay = document.getElementById("countdownOverlay");
const countdownText = document.getElementById("countdownText");
const activePlayerDisplay = document.getElementById("activePlayer");
const timeBar = document.getElementById("timeBar");

// Ses dosyaları
const correctSound = new Audio("correct.mp3");
const wrongSound = new Audio("wrong.mp3");
const tickSound = new Audio("tick.mp3");

// Canvas boyutunu ekrana göre ayarlar
function resizeCanvas() {
  confettiCanvas.width = confettiCanvas.offsetWidth;
  confettiCanvas.height = confettiCanvas.offsetHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Oyun değişkenleri
let score = 0;
let time = 90;
let timer = null;
let currentQuestion;
let usedQuestions = [];
let hintUsed = false;
let highScore = localStorage.getItem("highScore") || 0;

// İstatistik değişkenleri
let correctCount = 0;
let wrongCount = 0;
let hintCount = 0;

highScoreDisplay.textContent = highScore;

// Kategorilere göre soru havuzu
const questions = [
  // YEMEKLER
  { category: "yemekler", emoji: "🍚🍗", answer: "tavuklu pilav", difficulty: "Kolay" },
  { category: "yemekler", emoji: "🥣🍅🌿", answer: "domates çorbası", difficulty: "Orta" },
  { category: "yemekler", emoji: "🍫🥛", answer: "çikolatalı süt", difficulty: "Kolay" },
  { category: "yemekler", emoji: "💧🥟🧀", answer: "su böreği", difficulty: "Orta" },
  { category: "yemekler", emoji: "🍇🍰", answer: "üzümlü kek", difficulty: "Kolay" },
  { category: "yemekler", emoji: "🐟🍳🍋", answer: "hamsi tava", difficulty: "Orta" },
  { category: "yemekler", emoji: "🍅🌶️🍳🥖", answer: "menemen", difficulty: "Orta" },
  { category: "yemekler", emoji: "🍇🍃🍚🍋", answer: "yaprak sarma", difficulty: "Zor" },
  { category: "yemekler", emoji: "☕🧊", answer: "buzlu kahve", difficulty: "Kolay" },
  { category: "yemekler", emoji: "💧🍔", answer: "ıslak hamburger", difficulty: "Kolay" },
  { category: "yemekler", emoji: "🥒🥣🧄", answer: "cacık", difficulty: "Orta" },
  { category: "yemekler", emoji: "👑🍆🥩😋", answer: "hünkar beğendi", difficulty: "Zor" },
  { category: "yemekler", emoji: "🫘🍚", answer: "kuru pilav", difficulty: "Orta" },
  { category: "yemekler", emoji: "🥛🍚🔥", answer: "fırın sütlaç", difficulty: "Zor" },
  { category: "yemekler", emoji: "🥖🍅🧀", answer: "sandviç", difficulty: "Zor" },

  // DİZİLER / FİLMLER
  { category: "dizilerfilmler", emoji: "🦁👑", answer: "aslan kral", difficulty: "Kolay" },
  { category: "dizilerfilmler", emoji: "🚢🧊💔", answer: "titanik", alternatives: ["titanic"], difficulty: "Kolay" },
  { category: "dizilerfilmler", emoji: "🕷️🕸️🧒", answer: "örümcek adam", alternatives: ["orumcek adam", "spiderman", "spider man"], difficulty: "Kolay" },
  { category: "dizilerfilmler", emoji: "🦇🌑🤵", answer: "batman", difficulty: "Orta" },
  { category: "dizilerfilmler", emoji: "⚡👓🧙‍♂️", answer: "harry potter", alternatives: ["harri potter"], difficulty: "Kolay" },
  { category: "dizilerfilmler", emoji: "💍🌋🧝‍♂️", answer: "yüzüklerin efendisi", difficulty: "Orta" },
  { category: "dizilerfilmler", emoji: "⚔️🌌🚀", answer: "star wars", difficulty: "Orta" },
  { category: "dizilerfilmler", emoji: "🍫🏭🎩", answer: "charlie'nin çikolata fabrikası", alternatives: ["charlienin cikolata fabrikasi", "charlienin çikolata fabrikası"], difficulty: "Kolay" },
  { category: "dizilerfilmler", emoji: "👨‍🚀🔴", answer: "marslı", difficulty: "Zor" },
  {
    category: "dizilerfilmler",
    emoji: "🐰👱‍♀️🎩",
    answer: "alice harikalar diyarı",
    alternatives: ["alice harikalar diyari", "alice harikalar diyarında", "alice harikalar diyarinda"],
    difficulty: "Orta"
  },
  {
    category: "dizilerfilmler",
    emoji: "📄🖇️🏢",
    answer: "the office",
    alternatives: ["office"],
    difficulty: "Zor"
  },
  {
    category: "dizilerfilmler",
    emoji: "🪓🚪🏨👯‍♀️",
    answer: "cinnet",
    alternatives: ["the shining", "shining"],
    difficulty: "Orta"
  },
  { category: "dizilerfilmler", emoji: "🏫🔔🤣🐄", answer: "hababam sınıfı", difficulty: "Zor" },
  { category: "dizilerfilmler", emoji: "👑🏰💍👸🤴", answer: "muhteşem yüzyıl", difficulty: "Zor" },
  { category: "dizilerfilmler", emoji: "👨‍👦🏡🛤️🎥", answer: "babam ve oğlum", difficulty: "Zor" },

  // NESNELER
  { category: "nesneler", emoji: "📄🚽", answer: "tuvalet kağıdı", difficulty: "Kolay" },
  { category: "nesneler", emoji: "🚪🔔", answer: "kapı zili", difficulty: "Kolay" },
  { category: "nesneler", emoji: "🔥🚨", answer: "yangın alarmı", difficulty: "Kolay" },
  { category: "nesneler", emoji: "🧼👳🏾‍♂️", answer: "arap sabunu", difficulty: "Orta" },
  { category: "nesneler", emoji: "👕🧼🚿⚙️", answer: "çamaşır makinesi", difficulty: "Zor" },
  { category: "nesneler", emoji: "🕶️☀️", answer: "güneş gözlüğü", difficulty: "Orta" },
  { category: "nesneler", emoji: "🎒📚", answer: "okul çantası", difficulty: "Orta" },
  { category: "nesneler", emoji: "🔭🌌", answer: "teleskop", difficulty: "Kolay" },
  { category: "nesneler", emoji: "🔬🧬", answer: "mikroskop", difficulty: "Kolay" },
  { category: "nesneler", emoji: "🍽️🧼⚙️", answer: "bulaşık makinesi", difficulty: "Zor" },
  { category: "nesneler", emoji: "🌙💡", answer: "gece lambası", difficulty: "Orta" },
  { category: "nesneler", emoji: "🚁🎥", answer: "drone", difficulty: "Zor" },
  { category: "nesneler", emoji: "🧴✨🌸", answer: "parfüm", difficulty: "Zor" },
  { category: "nesneler", emoji: "⌚📱", answer: "akıllı saat", difficulty: "Orta" },
  { category: "nesneler", emoji: "🍷🌀🍾", answer: "tirbüşon", difficulty: "Zor" },

  // DEYİMLER
  { category: "deyimler", emoji: "📚🐛", answer: "kitap kurdu", difficulty: "Kolay" },
  { category: "deyimler", emoji: "💰👀", answer: "paragöz", difficulty: "Kolay" },
  { category: "deyimler", emoji: "🌲🪓", answer: "çam devirmek", difficulty: "Zor" },
  { category: "deyimler", emoji: "🧊🔥🧑‍🧑‍🧒‍🧒", answer: "buzları eritmek", difficulty: "Orta" },
  { category: "deyimler", emoji: "🪨🫀", answer: "taş kalpli", difficulty: "Kolay" },
  { category: "deyimler", emoji: "🥶💧", answer: "soğuk terler dökmek", difficulty: "Zor" },
  { category: "deyimler", emoji: "🌬️📍", answer: "püf noktası", difficulty: "Zor" },
  { category: "deyimler", emoji: "🏺😡🏇", answer: "küplere binmek", difficulty: "Orta" },
  { category: "deyimler", emoji: "👗🔥🏃", answer: "etekleri tutuşmak", difficulty: "Orta" },
  { category: "deyimler", emoji: "👂👥☕", answer: "kulak misafiri olmak", difficulty: "Orta" },
  { category: "deyimler", emoji: "👁️4️⃣👐", answer: "gözünü dört açmak", difficulty: "Kolay" },
  { category: "deyimler", emoji: "👄🍯💧", answer: "ağzından bal damlamak", difficulty: "Kolay" },
  { category: "deyimler", emoji: "🩸🦶😡", answer: "damarına basmak", difficulty: "Zor" },
  { category: "deyimler", emoji: "💧🧼🚫✋", answer: "suya sabuna dokunmamak", difficulty: "Orta" },
  { category: "deyimler", emoji: "🧠📏☁️", answer: "aklı bir karış havada", difficulty: "Zor" },

  // ŞARKILAR
  { category: "sarkilar", emoji: "🍅🌶️🍆", answer: "domates biber patlıcan", difficulty: "Kolay" },
  { category: "sarkilar", emoji: "🐑🐑", answer: "kuzu kuzu", difficulty: "Kolay" },
  { category: "sarkilar", emoji: "🫵👏🚫🫰", answer: "snap", difficulty: "Kolay" },
  { category: "sarkilar", emoji: "1️⃣6️⃣🌰🍬🪨🪨", answer: "bursanın ufak tefek taşları", difficulty: "Orta" },
  { category: "sarkilar", emoji: "🌊🏞️🚰⬆️", answer: "ordunun dereleri", difficulty: "Zor" },
  { category: "sarkilar", emoji: "🐦🐦🔈🪨", answer: "iki keklik", difficulty: "Orta" },
  { category: "sarkilar", emoji: "🐦🪙🔒", answer: "bülbülüm altın kafeste", difficulty: "Orta" },
  { category: "sarkilar", emoji: "👁️🐯🥊", answer: "eye of the tiger", alternatives: ["eye of tiger"], difficulty: "Orta" },
  { category: "sarkilar", emoji: "💃👑🪩", answer: "dancing queen", difficulty: "Zor" },
  { category: "sarkilar", emoji: "🖼️💧😢👓", answer: "resimdeki gözyaşları", difficulty: "Kolay" },
  { category: "sarkilar", emoji: "🌍⚽💃", answer: "waka waka", difficulty: "Orta" },
  { category: "sarkilar", emoji: "🚪🔴⬛🖌️", answer: "paint it black", alternatives: ["painted black"], difficulty: "Zor" },
  { category: "sarkilar", emoji: "🧱🔨🧑‍🎓🌈", answer: "another brick in the wall", difficulty: "Zor" },
  { category: "sarkilar", emoji: "👱‍♀️🎀🩷", answer: "barbie girl", difficulty: "Zor" },
  { category: "sarkilar", emoji: "🚗🔧🧑‍🔧", answer: "tamirci çırağı", difficulty: "Kolay" }
];

// Konfeti animasyonu
function launchConfetti() {
  const pieces = [];

  for (let i = 0; i < 80; i++) {
    pieces.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * 20,
      size: Math.random() * 10 + 5,
      speedY: Math.random() * 2 + 1.5,
      speedX: Math.random() * 3 - 1.5,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`
    });
  }

  let frame = 0;

  function animate() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    for (let piece of pieces) {
      ctx.fillStyle = piece.color;
      ctx.fillRect(piece.x, piece.y, piece.size, piece.size);

      piece.x += piece.speedX;
      piece.y += piece.speedY;
    }

    frame++;

    if (frame < 160) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  animate();
}

// Doğru cevap efekti
function flashCorrectEffect() {
  emojiDisplay.classList.remove("correct-flash");
  void emojiDisplay.offsetWidth;
  emojiDisplay.classList.add("correct-flash");

  setTimeout(function() {
    emojiDisplay.classList.remove("correct-flash");
  }, 900);
}

// Yanlış cevap efekti
function flashWrongEffect() {
  answerInput.classList.remove("wrong-shake");
  emojiDisplay.classList.remove("wrong-flash");
  message.classList.remove("wrong-message");

  void answerInput.offsetWidth;
  void emojiDisplay.offsetWidth;

  answerInput.classList.add("wrong-shake");
  emojiDisplay.classList.add("wrong-flash");
  message.classList.add("wrong-message");

  setTimeout(function() {
    answerInput.classList.remove("wrong-shake");
    emojiDisplay.classList.remove("wrong-flash");
  }, 600);
}

// Oyun bittiğinde final ekranını gösterir
function endGame() {
  clearInterval(timer);
  timer = null;

  tickSound.pause();
  tickSound.currentTime = 0;

  timeDisplay.classList.remove("time-warning");

  answerInput.disabled = true;
  checkBtn.disabled = true;
  hintBtn.disabled = true;
  startBtn.disabled = true;
  categorySelect.disabled = true;
  playerNameInput.disabled = true;

  endScreen.classList.remove("hidden");

  finalPlayer.textContent = "Oyuncu: " + playerNameInput.value.trim();
  finalScore.textContent = "Toplam Skor: " + score + " | Son Soru Seviyesi: " + levelDisplay.textContent;

  if (stats) {
    stats.textContent =
      "Doğru: " + correctCount +
      " | Yanlış: " + wrongCount +
      " | İpucu: " + hintCount;
  }

  if (score >= 100) {
    finalText.textContent = "Harika! Gerçek bir emoji ustasısın!";
  } else if (score >= 50) {
    finalText.textContent = "Güzel iş! Oldukça iyi performans gösterdin.";
  } else {
    finalText.textContent = "Fena değil! Biraz daha pratikle daha da iyi olabilirsin.";
  }
}

// Seçilen kategoriye göre rastgele soru getirir
function getRandomQuestion() {
  const selectedCategory = categorySelect.value;
  let filteredQuestions = [];

  if (selectedCategory === "hepsi") {
    filteredQuestions = questions;
  } else {
    filteredQuestions = questions.filter(function(question) {
      return question.category === selectedCategory;
    });
  }

  let availableQuestions = filteredQuestions.filter(function(q) {
    return !usedQuestions.includes(q);
  });

  if (availableQuestions.length === 0) {
    usedQuestions = [];
    availableQuestions = filteredQuestions;
  }

  const randomIndex = Math.floor(Math.random() * availableQuestions.length);
  currentQuestion = availableQuestions[randomIndex];

  usedQuestions.push(currentQuestion);

  emojiDisplay.textContent = currentQuestion.emoji;
  levelDisplay.textContent = currentQuestion.difficulty;

  message.textContent = "";
  message.classList.remove("correct-message");
  message.classList.remove("wrong-message");

  hintUsed = false;
  hintBtn.disabled = false;
}

// Başlangıç geri sayımı
function startCountdown(callback) {
  const steps = ["3", "2", "1", "Başla!"];
  let index = 0;

  countdownOverlay.classList.remove("hidden");
  countdownText.textContent = steps[index];

  const countdownInterval = setInterval(function() {
    index++;

    if (index < steps.length) {
      countdownText.style.animation = "none";
      void countdownText.offsetWidth;
      countdownText.style.animation = "countdownPop 0.8s ease";
      countdownText.textContent = steps[index];
    } else {
      clearInterval(countdownInterval);
      countdownOverlay.classList.add("hidden");
      callback();
    }
  }, 800);
}

// Oyunu başlatır
function startGame() {
  const playerName = playerNameInput.value.trim();

  if (playerName === "") {
    message.textContent = "Lütfen oyuncu adını gir.";
    return;
  }

  activePlayerDisplay.textContent = playerName;

  clearInterval(timer);

  score = 0;
  time = 90;
  usedQuestions = [];
  hintUsed = false;
  correctCount = 0;
  wrongCount = 0;
  hintCount = 0;

  tickSound.pause();
  tickSound.currentTime = 0;

  timeBar.style.width = "100%";
  timeBar.style.background = "linear-gradient(90deg, #66bb6a, #43a047)";

  timeDisplay.classList.remove("time-warning");
  timeDisplay.style.color = "";

  scoreDisplay.textContent = score;
  timeDisplay.textContent = time;
  levelDisplay.textContent = "-";
  message.textContent = "";

  if (stats) {
    stats.textContent = "";
  }

  endScreen.classList.add("hidden");

  answerInput.disabled = true;
  checkBtn.disabled = true;
  hintBtn.disabled = true;

  startBtn.disabled = false;
  categorySelect.disabled = false;
  playerNameInput.disabled = false;

  startCountdown(function() {
    message.textContent =
      "Hoş geldin " +
      playerNameInput.value.trim() +
      "! Oyun başladı, emojiyi tahmin et.";

    getRandomQuestion();

    timer = setInterval(function() {
      time--;

      if (time <= 0) {
        time = 0;
        timeDisplay.textContent = time;

        timeBar.style.width = "0%";
        timeBar.style.background = "linear-gradient(90deg, #ef5350, #c62828)";

        tickSound.pause();
        tickSound.currentTime = 0;

        emojiDisplay.textContent = "⏰";
        message.textContent = "Süre bitti!";
        endGame();
        return;
      }

      timeDisplay.textContent = time;

      const percent = (time / 90) * 100;
      timeBar.style.width = percent + "%";

      if (time > 60) {
        timeBar.style.background = "linear-gradient(90deg, #66bb6a, #43a047)";
      } else if (time > 30) {
        timeBar.style.background = "linear-gradient(90deg, #ffee58, #fbc02d)";
      } else if (time > 10) {
        timeBar.style.background = "linear-gradient(90deg, #ffb74d, #fb8c00)";
      } else {
        timeBar.style.background = "linear-gradient(90deg, #ef5350, #c62828)";
      }

      if (time <= 10) {
        timeDisplay.classList.add("time-warning");
        tickSound.currentTime = 0;
        tickSound.play();
      } else {
        timeDisplay.classList.remove("time-warning");
      }
    }, 1000);

    startBtn.disabled = true;
    categorySelect.disabled = true;
    playerNameInput.disabled = true;

    answerInput.disabled = false;
    checkBtn.disabled = false;
    hintBtn.disabled = false;
    answerInput.value = "";
    answerInput.focus();
  });
}

// İpucu gösterir ve 5 puan düşürür
function showHint() {
  if (!currentQuestion || time <= 0) return;

  if (hintUsed) {
    message.textContent = "Bu soru için ipucunu zaten kullandın.";
    return;
  }

  hintCount++;

  const answer = currentQuestion.answer;
  const words = answer.split(" ");

  let hintWords = words.map(function(word) {
    let hint = word[0];

    for (let i = 1; i < word.length; i++) {
      hint += "_";
    }

    return hint;
  });

  const hint = hintWords.join(" ");

  score -= 5;

  if (score < 0) {
    score = 0;
  }

  scoreDisplay.textContent = score;
  message.textContent = "İpucu: " + hint + " | 5 puan düştü.";

  hintUsed = true;
  hintBtn.disabled = true;
}

// Türkçe karakterleri sadeleştirir
function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/'/g, "")
    .replace(/`/g, "")
    .replace(/"/g, "")
    .replace(/\./g, "")
    .replace(/,/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Cevabı kontrol eder
function checkAnswer() {
  if (!currentQuestion || time <= 0) {
    return;
  }

  const userAnswer = normalizeText(answerInput.value);
  const correctAnswer = normalizeText(currentQuestion.answer);

  let isCorrect = userAnswer === correctAnswer;

  if (!isCorrect && currentQuestion.alternatives) {
    isCorrect = currentQuestion.alternatives.some(function(alt) {
      return normalizeText(alt) === userAnswer;
    });
  }

  if (userAnswer === "") {
    message.textContent = "Lütfen bir cevap yaz.";
    return;
  }

  if (isCorrect) {
    correctCount++;

    score += 10;
    scoreDisplay.textContent = score;

    scoreDisplay.classList.remove("score-pop");
    void scoreDisplay.offsetWidth;
    scoreDisplay.classList.add("score-pop");

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore);
      highScoreDisplay.textContent = highScore;
    }

    correctSound.currentTime = 0;
    correctSound.play();

    message.textContent = "Doğru cevap!";
    message.classList.remove("correct-message");
    void message.offsetWidth;
    message.classList.add("correct-message");

    flashCorrectEffect();
    launchConfetti();

    setTimeout(function() {
      getRandomQuestion();
    }, 1800);
  } else {
    wrongCount++;

    score -= 5;

    if (score < 0) {
      score = 0;
    }

    wrongSound.currentTime = 0;
    wrongSound.play();

    scoreDisplay.textContent = score;
    message.textContent = "Yanlış cevap! Doğrusu: " + currentQuestion.answer + " | 5 puan düştü.";
    flashWrongEffect();
  }

  answerInput.value = "";
  answerInput.focus();
}

// Buton olayları
startBtn.addEventListener("click", startGame);
checkBtn.addEventListener("click", checkAnswer);

answerInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter" || event.code === "Enter" || event.code === "NumpadEnter") {
    event.preventDefault();
    checkAnswer();
  }
});

playerNameInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter" || event.code === "Enter" || event.code === "NumpadEnter") {
    event.preventDefault();
    categorySelect.focus();
  }
});

categorySelect.addEventListener("keydown", function(event) {
  if (event.key === "Enter" || event.code === "Enter" || event.code === "NumpadEnter") {
    event.preventDefault();
    startGame();
  }
});

restartBtn.addEventListener("click", function() {
  startGame();
});

helpBtn.addEventListener("click", function() {
  helpBox.classList.toggle("hidden");
});

hintBtn.addEventListener("click", showHint);