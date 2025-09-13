const songs = [
  { title: "GO!!", cover: "assets/rain.png", file: "assets/rainylofi.mp3" },
  { title: "WHAT YOU WANT", cover: "assets/sakura.png", file: "assets/sakura.mp3" },
  { title: "FASION", cover: "assets/night.png", file: "assets/night.mp3" }
];

const audio = document.getElementById('audio');
const coverEl = document.getElementById('cover');
const titleEl = document.getElementById('title');
const playBtn = document.getElementById('play');
const playIcon = document.getElementById('playIcon');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progressBar = document.getElementById('progressBar');
const progress = document.getElementById('progress');
const thumb = document.getElementById('thumb');
const currentEl = document.getElementById('current');
const durationEl = document.getElementById('duration');

let currentIndex = 0;

function loadSong(index) {
  const song = songs[index];
  titleEl.textContent = song.title;
  coverEl.src = song.cover;
  audio.src = song.file;
  // Reset progress UI
  progress.style.width = '0%';
  thumb.style.left = '0%';
  currentEl.textContent = '0:00';
  durationEl.textContent = '0:00';
}

// play / pause toggle
function togglePlay() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
  updatePlayIcon();
}

function updatePlayIcon() {
  if (audio.paused) {
    playIcon.src = 'assets/playbtn.png';
  } else {
    playIcon.src = 'assets/pause.png';
  }
}

// Prev / Next
prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  audio.play();
});
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  audio.play();
});

playBtn.addEventListener('click', () => togglePlay());

// Update progress as audio plays
audio.addEventListener('timeupdate', (e) => {
  const { currentTime, duration } = e.srcElement;
  if (!isNaN(duration) && duration > 0) {
    const percent = (currentTime / duration) * 100;
    progress.style.width = percent + "%";
    thumb.style.left = percent + "%";
    currentEl.textContent = formatTime(currentTime);
    durationEl.textContent = formatTime(duration);
  }
});

// click on progress bar to seek
progressBar.addEventListener('click', (e) => {
  const rect = progressBar.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const ratio = clickX / rect.width;
  if (!isNaN(audio.duration)) {
    audio.currentTime = ratio * audio.duration;
  }
});

// when metadata loaded, update duration
audio.addEventListener('loadedmetadata', () => {
  if (!isNaN(audio.duration)) {
    durationEl.textContent = formatTime(audio.duration);
  }
});

// when track ends, go to next
audio.addEventListener('ended', () => {
  nextBtn.click();
});

// helper para formato mm:ss
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

// inicializar
loadSong(currentIndex);
updatePlayIcon();
