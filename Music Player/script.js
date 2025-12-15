// Sample playlist data
const songs = [
  {
    title: "Summer Vibes",
    artist: "The Groove Band",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover:
      "https://placehold.co/300x300?text=Summer+Vibes+Album+Cover+with+Bright+Yellow+and+Orange+Sunset",
  },
  {
    title: "Midnight Dreams",
    artist: "Luna Eclipse",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover:
      "https://placehold.co/300x300?text=Midnight+Dreams+Album+Art+with+Dark+Blue+Starry+Night+Sky",
  },
  {
    title: "Electric Pulse",
    artist: "Neon Lights",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover:
      "https://placehold.co/300x300?text=Electric+Pulse+Cover+with+Vibrant+Neon+Purple+and+Pink+Lights",
  },
  {
    title: "Ocean Waves",
    artist: "Coastal Sounds",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    cover:
      "https://placehold.co/300x300?text=Ocean+Waves+Album+with+Turquoise+Blue+Sea+and+Sandy+Beach",
  },
  {
    title: "Urban Jungle",
    artist: "City Beats",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    cover:
      "https://placehold.co/300x300?text=Urban+Jungle+Cover+with+Gray+Cityscape+and+Skyscrapers",
  },
];

// DOM Elements
const audioPlayer = document.getElementById("audioPlayer");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");
const progressSlider = document.getElementById("progressSlider");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volumeSlider");
const volumeValue = document.getElementById("volumeValue");
const songTitle = document.getElementById("songTitle");
const artist = document.getElementById("artist");
const albumArt = document.getElementById("albumArt");
const playlist = document.getElementById("playlist");
const autoplayToggle = document.getElementById("autoplayToggle");
const musicPlayer = document.querySelector(".music-player");

// State
let currentSongIndex = 0;
let isPlaying = false;

// Initialize
function init() {
  loadSong(currentSongIndex);
  createPlaylist();

  // Set initial volume
  audioPlayer.volume = volumeSlider.value / 100;
}

// Load song
function loadSong(index) {
  currentSongIndex = index;
  const song = songs[index];

  songTitle.textContent = song.title;
  artist.textContent = song.artist;
  albumArt.src = song.cover;
  audioPlayer.src = song.src;

  updatePlaylistHighlight();
}

// Create playlist UI
function createPlaylist() {
  playlist.innerHTML = "";
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
            <span class="song-number">${index + 1}</span>
            <div class="song-details">
                <div class="song-name">${song.title}</div>
                <div class="song-artist">${song.artist}</div>
            </div>
        `;
    li.addEventListener("click", () => {
      loadSong(index);
      playSong();
    });
    playlist.appendChild(li);
  });
}

// Update playlist highlight
function updatePlaylistHighlight() {
  const items = playlist.querySelectorAll("li");
  items.forEach((item, index) => {
    if (index === currentSongIndex) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

// Play song
function playSong() {
  isPlaying = true;
  audioPlayer.play();
  playIcon.style.display = "none";
  pauseIcon.style.display = "block";
  musicPlayer.classList.add("playing");
}

// Pause song
function pauseSong() {
  isPlaying = false;
  audioPlayer.pause();
  playIcon.style.display = "block";
  pauseIcon.style.display = "none";
  musicPlayer.classList.remove("playing");
}

// Toggle play/pause
function togglePlay() {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
}

// Previous song
function prevSong() {
  currentSongIndex--;
  if (currentSongIndex < 0) {
    currentSongIndex = songs.length - 1;
  }
  loadSong(currentSongIndex);
  if (isPlaying) {
    playSong();
  }
}

// Next song
function nextSong() {
  currentSongIndex++;
  if (currentSongIndex >= songs.length) {
    currentSongIndex = 0;
  }
  loadSong(currentSongIndex);
  if (isPlaying) {
    playSong();
  }
}

// Update progress bar
function updateProgress() {
  const { currentTime, duration } = audioPlayer;

  if (duration) {
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
    progressSlider.value = progressPercent;

    // Update time displays
    currentTimeEl.textContent = formatTime(currentTime);
    durationEl.textContent = formatTime(duration);
  }
}

// Set progress
function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audioPlayer.duration;

  audioPlayer.currentTime = (clickX / width) * duration;
}

// Set progress from slider
function setProgressFromSlider() {
  const duration = audioPlayer.duration;
  audioPlayer.currentTime = (progressSlider.value / 100) * duration;
}

// Update volume
function updateVolume() {
  const volume = volumeSlider.value;
  audioPlayer.volume = volume / 100;
  volumeValue.textContent = `${volume}%`;
}

// Format time (seconds to mm:ss)
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
}

// Handle song end
function onSongEnd() {
  if (autoplayToggle.checked) {
    nextSong();
  } else {
    pauseSong();
    progressSlider.value = 0;
    progress.style.width = "0%";
    audioPlayer.currentTime = 0;
  }
}

// Event Listeners
playBtn.addEventListener("click", togglePlay);
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
audioPlayer.addEventListener("timeupdate", updateProgress);
progressSlider.addEventListener("input", setProgressFromSlider);
volumeSlider.addEventListener("input", updateVolume);
audioPlayer.addEventListener("ended", onSongEnd);

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  switch (e.code) {
    case "Space":
      e.preventDefault();
      togglePlay();
      break;
    case "ArrowLeft":
      e.preventDefault();
      prevSong();
      break;
    case "ArrowRight":
      e.preventDefault();
      nextSong();
      break;
  }
});

// Initialize the player
init();
