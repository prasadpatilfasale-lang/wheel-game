let coins = 100;
let wheel = document.getElementById("wheel");
let currentRotation = 0;
let adminUnlocked = false;

// OPEN ADMIN
function openAdmin() {
  let pass = document.getElementById("adminPass").value;
  if (pass === "1234") {   // 👈 PASSWORD (change kar sakte ho)
    document.getElementById("adminPanel").style.display = "block";
    adminUnlocked = true;
  } else {
    alert("Wrong password");
  }
}

function spin() {
  if (!adminUnlocked) {
    alert("Admin result not set");
    return;
  }

  let userBet = document.getElementById("userBet").value;
  let adminResult = document.getElementById("adminResult").value;

  let anglePerPart = 360 / 10; // 36°
  let finalAngle =
    (360 * 5) + (adminResult * anglePerPart);

  currentRotation += finalAngle;
  wheel.style.transform = `rotate(${currentRotation}deg)`;

  setTimeout(() => {
    if (userBet == adminResult) {
      coins += 50;
      document.getElementById("result").innerText =
        "🎉 WIN! Result: " + adminResult;
    } else {
      coins -= 10;
      document.getElementById("result").innerText =
        "❌ LOSE! Result: " + adminResult;
    }
    document.getElementById("coins").innerText = coins;
  }, 3000);
}
