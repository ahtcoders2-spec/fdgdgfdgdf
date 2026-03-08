function showToast(message, type) {
  Toastify({
    text: message,
    duration: 3000,
    gravity: "top",
    position: "right",
    backgroundColor: type === "error" 
      ? "linear-gradient(to right, #ff416c, #ff4b2b)" 
      : "linear-gradient(to right, #00b09b, #96c93d)",
    stopOnFocus: true,
  }).showToast();
}


function updateCurrentDate() {
  const now = new Date();
  document.getElementById("currentDate").innerText = now.toString();
}

setInterval(updateCurrentDate, 1000);
updateCurrentDate();

function getToday() {
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const today = new Date();
  document.getElementById("output").innerText =
    "Today is " + days[today.getDay()];
    
  showToast("Day fetched successfully!", "success");

}

function calculateDays() {
  const birthInput = document.getElementById("birthDate").value;

  if (!birthInput) {
    alert("Please select your birth date!");
    return;
  }

  const birthDate = new Date(birthInput);
  const today = new Date();

  const diffTime = today - birthDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24 ));
console.log(Math.floor(diffDays / 365) )
  document.getElementById("output").innerText =
    diffDays + " days have passed since your birth.";
}

function nextBirthday() {
  const birthInput = document.getElementById("birthDate").value;

  if (!birthInput) {
    alert("Please select your birth date!");
    return;
  }

  const birthDate = new Date(birthInput);
  const today = new Date();

  let nextBirthday = new Date(
    today.getFullYear(),
    birthDate.getMonth(),
    birthDate.getDate()
  );

  if (nextBirthday < today) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }

  const diffTime = nextBirthday - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  document.getElementById("output").innerText =
    "Your next birthday is in " + diffDays + " days 🎉";
}

function greetUser() {
  const now = new Date();
  const hour = now.getHours(); // 0 - 23

  let message = "";

  if (hour < 12) {
    message = "🌅 Good Morning!";
  } 
  else if (hour < 17) {
    message = "☀ Good Afternoon!";
  } 
  else if (hour < 20) {
    message = "🌇 Good Evening!";
  } 
  else {
    message = "🌙 Good Night!";
  }

  document.getElementById("output").innerText =
    message + " Have a wonderful day 😊";
}

function tellTime() {
  const now = new Date();
  document.getElementById("output").innerText =
    "Current Time: " + now.toLocaleTimeString();
}

function calculateAgeFull() {
  const birthInput = document.getElementById("birthDate").value;

  if (!birthInput) {
    alert("Please select your birth date!");
    return;
  }

  const birthDate = new Date(birthInput);
  const now = new Date();

  const diff = now - birthDate;

  const milliseconds = diff;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const years = Math.floor(days / 365);

  document.getElementById("output").innerHTML = `
    <div class="space-y-2">
      <p>👶 Years: <b>${years}</b></p>
      <p>📅 Days: <b>${days}</b></p>
      <p>⏰ Hours: <b>${hours}</b></p>
      <p>⏳ Minutes: <b>${minutes}</b></p>
      <p>🕒 Seconds: <b>${seconds}</b></p>
      <p>⚡ Milliseconds: <b>${milliseconds}</b></p>
    </div>
  `;
}




