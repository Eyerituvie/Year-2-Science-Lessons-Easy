const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
    showToast(`${item.textContent} selected`);
  });
});

const topicChips = document.querySelectorAll(".topic-chip");
const lessonCards = document.querySelectorAll(".lesson-card");

topicChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    topicChips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");

    const topic = chip.dataset.topic;
    lessonCards.forEach((card) => {
      card.style.display = topic === "all" || card.dataset.topic === topic ? "block" : "none";
    });
  });
});

document.getElementById("continueButton").addEventListener("click", () => {
  openVideo("plants");
});

document.getElementById("topicButton").addEventListener("click", () => {
  document.querySelector(".topic-strip").scrollIntoView({ behavior: "smooth", block: "center" });
});

document.getElementById("viewAll").addEventListener("click", () => {
  topicChips.forEach((item) => item.classList.remove("active"));
  document.querySelector('[data-topic="all"]').classList.add("active");
  lessonCards.forEach((card) => {
    card.style.display = "block";
  });
  showToast("Showing all lessons");
});

lessonCards.forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.addEventListener("click", () => {
    openVideo(card.dataset.topic);
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.click();
    }
  });
});

const videoData = {
  plants: {
    title: "How plants grow",
    label: "Plants",
    background: "linear-gradient(145deg, #edf2df, #b9c99f)",
    character: "plants",
    scenes: [
      "A seed rests in warm soil.",
      "Roots grow down to find water.",
      "A green shoot grows towards sunlight.",
      "Leaves help the plant make food!",
      "The plant grows taller and stronger."
    ]
  },
  animals: {
    title: "Animal habitats",
    label: "Animals",
    background: "linear-gradient(145deg, #dcefee, #bfcfa8)",
    character: "animals",
    scenes: [
      "Animals need a place to live.",
      "Ponds are homes for frogs and fish.",
      "Forests give animals shelter and food.",
      "Polar habitats are cold and snowy.",
      "Every habitat has what animals need."
    ]
  },
  materials: {
    title: "Materials all around us",
    label: "Materials",
    background: "linear-gradient(145deg, #eceaf5, #cfd1df)",
    character: "materials",
    scenes: [
      "Objects are made from materials.",
      "Wood comes from trees.",
      "Metal is strong and shiny.",
      "Fabric is soft and can bend.",
      "We choose materials for their properties."
    ]
  },
  space: {
    title: "A trip through space",
    label: "Space",
    background: "linear-gradient(145deg, #30395f, #6970a1)",
    character: "space",
    scenes: [
      "Earth is our home planet.",
      "The Moon travels around Earth.",
      "The Sun warms our planet.",
      "Eight planets move around the Sun.",
      "We can explore space with rockets!"
    ]
  }
};

const videoModal = document.getElementById("videoModal");
const videoStage = document.getElementById("videoStage");
const stageCharacter = document.getElementById("stageCharacter");
const stageCaption = document.getElementById("stageCaption");
const timelineFill = document.getElementById("timelineFill");
const videoTime = document.getElementById("videoTime");
const controlPlay = document.getElementById("controlPlay");
let videoTimer = null;
let videoPosition = 0;
let currentVideo = "plants";
const videoDuration = 20;

function renderVideoScene() {
  const data = videoData[currentVideo];
  const sceneIndex = Math.min(data.scenes.length - 1, Math.floor(videoPosition / 4));
  stageCaption.textContent = data.scenes[sceneIndex];
  stageCharacter.style.transform = `translateX(-50%) translateY(${videoPosition % 2 ? "-5px" : "0"}) scale(${0.94 + (videoPosition % 2) * 0.06})`;
}

function setVideoPlaying(isPlaying) {
  clearInterval(videoTimer);
  controlPlay.textContent = isPlaying ? "Ⅱ" : "▶";
  controlPlay.setAttribute("aria-label", isPlaying ? "Pause video" : "Play video");

  if (!isPlaying) return;
  videoTimer = setInterval(() => {
    videoPosition += 1;
    if (videoPosition > videoDuration) {
      clearInterval(videoTimer);
      videoPosition = videoDuration;
      controlPlay.textContent = "↻";
      controlPlay.setAttribute("aria-label", "Replay video");
    }
    timelineFill.style.width = `${(videoPosition / videoDuration) * 100}%`;
    videoTime.textContent = `0:${String(videoPosition).padStart(2, "0")} / 0:${videoDuration}`;
    renderVideoScene();
  }, 1000);
}

function openVideo(topic) {
  currentVideo = topic;
  const data = videoData[topic];
  videoPosition = 0;
  timelineFill.style.width = "0%";
  videoTime.textContent = "0:00 / 0:20";
  document.getElementById("videoTopicLabel").textContent = data.label;
  document.getElementById("videoTitle").textContent = data.title;
  const topicVideo = document.getElementById("topicVideo");
  topicVideo.src = `videos/${topic}.mp4`;
  topicVideo.load();
  topicVideo.play().catch(() => {});
  document.getElementById("videoDownload").href = `videos/${topic}.mp4`;
  document.getElementById("videoDownload").download = `${topic}.mp4`;
  videoStage.style.background = data.background;
  stageCharacter.style.background = topic === "plants" ? "#91a86e"
    : topic === "animals" ? "#aebd98"
    : topic === "materials" ? "#9e96c4"
    : "#b5a4cf";
  stageCharacter.className = `stage-character character-${topic}`;
  renderVideoScene();
  videoModal.hidden = false;
  setVideoPlaying(true);
  document.getElementById("videoClose").focus();
}

function closeVideo() {
  clearInterval(videoTimer);
  const topicVideo = document.getElementById("topicVideo");
  topicVideo.pause();
  videoModal.hidden = true;
  controlPlay.textContent = "▶";
}

document.querySelectorAll(".video-card").forEach((card) => {
  card.addEventListener("click", () => openVideo(card.dataset.video));
});

document.querySelectorAll(".lesson-card").forEach((card) => {
  card.addEventListener("dblclick", () => openVideo(card.dataset.topic));
});

document.getElementById("videoClose").addEventListener("click", closeVideo);
document.querySelector(".video-backdrop").addEventListener("click", closeVideo);

controlPlay.addEventListener("click", () => {
  if (videoPosition >= videoDuration) videoPosition = 0;
  const isPaused = controlPlay.textContent === "Ⅱ";
  setVideoPlaying(!isPaused);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !videoModal.hidden) closeVideo();
});