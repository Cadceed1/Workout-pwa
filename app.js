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

// Timer
let interval;
function startTimer() {
  let time = parseInt(document.getElementById("restInput").value);
  clearInterval(interval);
  document.getElementById("timer").innerText = time;

  interval = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = time;
    if (time <= 0) {
      clearInterval(interval);
      alert("Rest finished 💪");
    }
  }, 1000);
}
