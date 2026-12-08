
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
