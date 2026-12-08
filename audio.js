
/* =========================================
   EL IDOL MÁS DÉBIL
   SISTEMA DE MÚSICA AMBIENTAL
========================================= */

const AudioManager = (() => {

    // =====================================
    // CATÁLOGO DE MÚSICA
    // =====================================

    const tracks = {
        menu: "assets/audio/music/menu.mp3",
        round: "assets/audio/music/round.mp3",
        tension: "assets/audio/music/tension.mp3",
        voting: "assets/audio/music/voting.mp3",
        final: "assets/audio/music/final.mp3",
        suddenDeath: "assets/audio/music/sudden-death.mp3",
        winner: "assets/audio/music/winner.mp3"
    };

    // =====================================
    // ESTADO DEL AUDIO
    // =====================================

    const music = new Audio();

    music.loop = true;
    music.preload = "auto";

    let currentTrack = null;
    let volume = GAME_CONFIG.defaultMusicVolume;
    let muted = false;
    let unlocked = false;
    let playbackRequested = false;

    // Estado de las transiciones musicales

    let fadeFactor = 1;
    let fadeFrame = null;
    let transitionId = 0;
    let pendingTrack = null;
    let fadeResolve = null;

    // =====================================
    // APLICAR VOLUMEN
    // =====================================

    function applyVolume() {

    music.volume = Math.max(
        0,
        Math.min(1, volume * fadeFactor)
    );

    music.muted = muted;

    }


/* =========================================
   TRANSICIONES MUSICALES
========================================= */

function cancelFade() {

    if (fadeFrame !== null) {

        cancelAnimationFrame(fadeFrame);

        fadeFrame = null;

    }

    if (fadeResolve !== null) {

        const resolve = fadeResolve;

        fadeResolve = null;

        resolve(false);

    }

}

function cancelTransition() {

    transitionId++;

    pendingTrack = null;

    cancelFade();

    fadeFactor = 1;

    applyVolume();

}

function fadeTo(target, duration) {

    cancelFade();

    return new Promise(resolve => {

        const initial = fadeFactor;
        const startTime = performance.now();

        fadeResolve = resolve;

        if (duration <= 0) {

            fadeFactor = target;

            applyVolume();

            fadeResolve = null;

            resolve(true);

            return;

        }

        function animate(now) {

            const elapsed = now - startTime;

            const progress = Math.min(
                elapsed / duration,
                1
            );

            fadeFactor = initial +
                (target - initial) * progress;

            applyVolume();

            if (progress < 1) {

                fadeFrame =
                    requestAnimationFrame(animate);

            } else {

                fadeFrame = null;

                fadeResolve = null;

                resolve(true);

            }

        }

        fadeFrame = requestAnimationFrame(animate);

    });

}


    // =====================================
    // REPRODUCCIÓN SEGURA
    // =====================================

    async function safePlay() {

        if (!unlocked || !currentTrack ||
            !playbackRequested) {
            return false;
        }

        try {

            await music.play();

            return true;

        } catch (error) {

            console.warn(
                "No se pudo reproducir la música:",
                currentTrack,
                error.message
            );

            return false;

        }

    }

    // =====================================
    // DESBLOQUEAR AUDIO
    // =====================================

    function unlock() {

        unlocked = true;

        if (playbackRequested) {
            safePlay();
        }

    }

    // =====================================
    // REPRODUCIR PISTA
    // =====================================

   
async function play(trackName, restart = false) {

    if (!Object.hasOwn(tracks, trackName)) {

        console.warn(
            "Pista musical desconocida:",
            trackName
        );

        return false;

    }

    // Evitar repetir una transición en curso

    if (pendingTrack === trackName && !restart) {

        return true;

    }

    // Mantener la canción actual

    if (
        pendingTrack === null &&
        currentTrack === trackName &&
        !restart
    ) {

        playbackRequested = true;

        if (music.paused) {

            return safePlay();

        }

        return true;

    }

    // Cancelar cualquier transición anterior

    cancelTransition();

    const id = transitionId;

    pendingTrack = trackName;

    playbackRequested = true;

    // Duraciones de transición

    const fastTransition = trackName === "tension";

    const fadeOutDuration = fastTransition ? 100 : 400;

    const fadeInDuration = fastTransition ? 100 : 600;

    // Desvanecer la canción anterior

    if (
        currentTrack &&
        !music.paused &&
        unlocked
    ) {

        await fadeTo(0, fadeOutDuration);

        if (id !== transitionId) {

            return false;

        }

    }

    // Cambiar la pista

    music.pause();

    if (currentTrack !== trackName) {

        currentTrack = trackName;

        music.src = tracks[trackName];

    } else if (restart) {

        music.currentTime = 0;

    }

    // Si el navegador todavía no permite audio,
    // dejamos la pista preparada.

    if (!unlocked) {

        fadeFactor = 1;

        pendingTrack = null;

        applyVolume();

        return false;

    }

    // Iniciar la nueva pista sin volumen

    fadeFactor = 0;

    applyVolume();

    const played = await safePlay();

    if (id !== transitionId) {

        return false;

    }

    if (!played) {

        fadeFactor = 1;

        pendingTrack = null;

        applyVolume();

        return false;

    }

    // Aumentar progresivamente el volumen

    await fadeTo(1, fadeInDuration);

    if (id !== transitionId) {

        return false;

    }

    pendingTrack = null;

    return true;

}



function pause() {

    playbackRequested = false;

    music.pause();

    cancelTransition();

}

function resume() {

    if (!currentTrack) {

        return;

    }

    playbackRequested = true;

    return safePlay();

}

function stop() {

    playbackRequested = false;

    music.pause();

    cancelTransition();

    music.currentTime = 0;

    currentTrack = null;

}


/* =========================================
   PERSISTENCIA DE CONFIGURACIÓN MUSICAL
========================================= */

function saveAudioSettings() {

    try {

        const settings = {
            volume,
            muted
        };

        localStorage.setItem(
            GAME_CONFIG.audioSaveKey,
            JSON.stringify(settings)
        );

    } catch (error) {

        console.warn(
            "No se pudo guardar la configuración de audio:",
            error
        );

    }

}

function loadAudioSettings() {

    try {

        const saved = localStorage.getItem(
            GAME_CONFIG.audioSaveKey
        );

        if (!saved) {

            return;

        }

        const settings = JSON.parse(saved);

        if (
            typeof settings.volume === "number" &&
            Number.isFinite(settings.volume)
        ) {

            volume = Math.max(
                0,
                Math.min(1, settings.volume)
            );

        }

        if (typeof settings.muted === "boolean") {

            muted = settings.muted;

        }

    } catch (error) {

        console.warn(
            "No se pudo recuperar la configuración de audio:",
            error
        );

    }

}

function notifyAudioSettingsChanged() {

    document.dispatchEvent(
        new CustomEvent("audio-settings-changed")
    );

}


    // =====================================
    // CONTROL DE VOLUMEN
    // =====================================

    function setVolume(value) {

    const newVolume = Number(value);

    if (!Number.isFinite(newVolume)) {

        return volume;

    }

    volume = Math.max(
        0,
        Math.min(1, newVolume)
    );

    applyVolume();

    saveAudioSettings();

    notifyAudioSettingsChanged();

    return volume;

    }

    function getVolume() {

        return volume;

    }

    // =====================================
    // SILENCIAR MÚSICA
    // =====================================

   function setMuted(value) {

    muted = Boolean(value);

    applyVolume();

    saveAudioSettings();

    notifyAudioSettingsChanged();

    return muted;

    }

    function toggleMute() {

        return setMuted(!muted);

    }

    function isMuted() {

        return muted;

    }

    // =====================================
    // CONSULTAR ESTADO
    // =====================================

    function getCurrentTrack() {

    return pendingTrack ?? currentTrack;

    }

    function isPlaying() {

        return !music.paused && !music.ended;

    }

    function getState() {

    return {
        currentTrack,
        pendingTrack,
        volume,
        effectiveVolume: music.volume,
        fadeFactor,
        transitioning: pendingTrack !== null,
        muted,
        unlocked,
        playbackRequested,
        playing: isPlaying(),
        currentTime: music.currentTime,
        duration: music.duration
    };

    }

    // =====================================
    // MANEJO DE ERRORES
    // =====================================

    music.addEventListener("error", () => {

        console.warn(
            "Error al cargar la pista musical:",
            currentTrack
        );

    });

    // =====================================
    // INTERACCIÓN DEL USUARIO
    // =====================================

    function handleInteraction() {

        if (!unlocked) {

            unlock();

        } else if (
            playbackRequested &&
            music.paused
        ) {

            safePlay();

        }

    }

    document.addEventListener(
        "click",
        handleInteraction
    );

    document.addEventListener(
    "keydown",
    handleInteraction
    );

    loadAudioSettings();

    applyVolume();

    // =====================================
    // FUNCIONES PÚBLICAS
    // =====================================

    return Object.freeze({

        unlock,
        play,
        pause,
        resume,
        stop,

        setVolume,
        getVolume,

        setMuted,
        toggleMute,
        isMuted,

        getCurrentTrack,
        isPlaying,
        getState

    });

})();

/* =========================================
   INTERFAZ DE CONTROL MUSICAL
========================================= */

const AudioControls = (() => {

    // ELEMENTOS DEL DOM

    const controls = document.getElementById(
        "audio-controls"
    );

    const muteBtn = document.getElementById(
        "music-mute-btn"
    );

    const volumeInput = document.getElementById(
        "music-volume"
    );

    const volumeValue = document.getElementById(
        "music-volume-value"
    );

    const status = document.getElementById(
        "music-status"
    );

    // ACTUALIZAR INTERFAZ

    function updateDisplay() {

        const volume = Math.round(
            AudioManager.getVolume() * 100
        );

        const muted = AudioManager.isMuted();

        const silent = muted || volume === 0;

        volumeInput.value = volume;

        volumeInput.style.setProperty(
            "--volume-progress",
            `${volume}%`
        );

        volumeValue.textContent = muted
            ? "0%"
            : `${volume}%`;

        muteBtn.textContent = silent
            ? "🔇"
            : volume <= 30
                ? "🔈"
                : volume <= 65
                    ? "🔉"
                    : "🔊";

        muteBtn.title = muted
            ? "Activar música (M)"
            : "Silenciar música (M)";

        muteBtn.setAttribute(
            "aria-label",
            muted
                ? "Activar música"
                : "Silenciar música"
        );

        muteBtn.setAttribute(
            "aria-pressed",
            String(muted)
        );

        controls.classList.toggle(
            "is-muted",
            silent
        );

        status.textContent = muted
            ? "MÚSICA SILENCIADA"
            : volume === 0
                ? "VOLUMEN AL 0%"
                : "M · Silenciar música";

    }

    // CAMBIAR VOLUMEN

    volumeInput.addEventListener("input", () => {

        const newVolume =
            Number(volumeInput.value) / 100;

        AudioManager.setVolume(newVolume);

        if (
            newVolume > 0 &&
            AudioManager.isMuted()
        ) {

            AudioManager.setMuted(false);

        }

    });

    // BOTÓN DE SILENCIO

    muteBtn.addEventListener("click", () => {

        AudioManager.toggleMute();

    });

    // SINCRONIZAR INTERFAZ

    document.addEventListener(
        "audio-settings-changed",
        updateDisplay
    );

    // ATAJO DE TECLADO M

    document.addEventListener("keydown", event => {

        if (
            event.repeat ||
            event.ctrlKey ||
            event.altKey ||
            event.metaKey ||
            event.isComposing ||
            event.defaultPrevented
        ) {

            return;

        }

        const target = event.target;

        if (
            target instanceof HTMLElement &&
            (
                target.matches(
                    "input, textarea, select"
                ) ||
                target.isContentEditable
            )
        ) {

            return;

        }

        if (event.key.toLowerCase() !== "m") {

            return;

        }

        event.preventDefault();

        AudioManager.toggleMute();

    });

    // INICIALIZAR INTERFAZ

    updateDisplay();

    return Object.freeze({

        updateDisplay

    });

})();
