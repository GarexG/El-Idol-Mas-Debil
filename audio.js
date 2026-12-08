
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

    // =====================================
    // APLICAR VOLUMEN
    // =====================================

    function applyVolume() {

        music.volume = volume;
        music.muted = muted;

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

    function play(trackName, restart = false) {

        if (!Object.hasOwn(tracks, trackName)) {

            console.warn(
                "Pista musical desconocida:",
                trackName
            );

            return false;

        }

        if (currentTrack !== trackName) {

            music.pause();

            currentTrack = trackName;

            music.src = tracks[trackName];

        } else if (restart) {

            music.currentTime = 0;

        }

        playbackRequested = true;

        applyVolume();

        return safePlay();

    }

    // =====================================
    // PAUSAR MÚSICA
    // =====================================

    function pause() {

        playbackRequested = false;

        music.pause();

    }

    // =====================================
    // REANUDAR MÚSICA
    // =====================================

    function resume() {

        if (!currentTrack) {
            return;
        }

        playbackRequested = true;

        return safePlay();

    }

    // =====================================
    // DETENER MÚSICA
    // =====================================

    function stop() {

        playbackRequested = false;

        music.pause();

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

        return currentTrack;

    }

    function isPlaying() {

        return !music.paused && !music.ended;

    }

    function getState() {

        return {
            currentTrack,
            volume,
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
