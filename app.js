let time = 60;
let interval;

function startTimer() {
  time = 60;
  document.getElementById("timer").innerText = time;

  clearInterval(interval);
  interval = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = time;

    if (time === 0) {
      clearInterval(interval);
      alert("Rest finished 💪");
    }
  }, 1000);
}
