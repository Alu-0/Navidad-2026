(() => {
    const audio = document.getElementById("backgroundMusic");
    const button = document.getElementById("musicButton");
    const progress = document.getElementById("musicProgress");
    const volume = document.getElementById("musicVolume");
    const time = document.getElementById("musicTime");
    const panel = document.getElementById("musicPanel");
    if (!audio || !button || !progress || !volume || !time) {
        console.error("Navidad: faltan controles del reproductor en index.html.");
        return;
    }
    audio.volume = Number(volume.value);
    const formatTime = value => Number.isFinite(value) ? `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, "0")}` : "0:00";
    function update() {
        const playing = !audio.paused;
        button.textContent = playing ? "Ⅱ" : "♫";
        button.classList.toggle("playing", playing);
        button.setAttribute("aria-label", playing ? "Pausar música" : "Reproducir música");
        button.setAttribute("aria-pressed", String(playing));
        const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
        if (document.activeElement !== progress) progress.value = duration ? String(audio.currentTime / duration * 100) : "0";
        time.textContent = `${formatTime(audio.currentTime)} / ${formatTime(duration)}`;
    }
    button.addEventListener("click", async () => {
        if (audio.paused) {
            try {
                await audio.play();
                if (panel) panel.classList.add("is-open");
            } catch (error) {
                console.error("Navidad: no se pudo reproducir assets/audio/navidad.mp3.", error);
                button.title = "No se pudo reproducir el audio";
            }
        } else {
            audio.pause();
        }
        update();
    });
    progress.addEventListener("input", () => {
        if (Number.isFinite(audio.duration)) audio.currentTime = Number(progress.value) / 100 * audio.duration;
        update();
    });
    volume.addEventListener("input", () => { audio.volume = Number(volume.value); });
    ["loadedmetadata", "durationchange", "timeupdate", "play", "pause", "ended"].forEach(type => audio.addEventListener(type, update));
    audio.addEventListener("error", () => console.error("Navidad: error cargando el audio.", audio.currentSrc, audio.error));
    document.addEventListener("click", event => {
        if (panel && !event.target.closest("#musicPlayer")) panel.classList.remove("is-open");
    });
    update();
})();
