// 🌸 Music Quiz Game (เวอร์ชันแก้ครบ + กันรวนเพลงที่ 6 ขึ้นไป)

let currentSongIndex = 0;
let score = 20;
let usedHints = 0;
let timerInterval;
let countdownTimeout;
let isAnswering = false;

const songs = [
  { title: "สิ่งสำคัญ", correct: "สิ่งสำคัญ", wrong: ["สิ่งของ", "ความทรงจำ", "เหตุผล"], hints: ["เพลงรักที่พูดถึงคนสำคัญ", "“เทให้ทั้งหัวใจ”"] },
  { title: "Unfriend", correct: "Unfriend", wrong: ["Block", "Delete", "Leave"], hints: ["ลบใครบางคนออกจากชีวิต", "“Un…ในโซเชียล”"] },
  { title: "ที่คั่นหนังสือ", correct: "ที่คั่นหนังสือ", wrong: ["สมุด", "ปากกา", "หัวใจเก่า"], hints: ["เปรียบตัวเองเป็นของชั่วคราว", "“ระหว่างความรักกับการลืม”"] },
  { title: "พูดเหมือนจำทำเหมือนเดิม", correct: "พูดเหมือนจำทำเหมือนเดิม", wrong: ["พูดไม่คิด", "จำได้ไหม", "ทำไมต้องเธอ"], hints: ["พูดว่าจะเปลี่ยนแต่ไม่เปลี่ยน", "feat. วีไวโอเล็ท"] },
  { title: "หน้าหนาวที่แล้ว", correct: "หน้าหนาวที่แล้ว", wrong: ["หน้าฝนนี้", "ฤดูที่ฉันเหงา", "หน้าร้อนที่ผ่านมา"], hints: ["เพลงเหงาเกี่ยวกับฤดูหนาว", "“ฤดูหนาวที่ไม่เหมือนเดิม”"] },
  { title: "กุหลาบ", correct: "กุหลาบ", wrong: ["ดอกไม้", "รักแรก", "ของขวัญ"], hints: ["มีหนามแต่ยังอยากจับไว้", "feat. แร็ปเปอร์"] },
  { title: "ความทรงจำ", correct: "ความทรงจำ", wrong: ["ยังคงคิดถึง", "เรื่องราวเก่า", "ลืมเธอไม่ได้"], hints: ["อดีตที่ลืมไม่ลง", "“สิ่งที่ยังอยู่ในใจ”"] },
  { title: "ติดฝน", correct: "ติดฝน", wrong: ["ฝนตกในใจ", "ร่มคันเก่า", "ฝนนี้ที่รอคอย"], hints: ["ร้อง 3 คน", "“ไม่อยากกลับ”"] },
  { title: "Sorry", correct: "Sorry", wrong: ["Excuse Me", "I’m Fine", "Don’t Cry"], hints: ["เพลงขอโทษ", "“ความรู้สึกเสียใจ”"] },
  { title: "เพลงรัก", correct: "เพลงรัก", wrong: ["รักแรก", "รักของเรา", "เพลงสุดท้าย"], hints: ["รักตรงไปตรงมา", "“เพลงนี้คือเรื่องของเรา”"] },
];

// -------------------------------
// 🔹 แสดงหน้า
function showPage(pageId) {
  document.querySelectorAll(".container > div").forEach(div => div.classList.add("hidden"));
  document.getElementById(pageId).classList.remove("hidden");
}

// 🧍‍♂️ ใส่ชื่อ -> หน้ากติกา
function startGame() {
  const name = document.getElementById("playerName").value.trim();
  if (!name) return alert("กรุณาใส่ชื่อก่อนเริ่มเกม!");
  localStorage.setItem("playerName", name);
  showPage("rulesPage");
}

// 📜 หน้ากติกา -> เข้าเกม
function goToGame() {
  showPage("gamePage");
  initGame();
}

// 🎮 เริ่มเกม
function initGame() {
  currentSongIndex = 0;
  score = 20;
  updateStatusBar();
  nextSong();
}

// ⏭ เพลงถัดไป
function nextSong() {
  if (currentSongIndex >= songs.length) return showResult();

  const song = songs[currentSongIndex];
  usedHints = 0;
  isAnswering = true;

  document.getElementById("songTitle").textContent = `เพลงที่ ${currentSongIndex + 1}: เดาชื่อเพลง`;
  document.getElementById("songStatus").textContent = "🎧 เพลงกำลังเล่น...";
  document.getElementById("hintText").textContent = "";
  document.getElementById("nextBtn").classList.add("hidden");

  const choices = [song.correct, ...song.wrong].sort(() => Math.random() - 0.5);
  const choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";
  choices.forEach(c => {
    const btn = document.createElement("button");
    btn.textContent = c;
    btn.onclick = () => checkAnswer(c);
    choicesDiv.appendChild(btn);
  });

  // 🎵 จำลองเพลง 15 วิ + 5 วิตอบ
  clearTimeout(countdownTimeout);
  countdownTimeout = setTimeout(() => {
    document.getElementById("songStatus").textContent = "⏰ เวลาตอบ 5 วินาที!";
    startAnswerTimer();
  }, 30000);
}

// ⏳ จับเวลา 5 วิ ตอบ
function startAnswerTimer() {
  let timeLeft = 5;
  const timer = document.getElementById("timer");
  clearInterval(timerInterval);
  timer.textContent = `เวลาที่เหลือ: ${timeLeft}`;
  timerInterval = setInterval(() => {
    timeLeft--;
    timer.textContent = `เวลาที่เหลือ: ${timeLeft}`;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (isAnswering) checkAnswer(null);
    }
  }, 1000);
}

// ✅ ตรวจคำตอบ
function checkAnswer(choice) {
  isAnswering = false;
  clearInterval(timerInterval);
  clearTimeout(countdownTimeout);
  const song = songs[currentSongIndex];
  const hintPenalty = usedHints;

  if (choice === song.correct) {
    const points = 3 - hintPenalty;
    score += points;
    alert(`✅ ถูกต้อง! +${points} คะแนน`);
  } else {
    score -= 3;
    alert(`❌ ผิดหรือหมดเวลา! -3 คะแนน`);
  }

  currentSongIndex++;
  updateStatusBar();
  document.getElementById("nextBtn").classList.remove("hidden");
}

// 💡 ใช้คำใบ้
function useHint() {
  if (!isAnswering) return; // ป้องกันใช้หลังตอบแล้ว
  const song = songs[currentSongIndex];
  if (usedHints >= 2) return alert("ใช้คำใบ้ครบแล้ว!");
  score -= 1;
  document.getElementById("hintText").textContent = song.hints[usedHints];
  usedHints++;
  updateStatusBar();
}

// 📊 อัปเดตสถานะ
function updateStatusBar() {
  document.getElementById("displayPlayer").textContent = `👤 ${localStorage.getItem("playerName")}`;
  document.getElementById("displayScore").textContent = `⭐ คะแนน: ${score}`;
}

// 🏁 สรุปผล
function showResult() {
  showPage("resultPage");
  const name = localStorage.getItem("playerName");
  document.getElementById("finalScore").textContent = `ผู้เล่น ${name} ได้คะแนนรวมทั้งหมด: ${score} คะแนน 🎉`;
}