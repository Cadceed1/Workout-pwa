const workouts = {
  push: [
    { name: "Bench Press", img: "https://i.imgur.com/6Z8YQ4F.png" },
    { name: "Shoulder Press", img: "https://i.imgur.com/xZJZ0Qz.png" },
    { name: "Triceps Dips", img: "https://i.imgur.com/8G3Z5ZB.png" }
  ],
  pull: [
    { name: "Pull Ups", img: "https://i.imgur.com/r6FJHqP.png" },
    { name: "Barbell Rows", img: "https://i.imgur.com/TZkR6ZJ.png" }
  ],
  legs: [
    { name: "Squats", img: "https://i.imgur.com/6ZpKqkD.png" },
    { name: "Leg Press", img: "https://i.imgur.com/JcWwQxU.png" }
  ]
};

function showWorkout(type) {
  const saved = JSON.parse(localStorage.getItem(type)) || [];
  const container = document.getElementById("workouts");

  container.innerHTML = `
    <div class="workout">
      <h2>${type.toUpperCase()} DAY</h2>
      ${workouts[type].map((ex, i) => `
        <div class="exercise">
          <input type="checkbox"
            ${saved.includes(i) ? "checked" : ""}
            onchange="saveProgress('${type}', ${i})">
          <img src="${ex.img}">
          ${ex.name}
        </div>
      `).join("")}
    </div>
  `;
}

function saveProgress(type, index) {
  let data = JSON.parse(localStorage.getItem(type)) || [];
  data.includes(index) ? data = data.filter(i => i !== index) : data.push(index);
  localStorage.setItem(type, JSON.stringify(data));
}

// 🔊 Sound generator
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function beep(duration = 200, frequency = 600) {
  const oscillator = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  oscillator.connect(gain);
  gain.connect(audioCtx.destination);

  oscillator.frequency.value = frequency;
  oscillator.start();

  gain.gain.exponentialRampToValueAtTime(
    0.00001,
    audioCtx.currentTime + duration / 1000
  );

  oscillator.stop(audioCtx.currentTime + duration / 1000);
}

// ⏱ Timer
let interval;

function startTimer() {
  let time = parseInt(document.getElementById("restInput").value);
  if (isNaN(time) || time <= 0) return;

  clearInterval(interval);
  document.getElementById("timer").innerText = time;

  // ▶️ Start sound
  beep(300, 800);

  interval = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = time;

    // 🔟 Last 10 seconds countdown sound
    if (time <= 10 && time > 0) {
      beep(150, 500);
    }

    if (time === 0) {
      clearInterval(interval);
      beep(600, 300); // finished sound
      alert("Rest finished 💪");
    }
  }, 1000);
}

function goHome() {
  document.getElementById("workouts").innerHTML =
    "<p>Select a workout day 👆</p>";
}
