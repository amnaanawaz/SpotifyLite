(function () {
  "use strict";

  const STORAGE_LIKED_KEY = "soundwave_liked_tracks_v1";

  const audioEl = document.getElementById("audioEl");
  const playlistEl = document.getElementById("playlist");
  const trackCountEl = document.getElementById("trackCount");
  const likedCountEl = document.getElementById("likedCount");
  const searchInput = document.getElementById("searchInput");
  const tabBtns = document.querySelectorAll(".tab-btn");
  const audioUpload = document.getElementById("audioUpload");

  const trackCover = document.getElementById("trackCover");
  const trackTitle = document.getElementById("trackTitle");
  const trackArtist = document.getElementById("trackArtist");
  const trackAlbum = document.getElementById("trackAlbum");
  const ambientGlow = document.getElementById("ambientGlow");
  const sourceBadge = document.getElementById("sourceBadge");
  const visualizer = document.getElementById("visualizer");

  const likeBtn = document.getElementById("likeBtn");
  const seekBar = document.getElementById("seekBar");
  const currentTimeEl = document.getElementById("currentTime");
  const totalDurationEl = document.getElementById("totalDuration");

  const shuffleBtn = document.getElementById("shuffleBtn");
  const prevBtn = document.getElementById("prevBtn");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const playIcon = document.getElementById("playIcon");
  const pauseIcon = document.getElementById("pauseIcon");
  const nextBtn = document.getElementById("nextBtn");
  const repeatBtn = document.getElementById("repeatBtn");
  const repeatOneLabel = document.getElementById("repeatOneLabel");

  const muteBtn = document.getElementById("muteBtn");
  const volIcon = document.getElementById("volIcon");
  const muteIcon = document.getElementById("muteIcon");
  const volumeBar = document.getElementById("volumeBar");
  const volumeLabel = document.getElementById("volumeLabel");

  let tracks = [...(window.DEFAULT_TRACKS || [])];
  let likedIds = new Set(loadLiked());
  let currentIndex = 0;
  let isPlaying = false;
  let isShuffle = false;
  // repeatMode: "off" | "all" | "one"
  let repeatMode = "all";
  let activeFilter = "all";
  let searchQuery = "";
  let previousVolume = 0.75;

  // Web Audio Synth Engine (for built-in demo tracks when src is empty)
  let audioCtx = null;
  let masterGain = null;
  let synthTimer = null;
  let synthProgressTimer = null;
  let synthCurrentTime = 0;
  let synthStep = 0;
  let activeOscillators = [];

  function loadLiked() {
    try {
      const raw = localStorage.getItem(STORAGE_LIKED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveLiked() {
    try {
      localStorage.setItem(STORAGE_LIKED_KEY, JSON.stringify([...likedIds]));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return m + ":" + String(s).padStart(2, "0");
  }

  function getFilteredTracks() {
    const q = searchQuery.trim().toLowerCase();
    return tracks
      .map((track, idx) => ({ track, idx }))
      .filter(({ track }) => {
        if (activeFilter === "liked" && !likedIds.has(track.id)) return false;
        if (!q) return true;
        return (
          track.title.toLowerCase().includes(q) ||
          track.artist.toLowerCase().includes(q) ||
          (track.album || "").toLowerCase().includes(q)
        );
      });
  }

  function updateRangeFill(inputEl, color) {
    const min = parseFloat(inputEl.min) || 0;
    const max = parseFloat(inputEl.max) || 100;
    const val = parseFloat(inputEl.value) || 0;
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    inputEl.style.background = `linear-gradient(to right, ${color} ${pct}%, rgba(255,255,255,0.14) ${pct}%)`;
  }

  function renderPlaylist() {
    const filtered = getFilteredTracks();
    likedCountEl.textContent = likedIds.size;
    trackCountEl.textContent = `${filtered.length} ${filtered.length === 1 ? "track" : "tracks"}`;

    if (filtered.length === 0) {
      playlistEl.innerHTML = `<li class="empty-state">No tracks match your view.</li>`;
      return;
    }

    playlistEl.innerHTML = "";
    filtered.forEach(({ track, idx }) => {
      const li = document.createElement("li");
      li.className = "playlist-item" + (idx === currentIndex ? " active" : "");
      li.setAttribute("role", "button");
      li.setAttribute("tabindex", "0");

      const img = document.createElement("img");
      img.className = "playlist-thumb";
      img.src = track.cover;
      img.alt = track.title;

      const meta = document.createElement("div");
      meta.className = "playlist-meta";

      const title = document.createElement("div");
      title.className = "playlist-title";
      title.textContent = track.title;

      const artist = document.createElement("div");
      artist.className = "playlist-artist";
      artist.textContent = track.artist;

      meta.appendChild(title);
      meta.appendChild(artist);

      const dur = document.createElement("span");
      dur.className = "playlist-duration";
      dur.textContent = track.duration ? formatTime(track.duration) : "--:--";

      li.appendChild(img);
      li.appendChild(meta);
      li.appendChild(dur);

      const select = () => {
        if (currentIndex === idx) {
          togglePlayPause();
        } else {
          loadTrack(idx, true);
        }
      };

      li.addEventListener("click", select);
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      });

      playlistEl.appendChild(li);
    });
  }

  function ensureAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      audioCtx = new Ctx();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = parseFloat(volumeBar.value) * 0.25;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return true;
  }

  function stopSynth() {
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
    if (synthProgressTimer) {
      clearInterval(synthProgressTimer);
      synthProgressTimer = null;
    }
    activeOscillators.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (_) {}
    });
    activeOscillators = [];
  }

  function playSynthChord(freqs) {
    if (!audioCtx || !masterGain) return;
    const now = audioCtx.currentTime;
    freqs.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = i % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.28 / freqs.length, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 2.85);
      activeOscillators.push(osc);
    });
    // Prune ended oscillators periodically
    if (activeOscillators.length > 24) {
      activeOscillators = activeOscillators.slice(-16);
    }
  }

  function startSynth(track) {
    stopSynth();
    if (!ensureAudioContext()) return;
    const chords = track.chords || [[220, 261.63, 329.63]];
    const duration = track.duration || 45;

    const trigger = () => {
      playSynthChord(chords[synthStep % chords.length]);
      synthStep += 1;
    };

    trigger();
    synthTimer = setInterval(trigger, 2800);

    synthProgressTimer = setInterval(() => {
      synthCurrentTime += 0.2;
      if (synthCurrentTime >= duration) {
        handleTrackEnded();
        return;
      }
      updateProgressUI(synthCurrentTime, duration);
    }, 200);
  }

  function updateProgressUI(current, duration) {
    const pct = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
    seekBar.value = pct;
    currentTimeEl.textContent = formatTime(current);
    totalDurationEl.textContent = formatTime(duration);
    updateRangeFill(seekBar, "#10b981");
  }

  function updatePlayUI() {
    if (isPlaying) {
      playIcon.classList.add("hidden");
      pauseIcon.classList.remove("hidden");
      visualizer.classList.add("playing");
    } else {
      playIcon.classList.remove("hidden");
      pauseIcon.classList.add("hidden");
      visualizer.classList.remove("playing");
    }
  }

  function loadTrack(index, autoplay) {
    if (tracks.length === 0) return;
    currentIndex = (index + tracks.length) % tracks.length;
    const track = tracks[currentIndex];

    stopSynth();
    audioEl.pause();
    synthCurrentTime = 0;
    synthStep = 0;

    trackCover.src = track.cover;
    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;
    trackAlbum.textContent = track.album || "Single";
    ambientGlow.style.background = `radial-gradient(circle, ${track.glow || "rgba(16, 185, 129, 0.22)"}, transparent 70%)`;

    const hasFile = Boolean(track.src);
    sourceBadge.textContent = hasFile ? "Local Audio File" : "Built-in Synth Demo";

    likeBtn.classList.toggle("active", likedIds.has(track.id));
    updateProgressUI(0, track.duration || 0);

    if (hasFile) {
      audioEl.src = track.src;
      audioEl.load();
    } else {
      audioEl.removeAttribute("src");
    }

    renderPlaylist();

    if (autoplay) {
      playCurrent();
    } else {
      isPlaying = false;
      updatePlayUI();
    }
  }

  function playCurrent() {
    const track = tracks[currentIndex];
    if (!track) return;

    isPlaying = true;
    updatePlayUI();

    if (track.src) {
      audioEl.play().catch(() => {
        isPlaying = false;
        updatePlayUI();
      });
    } else {
      startSynth(track);
    }
  }

  function pauseCurrent() {
    const track = tracks[currentIndex];
    isPlaying = false;
    updatePlayUI();

    if (track && track.src) {
      audioEl.pause();
    } else {
      stopSynth();
    }
  }

  function togglePlayPause() {
    if (isPlaying) {
      pauseCurrent();
    } else {
      playCurrent();
    }
  }

  function pickNextIndex() {
    if (tracks.length <= 1) return currentIndex;
    if (isShuffle) {
      let next = currentIndex;
      while (next === currentIndex) {
        next = Math.floor(Math.random() * tracks.length);
      }
      return next;
    }
    return (currentIndex + 1) % tracks.length;
  }

  function handleTrackEnded() {
    if (repeatMode === "one") {
      loadTrack(currentIndex, true);
      return;
    }
    if (repeatMode === "off" && !isShuffle && currentIndex === tracks.length - 1) {
      pauseCurrent();
      synthCurrentTime = 0;
      if (audioEl.src) audioEl.currentTime = 0;
      updateProgressUI(0, tracks[currentIndex].duration || audioEl.duration || 0);
      return;
    }
    loadTrack(pickNextIndex(), true);
  }

  // Audio Element Listeners
  audioEl.addEventListener("loadedmetadata", () => {
    const track = tracks[currentIndex];
    if (track && track.src && Number.isFinite(audioEl.duration)) {
      track.duration = audioEl.duration;
      totalDurationEl.textContent = formatTime(audioEl.duration);
      renderPlaylist();
    }
  });

  audioEl.addEventListener("timeupdate", () => {
    if (tracks[currentIndex] && tracks[currentIndex].src) {
      updateProgressUI(audioEl.currentTime, audioEl.duration || tracks[currentIndex].duration || 0);
    }
  });

  audioEl.addEventListener("ended", handleTrackEnded);

  // UI Listeners
  playPauseBtn.addEventListener("click", togglePlayPause);

  prevBtn.addEventListener("click", () => {
    const track = tracks[currentIndex];
    const currentPos = track && track.src ? audioEl.currentTime : synthCurrentTime;
    if (currentPos > 3) {
      if (track.src) {
        audioEl.currentTime = 0;
      } else {
        synthCurrentTime = 0;
        updateProgressUI(0, track.duration || 0);
      }
      return;
    }
    loadTrack(currentIndex - 1, isPlaying);
  });

  nextBtn.addEventListener("click", () => {
    loadTrack(pickNextIndex(), isPlaying);
  });

  shuffleBtn.addEventListener("click", () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active", isShuffle);
  });

  repeatBtn.addEventListener("click", () => {
    if (repeatMode === "all") repeatMode = "one";
    else if (repeatMode === "one") repeatMode = "off";
    else repeatMode = "all";

    repeatBtn.classList.toggle("active", repeatMode !== "off");
    repeatOneLabel.classList.toggle("hidden", repeatMode !== "one");
    repeatBtn.title = `Repeat: ${repeatMode}`;
  });

  likeBtn.addEventListener("click", () => {
    const track = tracks[currentIndex];
    if (!track) return;
    if (likedIds.has(track.id)) likedIds.delete(track.id);
    else likedIds.add(track.id);
    likeBtn.classList.toggle("active", likedIds.has(track.id));
    saveLiked();
    renderPlaylist();
  });

  seekBar.addEventListener("input", () => {
    const track = tracks[currentIndex];
    if (!track) return;
    const duration = track.src ? (audioEl.duration || track.duration || 0) : (track.duration || 0);
    const target = (parseFloat(seekBar.value) / 100) * duration;
    if (track.src) {
      audioEl.currentTime = target;
    } else {
      synthCurrentTime = target;
    }
    updateProgressUI(target, duration);
  });

  function applyVolume(val) {
    const clamped = Math.max(0, Math.min(1, val));
    audioEl.volume = clamped;
    volumeBar.value = clamped;
    volumeLabel.textContent = Math.round(clamped * 100) + "%";
    if (masterGain) masterGain.gain.value = clamped * 0.25;
    const isMuted = clamped === 0;
    volIcon.classList.toggle("hidden", isMuted);
    muteIcon.classList.toggle("hidden", !isMuted);
    updateRangeFill(volumeBar, "#10b981");
  }

  volumeBar.addEventListener("input", () => {
    const val = parseFloat(volumeBar.value);
    if (val > 0) previousVolume = val;
    applyVolume(val);
  });

  muteBtn.addEventListener("click", () => {
    if (parseFloat(volumeBar.value) > 0) {
      previousVolume = parseFloat(volumeBar.value);
      applyVolume(0);
    } else {
      applyVolume(previousVolume || 0.75);
    }
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderPlaylist();
  });

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeFilter = btn.dataset.filter;
      renderPlaylist();
    });
  });

  audioUpload.addEventListener("change", (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const firstNewIndex = tracks.length;
    files.forEach((file, i) => {
      const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ");
      const coverNum = ((firstNewIndex + i) % 4) + 1;
      tracks.push({
        id: "local-" + Date.now() + "-" + i,
        title: cleanName,
        artist: "Local Audio",
        album: "Uploaded Files",
        duration: 0,
        cover: `assets/covers/cover-${coverNum}.svg`,
        glow: "rgba(14, 165, 233, 0.22)",
        src: URL.createObjectURL(file)
      });
    });
    audioUpload.value = "";
    loadTrack(firstNewIndex, true);
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.code === "Space") {
      e.preventDefault();
      togglePlayPause();
    } else if (e.code === "ArrowRight") {
      loadTrack(pickNextIndex(), isPlaying);
    } else if (e.code === "ArrowLeft") {
      loadTrack(currentIndex - 1, isPlaying);
    }
  });

  // Initialize
  repeatBtn.classList.add("active");
  applyVolume(0.75);
  loadTrack(0, false);
})();
