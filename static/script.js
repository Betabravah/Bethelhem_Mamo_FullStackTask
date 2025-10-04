document.addEventListener("DOMContentLoaded", async () => {
  const guestList = document.getElementById("guest-list");
  const errorMessage = document.getElementById("error-message");
  const loading = document.getElementById("loading");

  try {
    const response = await fetch("/api/guests");

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }

    const result = await response.json();

    if (result.status !== "success") {
      throw new Error("Invalid response structure");
    }

    loading.style.display = "none";

    result.data.forEach((guest) => {
      const li = document.createElement("li");
      li.textContent = guest.name;
      guestList.appendChild(li);
    });
  } catch (error) {
    loading.style.display = "none";
    errorMessage.textContent =
      "⚠️ Failed to load guests. Please try again later.";
    errorMessage.style.display = "block";
    console.error("Error fetching guests:", error);
  }
});

// 🎈 Fun balloons animation
function releaseBalloons() {
  const container = document.querySelector(".balloon-container");
  const colors = ["🎈", "🎉", "💖", "💙", "💛", "💚", "💜"];
  const balloonCount = 10; // how many balloons to release

  for (let i = 0; i < balloonCount; i++) {
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");
    balloon.textContent = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.left = Math.random() * 90 + "%";
    balloon.style.animationDelay = Math.random() * 0.5 + "s";
    balloon.style.fontSize = Math.random() * 1.2 + 1.5 + "rem";
    container.appendChild(balloon);

    // Remove balloon after animation ends (simulate pop)
    setTimeout(() => {
      balloon.remove();
    }, 4000);
  }
}
function releaseBalloons() {
  const wrapper = document.querySelector(".balloon-wrapper");
  const emojis = ["🎈", "🎉", "🎊", "💙", "💛", "💚", "💜"];
  const count = 15;

  for (let i = 0; i < count; i++) {
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");
    balloon.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    // 🌈 Scatter balloons horizontally
    balloon.style.left = Math.random() * 100 + "%";
    balloon.style.animationDelay = Math.random() * 1.5 + "s";
    balloon.style.fontSize = Math.random() * 1.5 + 1.2 + "rem";

    wrapper.appendChild(balloon);

    // Remove balloon after animation
    setTimeout(() => balloon.remove(), 8000);
  }
}

window.addEventListener("load", () => {
  releaseBalloons();
});
