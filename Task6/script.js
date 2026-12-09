let is24Hour = false;

function addZero(num) {
  if (num < 10) {
    return "0" + num;
  }
  return num;
}
function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let period = "AM";
  if (is24Hour === false) {
    if (hours >= 12) {
      period = "PM";
    }
    if (hours > 12) {
      hours = hours - 12;
    }
    if (hours === 0) {
      hours = 12;
    }

    document.getElementById("ampm").innerText = period;
    document.getElementById("ampm").style.display = "inline";
  }
  else {
    document.getElementById("ampm").style.display = "none";
  }
  document.getElementById("hours").innerText = addZero(hours);
  document.getElementById("minutes").innerText = addZero(minutes);
  document.getElementById("seconds").innerText = addZero(seconds);

  document.getElementById("date").innerText = now.toDateString();
}
function toggleFormat() {
  if (is24Hour === false) {
    is24Hour = true;
    document.getElementById("format-btn").innerText = "Switch to 12-Hour";
  }
  else {
    is24Hour = false;
    document.getElementById("format-btn").innerText = "Switch to 24-Hour";
  }
  updateClock();
}
updateClock();
setInterval(updateClock, 1000);
