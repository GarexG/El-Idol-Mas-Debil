
// =========================
// ESTADO DE LA PARTIDA
// =========================

let players = [];

let selectedPlayerCount = GAME_CONFIG.initialPlayers;

let roundTimes = [...GAME_CONFIG.roundTimes];

let currentRound = 0;

let currentPlayerIndex = 0;

let chainLevel = 0;

let roundBank = 0;

let totalBank = 0;

let timeRemaining = 0;

let gameRunning = false;

let timerInterval = null;

let timerDeadline = null;

let remainingMilliseconds = 0;

let roundStarted = false;

let roundFinished = false;

let countdownActive = false;

let countdownInterval = null;

let feedbackTimeout = null;

let finalFeedbackTimeout = null;

let eliminationAnimationActive = false;

let eliminationAnimationTimeout = null;

let roundHistory = [];

let currentRoundRanking = [];

let selectedEliminationId = null;

let eliminationConfirmed = false;

let statsRevealed = false;

let finalists = [];

let finalStarted = false;

let finalFinished = false;

let finalTurn = 0;

let finalMode = "normal";

let finalAnswers = [[], []];

let suddenDeathRound = 1;

let suddenDeathAnswers = [null, null];

let suddenDeathHistory = [];

let winnerId = null;

let victoryMethod = null;

let controlsHidden = false;

let gameSessionActive = false;

let restoringGame = false;

let autoSaveInterval = null;

// =========================
// ELEMENTOS HTML
// =========================

const startBtn = document.getElementById("start-btn");

const backBtn = document.getElementById("back-btn");

const playBtn = document.getElementById("play-btn");

const playersSetup = document.getElementById("players-setup");

const roundsSetup = document.getElementById("rounds-setup");

const setupError = document.getElementById("setup-error");


const playerCountInput =
    document.getElementById("player-count");

const playerCountDisplay =
    document.getElementById("player-count-display");

const decreasePlayersBtn =
    document.getElementById("decrease-players-btn");

const increasePlayersBtn =
    document.getElementById("increase-players-btn");

const setupPlayerTotal =
    document.getElementById("setup-player-total");

const setupRoundTotal =
    document.getElementById("setup-round-total");

const countdownOverlay =
    document.getElementById("countdown-overlay");

const countdownNumber =
    document.getElementById("countdown-number");    

const eliminationScreen =

    document.getElementById("elimination-screen");

// Elementos del tablero

const roundNumberDisplay = document.getElementById("round-number");

const remainingPlayersDisplay = document.getElementById("remaining-players");

const timerDisplay = document.getElementById("timer-display");

const roundBankDisplay = document.getElementById("round-bank");

const totalBankDisplay = document.getElementById("total-bank");

const riskPointsDisplay = document.getElementById("risk-points");

const pointChain = document.getElementById("point-chain");

const playersBoard = document.getElementById("players-board");

const currentPlayerName = document.getElementById("current-player-name");


// Controles del conductor

const correctBtn = document.getElementById("correct-btn");

const incorrectBtn = document.getElementById("incorrect-btn");

const bankBtn = document.getElementById("bank-btn");

const startRoundBtn = document.getElementById("start-round-btn");

const pauseRoundBtn = document.getElementById("pause-round-btn");

const endRoundBtn = document.getElementById("end-round-btn");


const gameFeedback =
    document.getElementById("game-feedback");

const feedbackIcon =
    document.getElementById("feedback-icon");

const feedbackTitle =
    document.getElementById("feedback-title");

const feedbackPoints =
    document.getElementById("feedback-points");

const feedbackPlayer =
    document.getElementById("feedback-player");

const chainPanel =
    document.querySelector("#game-screen .chain-panel");



// Controles de votación

const votingBtn =
    document.getElementById("voting-btn");

const votingBackBtn =
    document.getElementById("voting-back-btn");

const confirmEliminationBtn =
    document.getElementById("confirm-elimination-btn");

const revealStatsBtn =
    document.getElementById("reveal-stats-btn");

const nextRoundBtn =
    document.getElementById("next-round-btn");


// Elementos de votación

const votingRoundTitle =
    document.getElementById("voting-round-title");

const votingRoundBank =
    document.getElementById("voting-round-bank");

const votingPlayers =
    document.getElementById("voting-players");

const votingSelection =
    document.getElementById("voting-selection");


// Elementos de eliminación

const eliminatedPlayerName =
    document.getElementById("eliminated-player-name");


// Elementos de la final

const finalistOneName =
    document.getElementById("finalist-one-name");

const finalistTwoName =
    document.getElementById("finalist-two-name");

const finalTotalBank =
    document.getElementById("final-total-bank");


const finalFeedback =
    document.getElementById("final-feedback");

const finalFeedbackIcon =
    document.getElementById("final-feedback-icon");

const finalFeedbackTitle =
    document.getElementById("final-feedback-title");

const finalFeedbackPlayer =
    document.getElementById("final-feedback-player");



// Elementos del duelo final

const finalTitle =
    document.getElementById("final-title");

const finalStatus =
    document.getElementById("final-status");

const finalQuestionNumber =
    document.getElementById("final-question-number");

const finalCurrentPlayer =
    document.getElementById("final-current-player");


// Tarjetas de los finalistas

const finalCards = [

    document.getElementById("finalist-one-card"),

    document.getElementById("finalist-two-card")

];

const finalStatusElements = [

    document.getElementById("finalist-one-status"),

    document.getElementById("finalist-two-status")

];

const finalScoreElements = [

    document.getElementById("finalist-one-score"),

    document.getElementById("finalist-two-score")

];

const finalAnswerElements = [

    document.getElementById("finalist-one-answers"),

    document.getElementById("finalist-two-answers")

];

const finalProgressElements = [

    document.getElementById("finalist-one-progress"),

    document.getElementById("finalist-two-progress")

];


// Muerte súbita

const suddenDeathPanel =
    document.getElementById("sudden-death-panel");

const suddenDeathNumber =
    document.getElementById("sudden-death-number");

const suddenResultElements = [

    document.getElementById("sudden-one-result"),

    document.getElementById("sudden-two-result")

];


// Controles de la final

const finalStartBtn =
    document.getElementById("final-start-btn");

const finalCorrectBtn =
    document.getElementById("final-correct-btn");

const finalIncorrectBtn =
    document.getElementById("final-incorrect-btn");

const showWinnerBtn =
    document.getElementById("show-winner-btn");


// Pantalla del ganador

const winnerName =
    document.getElementById("winner-name");

const winnerFinalResult =
    document.getElementById("winner-final-result");

const winnerVictoryMethod =
    document.getElementById("winner-victory-method");

const winnerTotalBank =
    document.getElementById("winner-total-bank");

const confettiContainer =
    document.getElementById("confetti-container");

const newGameBtn =
    document.getElementById("new-game-btn");

const resumeGameBtn =
    document.getElementById("resume-game-btn");

const savedGameInfo =
    document.getElementById("saved-game-info");

const statsRoundTitle =
    document.getElementById("stats-round-title");

const statsRoundBank =
    document.getElementById("stats-round-bank");

const statsTotalQuestions =
    document.getElementById("stats-total-questions");

const strongestName =
    document.getElementById("strongest-name");

const strongestPercentage =
    document.getElementById("strongest-percentage");

const strongestBanked =
    document.getElementById("strongest-banked");

const weakestName =
    document.getElementById("weakest-name");

const weakestPercentage =
    document.getElementById("weakest-percentage");

const weakestBanked =
    document.getElementById("weakest-banked");

const statsTableBody =
    document.getElementById("stats-table-body");



/* =========================================
   SINCRONIZACIÓN DE MÚSICA AMBIENTAL
========================================= */

function syncGameMusic() {

    const screen = getActiveScreen();

    let targetTrack = null;
    let shouldPause = false;

    switch (screen) {

        case "start-screen":
        case "setup-screen":

            targetTrack = "menu";

            break;

        case "game-screen":

            if (
                countdownActive ||
                !roundStarted ||
                roundFinished
            ) {

                targetTrack = null;

            } else {

                targetTrack = timeRemaining <= 10
                    ? "tension"
                    : "round";

                shouldPause = !gameRunning;

            }

            break;

        case "voting-screen":
        case "elimination-screen":
        case "stats-screen":

            targetTrack = "voting";

            break;

        case "final-screen":

            targetTrack = finalMode === "sudden-death"
                ? "suddenDeath"
                : "final";

            break;

        case "winner-screen":

            targetTrack = "winner";

            break;

    }

    // Pantallas sin música

    if (!targetTrack) {

        if (AudioManager.getCurrentTrack() !== null) {

            AudioManager.stop();

        }

        return;

    }

    // Ronda pausada

    if (shouldPause) {

    const audioState = AudioManager.getState();

    if (audioState.currentTrack !== targetTrack) {

        AudioManager.stop();

    } else if (audioState.playbackRequested) {

        AudioManager.pause();

    }

    return;

    }

    // Cambio de pista musical

    if (AudioManager.getCurrentTrack() !== targetTrack) {

        AudioManager.play(targetTrack);

        return;

    }

    // Reanudar la pista actual

    if (!AudioManager.getState().playbackRequested) {

        AudioManager.resume();

    }

}


// =========================
// CAMBIO DE PANTALLAS
// =========================

function showScreen(screenId) { 
    
if (screenId !== "game-screen" && countdownActive) {

    cancelCountdown();

}
if (screenId !== "game-screen") {

    clearGameFeedback();

}
if (screenId !== "elimination-screen") {

    clearEliminationAnimation();

}
if (screenId !== "final-screen") {

    clearFinalFeedback();

}
if (screenId !== "winner-screen") {

    confettiContainer.innerHTML = "";

}

    document.querySelectorAll(".screen").forEach(screen => {

        screen.classList.remove("active");

    });

    document.getElementById(screenId).classList.add("active");

    saveGame();
}


// =========================
// GENERAR CONFIGURACIÓN
// =========================

function generateRoundTimes(playerCount) {

    const roundCount =
        playerCount - GAME_CONFIG.finalistCount;

    return Array.from(
        { length: roundCount },
        (_, index) =>

            GAME_CONFIG.lastRoundTime +

            (roundCount - 1 - index) *
            GAME_CONFIG.roundTimeDifference
    );

}


function updatePlayerCountDisplay() {

    playerCountInput.value = selectedPlayerCount;

    playerCountDisplay.textContent =
        selectedPlayerCount;

    setupPlayerTotal.textContent =
        selectedPlayerCount;

    setupRoundTotal.textContent =
        selectedPlayerCount -
        GAME_CONFIG.finalistCount;

    decreasePlayersBtn.disabled =
        selectedPlayerCount <= GAME_CONFIG.minPlayers;

    increasePlayersBtn.disabled =
        selectedPlayerCount >= GAME_CONFIG.maxPlayers;

}


function changePlayerCount(count) {

    const newCount = Math.max(

        GAME_CONFIG.minPlayers,

        Math.min(
            GAME_CONFIG.maxPlayers,
            Math.round(Number(count))
        )

    );

    if (!Number.isFinite(newCount)) {

        return;

    }

    if (newCount === selectedPlayerCount) {

        return;

    }

    selectedPlayerCount = newCount;

    renderSetup(true);

}


function renderSetup(preserveNames = false) {

    // Conservar nombres al cambiar la cantidad

    const previousNames = preserveNames

        ? Array.from(
            playersSetup.querySelectorAll("input")
        ).map(input => input.value)

        : [];


    playersSetup.innerHTML = "";

    roundsSetup.innerHTML = "";

    setupError.textContent = "";


    updatePlayerCountDisplay();


    // Generar participantes

    for (let i = 0; i < selectedPlayerCount; i++) {

        const container = document.createElement("div");

        container.className = "player-input";

        container.innerHTML = `
            <label for="player-${i}">
                Idol ${i + 1}
            </label>

            <input
                type="text"
                id="player-${i}"
                placeholder="Nombre"
                maxlength="25"
                autocomplete="off"
            >
        `;

        const input = container.querySelector("input");

        input.value = previousNames[i] || "";

        playersSetup.appendChild(container);

    }


    // Generar tiempos de las rondas

    const generatedTimes =
        generateRoundTimes(selectedPlayerCount);


    // Acceso directo a la final

    if (generatedTimes.length === 0) {

        const message = document.createElement("p");

        message.className = "direct-final-message";

        message.textContent =
            "Con dos participantes se accederá directamente al duelo final.";

        roundsSetup.appendChild(message);

        return;

    }


    generatedTimes.forEach((seconds, index) => {

        const container = document.createElement("div");

        container.className = "round-input";

        container.innerHTML = `
            <label for="round-${index}">
                Ronda ${index + 1}
            </label>

            <input
                type="number"
                id="round-${index}"
                min="10"
                max="600"
                step="1"
                value="${seconds}"
            >

            <small>
                ${selectedPlayerCount - index}
                participantes · Segundos
            </small>
        `;

        roundsSetup.appendChild(container);

    });

}



// =========================
// INICIAR PARTIDA
// =========================

function startGame() {

    setupError.textContent = "";

    const names = [];

    const selectedTimes = [];


    // Obtener nombres

    for (let i = 0; i < selectedPlayerCount; i++) {

        const input = document.getElementById(`player-${i}`);

        const name = input.value.trim();

        if (!name) {

            setupError.textContent =
                `Ingresa el nombre del Idol ${i + 1}.`;

            input.focus();

            return;

        }

        names.push(name);

    }


    // Validar nombres duplicados

    const normalizedNames = names.map(name =>

        name.toLowerCase()

    );

    if (new Set(normalizedNames).size !== names.length) {

        setupError.textContent =
            "Los nombres de los participantes no pueden repetirse.";

        return;

    }


    // Validar tiempos

    
for (
    let i = 0;
    i < selectedPlayerCount - GAME_CONFIG.finalistCount;
    i++
) {
        const input = document.getElementById(`round-${i}`);

        const seconds = Number(input.value);

        if (
            !Number.isInteger(seconds) ||
            seconds < 10 ||
            seconds > 600
        ) {

            setupError.textContent =
                `El tiempo de la ronda ${i + 1} debe estar entre 10 y 600 segundos.`;

            input.focus();

            return;

        }

        selectedTimes.push(seconds);

    }


    // Crear participantes

    players = names.map((name, index) => ({

        id: index + 1,

        name: name,

        active: true,

        eliminatedRound: null,

        roundStats: {

            correct: 0,

            incorrect: 0,

            banked: 0,

            banks: 0

        },

        totalStats: {

            correct: 0,

            incorrect: 0,

            banked: 0,

            banks: 0

        }

    }));


    // Inicializar estado

    roundTimes = selectedTimes;

    currentRound = 0;

    currentPlayerIndex = 0;

    chainLevel = 0;

    roundBank = 0;

    totalBank = 0;

    timeRemaining = roundTimes[0] ?? 0;
    
    gameRunning = false;

    clearInterval(timerInterval);

    timerInterval = null;

    timerDeadline = null;

    remainingMilliseconds = timeRemaining * 1000;

    roundStarted = false;

    roundFinished = false;

    roundHistory = [];

    currentRoundRanking = [];

    selectedEliminationId = null;

    eliminationConfirmed = false;

    statsRevealed = false;

    finalists = [];

    resetFinalState();

    votingBtn.hidden = true;


    gameSessionActive = true;

    controlsHidden = false;

    applyControlsVisibility();

   
if (players.length === GAME_CONFIG.finalistCount) {

    // Acceso directo al duelo final

    prepareFinal();

} else {

    // Concurso con rondas de eliminación

    renderGameBoard();

    showScreen("game-screen");

}

saveGame();



    console.log("Participantes:", players);

    console.log("Tiempos:", roundTimes);

}



// =========================
// RENDERIZAR TABLERO
// =========================

function renderGameBoard() {

    renderPointChain();

    renderPlayers();

    updateGameDisplay();

    updateGameControls();

}


// =========================
// CADENA DE PUNTOS
// =========================

function renderPointChain() {

    pointChain.innerHTML = "";

    for (
        let i = GAME_CONFIG.pointChain.length - 1;
        i >= 0;
        i--
    ) {

        const step = document.createElement("div");

        step.className = "chain-step";

        step.dataset.level = i + 1;

        step.textContent =
            formatPoints(GAME_CONFIG.pointChain[i]);

        pointChain.appendChild(step);

    }

    updatePointChain();

}


function updatePointChain() {

    document.querySelectorAll(".chain-step").forEach(step => {

        const level = Number(step.dataset.level);

        step.classList.toggle(
            "completed",
            level < chainLevel
        );

        step.classList.toggle(
            "current",
            level === chainLevel
        );

    });

}


// =========================
// PARTICIPANTES
// =========================

function renderPlayers() {

    playersBoard.innerHTML = "";

    players.forEach((player, index) => {

        const card = document.createElement("div");

        card.className = "player-card";

        card.dataset.playerId = player.id;


        // Nombre

        const name = document.createElement("span");

        name.className = "player-name";

        name.textContent = player.name;


        // Estado

        const status = document.createElement("span");

        status.className = "player-status";


        if (!player.active) {

            card.classList.add("eliminated");

            status.textContent = "ELIMINADO";

        } else if (index === currentPlayerIndex) {

            card.classList.add("current-player");

            status.textContent = "EN TURNO";

        } else {

            status.textContent = "EN JUEGO";

        }


        card.appendChild(name);

        card.appendChild(status);

        playersBoard.appendChild(card);

    });

}


// =========================
// ACTUALIZAR MARCADORES
// =========================

function updateGameDisplay() {

    const activePlayers = players.filter(player => player.active);

    roundNumberDisplay.textContent =
        `Ronda ${currentRound + 1}`;

    remainingPlayersDisplay.textContent =
        `${activePlayers.length} participantes`;

    timerDisplay.textContent =
        formatTime(timeRemaining);

    roundBankDisplay.textContent =
        formatPoints(roundBank);

    totalBankDisplay.textContent =
        formatPoints(totalBank + roundBank);

    riskPointsDisplay.textContent =
        formatPoints(getRiskPoints());


    const currentPlayer = players[currentPlayerIndex];

    currentPlayerName.textContent =
        currentPlayer && currentPlayer.active
            ? currentPlayer.name
            : "—";


    updatePointChain();

}


// =========================
// PUNTOS EN RIESGO
// =========================

function getRiskPoints() {

    if (chainLevel === 0) {

        return 0;

    }

    return GAME_CONFIG.pointChain[chainLevel - 1] || 0;

}


// =========================
// FORMATO DE TIEMPO
// =========================

function formatTime(seconds) {

    const safeSeconds = Math.max(0, Math.floor(seconds));

    const minutes = Math.floor(safeSeconds / 60);

    const remainingSeconds = safeSeconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0")
    );

}


// =========================
// FORMATO DE PUNTOS
// =========================

function formatPoints(points) {

    return points.toLocaleString("en-US");

}


// =========================
// ESTADO DE LOS CONTROLES
// =========================



function updateGameControls() {

    const canAnswer =
        gameRunning &&
        !roundFinished &&
        !countdownActive;

    correctBtn.disabled = !canAnswer;

    incorrectBtn.disabled = !canAnswer;

    bankBtn.disabled =
        !canAnswer || chainLevel === 0;


    startRoundBtn.disabled =
        roundStarted ||
        roundFinished ||
        countdownActive;

    pauseRoundBtn.disabled =
        !roundStarted ||
        roundFinished ||
        countdownActive;

    endRoundBtn.disabled =
        !roundStarted ||
        roundFinished ||
        countdownActive;


    pauseRoundBtn.textContent =
        gameRunning
            ? "Ⅱ Pausar"
            : "▶ Reanudar";


    startRoundBtn.textContent =
        countdownActive
            ? "Preparándose..."
            : roundFinished
                ? "Ronda finalizada"
                : roundStarted
                    ? "Ronda iniciada"
                    : "▶ Iniciar ronda";

}




// =========================
// INICIAR RONDA
// =========================


function startRound() {

    if (
        roundStarted ||
        roundFinished ||
        countdownActive ||
        getActiveScreen() !== "game-screen"
    ) {
        return;
    }

    startCountdown();

}


// =========================
// CUENTA REGRESIVA
// =========================

function startCountdown() {

    if (countdownActive) {
        return;
    }

    countdownActive = true;

    countdownOverlay.hidden = false;

    updateGameControls();

    let seconds = 3;

    showCountdownNumber(seconds);

    clearInterval(countdownInterval);

    countdownInterval = setInterval(() => {

        seconds--;

        if (seconds > 0) {

            showCountdownNumber(seconds);

            return;

        }

        cancelCountdown();

        if (
            getActiveScreen() !== "game-screen" ||
            roundStarted ||
            roundFinished
        ) {

            updateGameControls();

            return;

        }

        // Iniciar el tiempo real de la ronda

        roundStarted = true;

        remainingMilliseconds =
            timeRemaining * 1000;

        resumeRound();

        saveGame();

    }, 1000);

}


// =========================
// MOSTRAR NÚMERO
// =========================

function showCountdownNumber(number) {

    countdownNumber.textContent = number;

    countdownNumber.classList.remove(
        "countdown-pop"
    );

    // Reiniciar la animación

    void countdownNumber.offsetWidth;

    countdownNumber.classList.add(
        "countdown-pop"
    );

}


// =========================
// LIMPIAR CUENTA REGRESIVA
// =========================

function cancelCountdown() {

    clearInterval(countdownInterval);

    countdownInterval = null;

    countdownActive = false;

    countdownOverlay.hidden = true;

    countdownNumber.classList.remove(
        "countdown-pop"
    );

}



// =========================
// REANUDAR RONDA
// =========================

function resumeRound() {

    if (
        gameRunning ||
        !roundStarted ||
        roundFinished ||
        remainingMilliseconds <= 0
    ) {

        return;

    }

    gameRunning = true;

    timerDeadline =
        Date.now() + remainingMilliseconds;

    clearInterval(timerInterval);

    timerInterval = setInterval(updateTimer, 100);

    updateTimer();

    updateGameControls();

}


// =========================
// ACTUALIZAR TEMPORIZADOR
// =========================

function updateTimer() {

    if (!gameRunning) {

        return;

    }

    remainingMilliseconds = Math.max(
        0,
        timerDeadline - Date.now()
    );

    timeRemaining = Math.ceil(
        remainingMilliseconds / 1000
    );

    updateTimerDisplay();

    if (remainingMilliseconds <= 0) {

        finishRound();

    }

}


// =========================
// MOSTRAR TEMPORIZADOR
// =========================

function updateTimerDisplay() {

    timerDisplay.textContent =
        formatTime(timeRemaining);

    const timerCard =
        timerDisplay.closest(".timer-card");

    timerCard.classList.toggle(
        "timer-warning",
        timeRemaining <= 10 && !roundFinished
    );

    timerCard.classList.toggle(
        "timer-paused",
        roundStarted && !gameRunning && !roundFinished
    );

    timerCard.classList.toggle(
        "timer-finished",
        roundFinished
    );

}


// =========================
// PAUSAR RONDA
// =========================

function pauseRound() {

    if (!gameRunning || roundFinished) {

        return;

    }

    updateTimer();

    if (roundFinished) {

        return;

    }

    gameRunning = false;

    clearInterval(timerInterval);

    timerInterval = null;

    timerDeadline = null;

    updateTimerDisplay();

    updateGameControls();

}


// =========================
// ALTERNAR PAUSA
// =========================

function togglePause() {

    if (!roundStarted || roundFinished) {

        return;

    }

    if (gameRunning) {

        pauseRound();

    } else {

        resumeRound();

    }

}


// =========================
// FINALIZAR RONDA
// =========================

function finishRound() {

    if (!roundStarted || roundFinished) {

        return;

    }

    gameRunning = false;

    roundFinished = true;

    clearGameFeedback();

    clearInterval(timerInterval);

    timerInterval = null;

    timerDeadline = null;

    remainingMilliseconds = 0;

    timeRemaining = 0;


    // Perder puntos que no fueron asegurados

    chainLevel = 0;


    updateGameDisplay();

    updateTimerDisplay();

    updateGameControls();

    saveRoundResults();

    votingBtn.hidden = false;


    console.log(
        `Ronda ${currentRound + 1} finalizada`
    );

    console.log(
        `Puntos asegurados: ${roundBank}`
    );

}


// =========================
// FINALIZACIÓN MANUAL
// =========================

function requestEndRound() {

    if (!roundStarted || roundFinished) {

        return;

    }

    const wasRunning = gameRunning;

    if (wasRunning) {

        pauseRound();

    }

    if (roundFinished) {

        return;

    }

    const confirmed = confirm(
        "¿Seguro que deseas terminar esta ronda?"
    );

    if (confirmed) {

        finishRound();

    } else if (wasRunning) {

        resumeRound();

    }

}


// =========================
// OBTENER PARTICIPANTE ACTUAL
// =========================

function getCurrentPlayer() {

    return players[currentPlayerIndex];

}


// =========================
// SIGUIENTE PARTICIPANTE
// =========================

function nextPlayer() {

    if (players.length === 0) {

        return;

    }

    for (let i = 0; i < players.length; i++) {

        currentPlayerIndex =
            (currentPlayerIndex + 1) % players.length;

        if (players[currentPlayerIndex].active) {

            break;

        }

    }

    renderPlayers();

    updateGameDisplay();

    animateCurrentPlayer();

}


// =========================
// VALIDAR RESPUESTAS
// =========================

function canRegisterAnswer() {

    if (!gameRunning || roundFinished) {

        return false;

    }

    updateTimer();

    const player = getCurrentPlayer();

    return (
        gameRunning &&
        !roundFinished &&
        player &&
        player.active
    );

}

// =========================
// REINICIAR ANIMACIÓN
// =========================

function restartVisualAnimation(element, className) {

    if (!element) {
        return;
    }

    element.classList.remove(className);

    void element.offsetWidth;

    element.classList.add(className);

}


// =========================
// LIMPIAR EFECTOS VISUALES
// =========================

function clearGameFeedback() {

    clearTimeout(feedbackTimeout);

    feedbackTimeout = null;

    gameFeedback.hidden = true;

    gameFeedback.className = "game-feedback";

    chainPanel.classList.remove(
        "chain-correct",
        "chain-incorrect",
        "chain-bank"
    );

    document.querySelectorAll(
        "#game-screen .turn-pulse, " +
        "#game-screen .bank-pulse"
    ).forEach(element => {

        element.classList.remove(
            "turn-pulse",
            "bank-pulse"
        );

    });

}


// =========================
// MOSTRAR EFECTO VISUAL
// =========================

function showGameFeedback(type, player, points = 0) {

    clearGameFeedback();

    if (
        getActiveScreen() !== "game-screen" ||
        !player
    ) {
        return;
    }

    let icon = "";
    let title = "";
    let description = "";
    let duration = 850;
    let chainAnimation = "";


    switch (type) {

        case "correct":

            icon = "✓";

            title = "¡CORRECTA!";

            description =
                `CADENA: ${formatPoints(points)} PUNTOS`;

            chainAnimation = "chain-correct";

            break;


        case "incorrect":

            icon = "✕";

            title = "¡INCORRECTA!";

            description = points > 0

                ? `−${formatPoints(points)} PUNTOS`

                : "CADENA REINICIADA";

            chainAnimation = "chain-incorrect";

            break;


        case "bank":

            icon = "✦";

            title = "¡BANCO!";

            description =
                `+${formatPoints(points)} PUNTOS`;

            chainAnimation = "chain-bank";

            duration = 1100;

            break;


        case "automatic":

            icon = "★";

            title = "¡BANCO AUTOMÁTICO!";

            description =
                `+${formatPoints(points)} PUNTOS`;

            chainAnimation = "chain-bank";

            duration = 1500;

            break;


        default:

            return;

    }


    feedbackIcon.textContent = icon;

    feedbackTitle.textContent = title;

    feedbackPoints.textContent = description;

    feedbackPlayer.textContent = player.name;


    gameFeedback.classList.add(
        `feedback-${type}`
    );

    // Reiniciar la animación del mensaje

    void gameFeedback.offsetWidth;

    gameFeedback.hidden = false;


    restartVisualAnimation(
        chainPanel,
        chainAnimation
    );


    // Iluminar los marcadores al asegurar puntos

    if (type === "bank" || type === "automatic") {

        animateBankScore();

    }


    // Ocultar automáticamente

    feedbackTimeout = setTimeout(() => {

        clearGameFeedback();

    }, duration);

}


// =========================
// ANIMAR MARCADORES
// =========================

function animateBankScore() {

    restartVisualAnimation(

        roundBankDisplay.closest(".game-stat"),

        "bank-pulse"

    );

    restartVisualAnimation(

        totalBankDisplay.closest(".game-stat"),

        "bank-pulse"

    );

}


// =========================
// ANIMAR SIGUIENTE TURNO
// =========================

function animateCurrentPlayer() {

    const currentCard = document.querySelector(

        "#players-board .current-player"

    );

    restartVisualAnimation(
        currentCard,
        "turn-pulse"
    );

}



function registerCorrectAnswer() {

    if (!canRegisterAnswer()) {
        return;
    }

    const player = getCurrentPlayer();


    // Registrar acierto

    player.roundStats.correct++;

    player.totalStats.correct++;


    // Avanzar en la cadena

    chainLevel++;


    // Comprobar banco automático

    const automaticBank =

        GAME_CONFIG.autoBank &&

        chainLevel >= GAME_CONFIG.pointChain.length;


    if (automaticBank) {

        securePoints(player, true);

    } else {

        showGameFeedback(

            "correct",

            player,

            getRiskPoints()

        );

    }


    // Avanzar al siguiente participante

    nextPlayer();

    updateGameControls();

}



// =========================
// RESPUESTA INCORRECTA
// =========================



function registerIncorrectAnswer() {

    if (!canRegisterAnswer()) {
        return;
    }

    const player = getCurrentPlayer();


    // Registrar error

    player.roundStats.incorrect++;

    player.totalStats.incorrect++;


    // Obtener puntos perdidos

    const lostPoints = getRiskPoints();


    // Reiniciar cadena

    chainLevel = 0;


    // Mostrar animación

    showGameFeedback(

        "incorrect",

        player,

        lostPoints

    );


    console.log(

        `${player.name} perdió ${lostPoints} puntos.`

    );


    // Avanzar al siguiente participante

    nextPlayer();

    updateGameControls();

}



// =========================
// ASEGURAR PUNTOS
// =========================


function securePoints(player, automatic = false) {

    const points = getRiskPoints();

    if (!player || points <= 0) {
        return;
    }


    // Agregar puntos al banco de ronda

    roundBank += points;


    // Registrar puntos asegurados

    player.roundStats.banked += points;

    player.totalStats.banked += points;


    // Registrar cantidad de bancos

    player.roundStats.banks++;

    player.totalStats.banks++;


    // Reiniciar cadena

    chainLevel = 0;


    // Actualizar tablero

    updateGameDisplay();

    updateGameControls();


    // Mostrar animación correspondiente

    showGameFeedback(

        automatic ? "automatic" : "bank",

        player,

        points

    );


    console.log(

        automatic

            ? `BANCO AUTOMÁTICO: ${player.name} aseguró ${points} puntos.`

            : `BANCO: ${player.name} aseguró ${points} puntos.`

    );

}



// =========================
// BANCO MANUAL
// =========================

function registerBank() {

    if (!canRegisterAnswer()) {

        return;

    }

    if (chainLevel === 0) {

        return;

    }

    const player = getCurrentPlayer();

    securePoints(player);

}


// =========================
// CALCULAR ESTADÍSTICAS
// =========================

function calculatePlayerStats(player) {

    const correct = player.roundStats.correct;

    const incorrect = player.roundStats.incorrect;

    const questions = correct + incorrect;

    const percentage =
        questions > 0
            ? (correct / questions) * 100
            : 0;

    return {

        id: player.id,

        name: player.name,

        correct: correct,

        incorrect: incorrect,

        questions: questions,

        percentage: percentage,

        banked: player.roundStats.banked,

        banks: player.roundStats.banks

    };

}


// =========================
// CLASIFICAR PARTICIPANTES
// =========================

function calculateRoundRanking() {

    const ranking = players
        .filter(player => player.active)
        .map(calculatePlayerStats);


    ranking.sort((a, b) => {

        // Priorizar a quienes respondieron preguntas

        if (a.questions === 0 && b.questions > 0) {

            return 1;

        }

        if (b.questions === 0 && a.questions > 0) {

            return -1;

        }


        // Criterio 1: Porcentaje de aciertos

        if (a.percentage !== b.percentage) {

            return b.percentage - a.percentage;

        }


        // Criterio 2: Puntos asegurados

        if (a.banked !== b.banked) {

            return b.banked - a.banked;

        }


        // Criterio 3: Respuestas correctas

        if (a.correct !== b.correct) {

            return b.correct - a.correct;

        }


        // Criterio 4: Respuestas incorrectas

        if (a.incorrect !== b.incorrect) {

            return a.incorrect - b.incorrect;

        }


        // Criterio 5: Orden de registro

        return a.id - b.id;

    });


    return ranking.map((player, index) => ({

        ...player,

        position: index + 1

    }));

}


// =========================
// FORMATO DE PORCENTAJE
// =========================

function formatPercentage(percentage) {

    return Number(percentage.toFixed(1)) + "%";

}


// =========================
// GUARDAR RESULTADOS
// =========================

function saveRoundResults() {

    // Evitar guardar una ronda dos veces

    const alreadySaved = roundHistory.some(
        round => round.round === currentRound + 1
    );

    if (alreadySaved) {

        return;

    }


    currentRoundRanking = calculateRoundRanking();


    const hasAnswers = currentRoundRanking.some(
        player => player.questions > 0
    );


    const roundResult = {

        round: currentRound + 1,

        bank: roundBank,

        duration: roundTimes[currentRound],

        strongestId: hasAnswers
            ? currentRoundRanking[0].id
            : null,

        weakestId: hasAnswers
            ? currentRoundRanking[
                currentRoundRanking.length - 1
            ].id
            : null,

        eliminatedId: null,

        ranking: currentRoundRanking.map(
            player => ({ ...player })
        )

    };


    roundHistory.push(roundResult);


    console.log("Resultados de la ronda:", roundResult);

    console.table(currentRoundRanking);

}


// =========================
// MOSTRAR ESTADÍSTICAS
// =========================


function showRoundStats() {
    if (eliminationAnimationActive) {

    return;

}

    if (
        !roundFinished ||
        !eliminationConfirmed
    ) {

        return;

    }

    const roundResult = roundHistory.find(
        round => round.round === currentRound + 1
    );

    if (!roundResult) {

        return;

    }

    statsRevealed = true;

    const activePlayers = players.filter(
        player => player.active
    );

    nextRoundBtn.textContent =
        activePlayers.length === GAME_CONFIG.finalistCount
            ? "Ir al duelo final"
            : "Siguiente ronda";

    renderRoundStats(roundResult);

    showScreen("stats-screen");

}



// =========================
// RENDERIZAR ESTADÍSTICAS
// =========================

function renderRoundStats(roundResult) {

    const ranking = roundResult.ranking;


    statsRoundTitle.textContent =
        `Resultados de la ronda ${roundResult.round}`;


    statsRoundBank.textContent =
        formatPoints(roundResult.bank);


    const totalQuestions = ranking.reduce(

        (total, player) => total + player.questions,

        0

    );

    statsTotalQuestions.textContent =
        totalQuestions;


    // Idol más fuerte

    const strongest = ranking.find(
        player => player.id === roundResult.strongestId
    );

    strongestName.textContent =
        strongest ? strongest.name : "Sin resultado";

    strongestPercentage.textContent =
        strongest
            ? formatPercentage(strongest.percentage)
            : "—";

    strongestBanked.textContent =
        strongest
            ? `${formatPoints(strongest.banked)} puntos asegurados`
            : "Sin preguntas respondidas";


    // Idol más débil

    const weakest = ranking.find(
        player => player.id === roundResult.weakestId
    );

    weakestName.textContent =
        weakest ? weakest.name : "Sin resultado";

    weakestPercentage.textContent =
        weakest
            ? formatPercentage(weakest.percentage)
            : "—";

    weakestBanked.textContent =
        weakest
            ? `${formatPoints(weakest.banked)} puntos asegurados`
            : "Sin preguntas respondidas";


    // Generar tabla

    renderStatsTable(roundResult);

}



// =========================
// GENERAR TABLA DE ESTADÍSTICAS
// =========================

function renderStatsTable(roundResult) {

    statsTableBody.innerHTML = "";


    roundResult.ranking.forEach((player, index) => {

        const row = document.createElement("tr");


        // Identificar resultados destacados

        const isStrongest =
            player.id === roundResult.strongestId;

        const isWeakest =
            player.id === roundResult.weakestId;

        const isEliminated =
            player.id === roundResult.eliminatedId;


        if (isStrongest) {

            row.classList.add("strongest-row");

        }

        if (isWeakest) {

            row.classList.add("weakest-row");

        }


        // Retraso de aparición de cada fila

        row.style.setProperty(

            "--row-delay",

            `${index * 70}ms`

        );


        // Datos de las columnas

        const cells = [

            {
                value: player.position
            },

            {
                value: player.name,

                type: "player",

                className: isEliminated
                    ? "eliminated-stat"
                    : ""
            },

            {
                value: player.correct,

                className: "correct-stat"
            },

            {
                value: player.incorrect,

                className: "incorrect-stat"
            },

            {
                value: player.questions
            },

            {
                value: player.percentage,

                type: "accuracy",

                className: "percentage-stat"
            },

            {
                value: player.banks
            },

            {
                value: formatPoints(player.banked),

                className: "banked-stat"
            }

        ];


        // Generar columnas

        cells.forEach(cell => {

            const td = document.createElement("td");


            if (cell.className) {

                td.className = cell.className;

            }


            // Nombre del participante

            if (cell.type === "player") {

                const name =
                    document.createElement("span");

                name.className = "stats-player-name";

                name.textContent = player.name;

                td.appendChild(name);


                // Identificar al eliminado

                if (isEliminated) {

                    const eliminatedLabel =
                        document.createElement("span");

                    eliminatedLabel.className =
                        "stats-eliminated-label";

                    eliminatedLabel.textContent =
                        "ELIMINADO";

                    td.appendChild(eliminatedLabel);

                }

            }


            // Barra de precisión

            else if (cell.type === "accuracy") {

                const accuracy =
                    document.createElement("div");

                accuracy.className = "stats-accuracy";


                const value =
                    document.createElement("span");

                value.className =
                    "stats-accuracy-value";

                value.textContent =
                    formatPercentage(player.percentage);


                const track =
                    document.createElement("div");

                track.className =
                    "stats-accuracy-track";

                track.setAttribute(
                    "aria-hidden",
                    "true"
                );


                const fill =
                    document.createElement("span");

                fill.className =
                    "stats-accuracy-fill";


                const percentage = Math.max(

                    0,

                    Math.min(
                        100,
                        player.percentage
                    )

                );


                fill.style.width =
                    `${percentage}%`;


                track.appendChild(fill);

                accuracy.appendChild(value);

                accuracy.appendChild(track);

                td.appendChild(accuracy);

            }


            // Columnas normales

            else {

                td.textContent = cell.value;

            }


            row.appendChild(td);

        });


        statsTableBody.appendChild(row);

    });

}



// =========================
// ABRIR VOTACIÓN
// =========================

function openVoting() {

    if (
        !roundFinished ||
        eliminationConfirmed
    ) {

        return;

    }

    selectedEliminationId = null;

    votingRoundTitle.textContent =
        `Ronda ${currentRound + 1}`;

    votingRoundBank.textContent =
        formatPoints(roundBank);

    renderVotingPlayers();

    updateVotingSelection();

    showScreen("voting-screen");

}


// =========================
// PARTICIPANTES DE VOTACIÓN
// =========================

function renderVotingPlayers() {

    votingPlayers.innerHTML = "";

    const activePlayers = players.filter(
        player => player.active
    );

    activePlayers.forEach((player, index) => {

        const card = document.createElement("button");

        card.type = "button";

        card.className = "voting-player-card";

        card.dataset.playerId = player.id;

        card.setAttribute(
            "aria-pressed",
            String(player.id === selectedEliminationId)
        );


        const name = document.createElement("strong");

        name.textContent = player.name;


        const status = document.createElement("span");

        status.textContent =
            player.id === selectedEliminationId
                ? "SELECCIONADO"
                : "EN JUEGO";


        if (player.id === selectedEliminationId) {

            card.classList.add("selected");

        }


        
const keyNumber = document.createElement("span");

keyNumber.className = "voting-key";

keyNumber.textContent =

    index === 9

        ? "0"

        : String(index + 1).padStart(2, "0");


card.appendChild(keyNumber);

card.appendChild(name);

card.appendChild(status);



        card.addEventListener("click", () => {

            selectEliminationPlayer(player.id);

        });


        votingPlayers.appendChild(card);

    });

}


// =========================
// SELECCIONAR ELIMINADO
// =========================

function selectEliminationPlayer(playerId) {

    if (
        !roundFinished ||
        eliminationConfirmed
    ) {

        return;

    }

    const player = players.find(

        player =>
            player.id === playerId &&
            player.active

    );

    if (!player) {

        return;

    }


    selectedEliminationId =
        selectedEliminationId === playerId
            ? null
            : playerId;


    renderVotingPlayers();

    updateVotingSelection();

}


// =========================
// ACTUALIZAR SELECCIÓN
// =========================

function updateVotingSelection() {

    const player = players.find(

        player =>
            player.id === selectedEliminationId &&
            player.active

    );

    votingSelection.textContent =
        player
            ? `Participante seleccionado: ${player.name}`
            : "Ningún participante seleccionado";

    confirmEliminationBtn.disabled =
        !player || eliminationConfirmed;

        votingSelection.classList.toggle(

    "has-selection",

    Boolean(player)

);
}


// =========================
// ANIMACIÓN DE ELIMINACIÓN
// =========================

function playEliminationAnimation() {

    clearEliminationAnimation();

    // Respetar movimiento reducido

    if (

        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches

    ) {

        return;

    }


    eliminationAnimationActive = true;

    revealStatsBtn.disabled = true;


    // Reiniciar la animación

    eliminationScreen.classList.remove(
        "elimination-playing"
    );

    void eliminationScreen.offsetWidth;

    eliminationScreen.classList.add(
        "elimination-playing"
    );


    // Habilitar estadísticas al terminar

    eliminationAnimationTimeout = setTimeout(() => {

        clearEliminationAnimation();

    }, 3000);

}


// =========================
// LIMPIAR ANIMACIÓN
// =========================

function clearEliminationAnimation() {

    clearTimeout(eliminationAnimationTimeout);

    eliminationAnimationTimeout = null;

    eliminationAnimationActive = false;

    eliminationScreen.classList.remove(
        "elimination-playing"
    );

    revealStatsBtn.disabled = false;

}

// =========================
// CONFIRMAR ELIMINACIÓN
// =========================

function confirmElimination() {

    if (
        !roundFinished ||
        eliminationConfirmed ||
        selectedEliminationId === null
    ) {

        return;

    }

    const player = players.find(

        player =>
            player.id === selectedEliminationId &&
            player.active

    );

    if (!player) {

        return;

    }


    const activePlayers = players.filter(
        player => player.active
    );

    if (
        activePlayers.length <=
        GAME_CONFIG.finalistCount
    ) {

        return;

    }


    const roundResult = roundHistory.find(
        round => round.round === currentRound + 1
    );

    if (!roundResult) {

        return;

    }


    const confirmed = confirm(

        `¿Seguro que deseas eliminar a ${player.name}?`

    );

    if (!confirmed) {

        return;

    }


    // Eliminar participante

    player.active = false;

    player.eliminatedRound = currentRound + 1;

    eliminationConfirmed = true;


    // Guardar eliminado en el historial

    roundResult.eliminatedId = player.id;


    // Deshabilitar controles

    confirmEliminationBtn.disabled = true;

    votingBtn.hidden = true;


    // Actualizar tablero

    renderPlayers();

    updateGameDisplay();


    // Mostrar despedida

    eliminatedPlayerName.textContent = player.name;

    showScreen("elimination-screen");

    playEliminationAnimation();

    saveGame();

    console.log(
        `${player.name} fue eliminado en la ronda ${currentRound + 1}.`
    );

}


// =========================
// OBTENER JUGADOR INICIAL
// =========================

function getNextStartingPlayerIndex() {

    // Buscar al mejor clasificado que siga activo

    for (const rankedPlayer of currentRoundRanking) {

        const index = players.findIndex(

            player =>
                player.id === rankedPlayer.id &&
                player.active

        );

        if (index !== -1) {

            return index;

        }

    }


    // Alternativa de seguridad

    return players.findIndex(
        player => player.active
    );

}


// =========================
// REINICIAR ESTADÍSTICAS
// =========================

function resetRoundStats() {

    players.forEach(player => {

        player.roundStats = {

            correct: 0,

            incorrect: 0,

            banked: 0,

            banks: 0

        };

    });

}


// =========================
// CONTINUAR CONCURSO
// =========================

function continueGame() {

    if (
        !roundFinished ||
        !eliminationConfirmed ||
        !statsRevealed
    ) {

        return;

    }

    const activePlayers = players.filter(
        player => player.active
    );


    // Determinar quién inicia la siguiente ronda

    const startingPlayerIndex =
        getNextStartingPlayerIndex();


    // Transferir puntos al banco acumulado

    totalBank += roundBank;

    roundBank = 0;

    chainLevel = 0;


    // Comprobar si llegamos a la final

    if (
        activePlayers.length ===
        GAME_CONFIG.finalistCount
    ) {

        statsRevealed = false;

        currentPlayerIndex = startingPlayerIndex;

        prepareFinal();

        return;

    }


    // Avanzar a la siguiente ronda

    currentRound++;


    // Reiniciar estado del temporizador

    clearInterval(timerInterval);

    timerInterval = null;

    timerDeadline = null;

    timeRemaining = roundTimes[currentRound];

    remainingMilliseconds = timeRemaining * 1000;

    gameRunning = false;

    roundStarted = false;

    roundFinished = false;


    // Reiniciar estado de votación

    selectedEliminationId = null;

    eliminationConfirmed = false;

    statsRevealed = false;


    // Establecer participante inicial

    currentPlayerIndex = startingPlayerIndex;


    // Reiniciar estadísticas de la ronda

    resetRoundStats();

    currentRoundRanking = [];


    // Ocultar botón de votación

    votingBtn.hidden = true;


    // Actualizar tablero

    renderGameBoard();

    updateTimerDisplay();

    showScreen("game-screen");


    console.log(
        `Preparada la ronda ${currentRound + 1}`
    );

}


// =========================
// PREPARAR DUELO FINAL
// =========================


function prepareFinal() {

    finalists = players.filter(
        player => player.active
    );

    if (
        finalists.length !==
        GAME_CONFIG.finalistCount
    ) {

        return;

    }


    // Colocar primero al mejor clasificado

    const startingPlayer =
        players[currentPlayerIndex];

    finalists.sort((a, b) => {

        if (a.id === startingPlayer.id) {

            return -1;

        }

        if (b.id === startingPlayer.id) {

            return 1;

        }

        return 0;

    });


    // Reiniciar el duelo

    resetFinalState();


    // Mostrar nombres

    finalistOneName.textContent =
        finalists[0].name;

    finalistTwoName.textContent =
        finalists[1].name;


    // Mostrar banco acumulado

    finalTotalBank.textContent =
        formatPoints(totalBank);


    // Actualizar pantalla

    updateFinalDisplay();

    showScreen("final-screen");

const finalScreenElement =
    document.getElementById("final-screen");

finalScreenElement.classList.add(
    "final-entrance"
);

setTimeout(() => {

    finalScreenElement.classList.remove(
        "final-entrance"
    );

}, 650);


}


// =========================
// REINICIAR ESTADO FINAL
// =========================

function resetFinalState() {

    finalStarted = false;

    finalFinished = false;

    finalTurn = 0;

    finalMode = "normal";

    finalAnswers = [[], []];

    suddenDeathRound = 1;

    suddenDeathAnswers = [null, null];

    suddenDeathHistory = [];

    winnerId = null;

    victoryMethod = null;

    confettiContainer.innerHTML = "";

}


// =========================
// INICIAR DUELO
// =========================

function startFinal() {

    if (
        finalStarted ||
        finalFinished ||
        finalists.length !== 2
    ) {

        return;

    }

    finalStarted = true;

    updateFinalDisplay();

}


// =========================
// OBTENER ACIERTOS
// =========================

function getFinalScore(index) {

    return finalAnswers[index].filter(
        answer => answer === true
    ).length;

}


// =========================
// LIMPIAR EFECTOS DE LA FINAL
// =========================

function clearFinalFeedback() {

    clearTimeout(finalFeedbackTimeout);

    finalFeedbackTimeout = null;

    finalFeedback.hidden = true;

    finalFeedback.className = "final-feedback";


    finalCards.forEach(card => {

        card.classList.remove(

            "final-answer-correct",

            "final-answer-incorrect"

        );

    });


    finalScoreElements.forEach(score => {

        score.classList.remove(
            "final-score-pulse"
        );

    });

}


// =========================
// MOSTRAR RESPUESTA FINAL
// =========================

function showFinalFeedback(
    playerIndex,
    correct,
    isSuddenDeath = false
) {

    clearFinalFeedback();


    if (

        getActiveScreen() !== "final-screen" ||

        !finalists[playerIndex]

    ) {

        return;

    }


    // Configurar mensaje

    finalFeedbackIcon.textContent =

        correct ? "✓" : "✕";


    finalFeedbackTitle.textContent =

        correct

            ? "¡CORRECTA!"

            : "¡INCORRECTA!";


    finalFeedbackPlayer.textContent =

        finalists[playerIndex].name;


    finalFeedback.classList.add(

        correct

            ? "feedback-correct"

            : "feedback-incorrect"

    );


    finalFeedback.hidden = false;


    // Animar tarjeta de quien respondió

    restartVisualAnimation(

        finalCards[playerIndex],

        correct

            ? "final-answer-correct"

            : "final-answer-incorrect"

    );


    // Animar marcador únicamente si aumentó

    if (correct && !isSuddenDeath) {

        restartVisualAnimation(

            finalScoreElements[playerIndex],

            "final-score-pulse"

        );

    }


    // Ocultar mensaje automáticamente

    finalFeedbackTimeout = setTimeout(() => {

        clearFinalFeedback();

    }, 850);

}

// =========================
// REGISTRAR RESPUESTA
// =========================


function registerFinalAnswer(correct) {

    if (!finalStarted || finalFinished) {

        return;

    }


    // Guardar quién está respondiendo

    const answeringPlayerIndex = finalTurn;


    // Registrar respuesta de muerte súbita

    if (finalMode === "sudden-death") {

        registerSuddenDeathAnswer(correct);


        showFinalFeedback(

            answeringPlayerIndex,

            correct,

            true

        );

        return;

    }


    // Evitar preguntas adicionales

    if (

        finalAnswers[finalTurn].length >=

        GAME_CONFIG.finalQuestions

    ) {

        return;

    }


    // Guardar respuesta

    finalAnswers[finalTurn].push(correct);


    // Comprobar si ambos terminaron

    const bothFinished = finalAnswers.every(

        answers =>

            answers.length >=

            GAME_CONFIG.finalQuestions

    );


    if (bothFinished) {

        evaluateFinal();

    } else {

        // Alternar participante

        finalTurn = 1 - finalTurn;

    }


    // Actualizar tablero

    updateFinalDisplay();


    // Mostrar animación

    showFinalFeedback(

        answeringPlayerIndex,

        correct,

        false

    );

}



// =========================
// EVALUAR RESULTADO FINAL
// =========================

function evaluateFinal() {

    const scoreOne = getFinalScore(0);

    const scoreTwo = getFinalScore(1);


    if (scoreOne > scoreTwo) {

        finishFinal(0, "normal");

    } else if (scoreTwo > scoreOne) {

        finishFinal(1, "normal");

    } else {

        startSuddenDeath();

    }

}


// =========================
// INICIAR MUERTE SÚBITA
// =========================

function startSuddenDeath() {

    finalMode = "sudden-death";

    finalTurn = 0;

    suddenDeathRound = 1;

    suddenDeathAnswers = [null, null];

    suddenDeathHistory = [];

    console.log("Comienza la muerte súbita.");

}


// =========================
// RESPUESTA DE MUERTE SÚBITA
// =========================

function registerSuddenDeathAnswer(correct) {

    if (
        !finalStarted ||
        finalFinished ||
        finalMode !== "sudden-death"
    ) {

        return;

    }


    // Guardar respuesta del participante

    suddenDeathAnswers[finalTurn] = correct;


    // Esperar a que ambos respondan

    if (
        suddenDeathAnswers[0] === null ||
        suddenDeathAnswers[1] === null
    ) {

        finalTurn = 1 - finalTurn;

        updateFinalDisplay();

        return;

    }


    // Guardar historial del desempate

    suddenDeathHistory.push({

        round: suddenDeathRound,

        answers: [...suddenDeathAnswers]

    });


    // Evaluar las dos respuestas

    const answerOne = suddenDeathAnswers[0];

    const answerTwo = suddenDeathAnswers[1];


    if (answerOne !== answerTwo) {

        const winnerIndex =
            answerOne === true ? 0 : 1;

        finishFinal(
            winnerIndex,
            "sudden-death"
        );

    } else {

        // Ambos acertaron o ambos fallaron

        suddenDeathRound++;

        suddenDeathAnswers = [null, null];

        finalTurn = 0;

    }


    updateFinalDisplay();

}


// =========================
// FINALIZAR DUELO
// =========================

function finishFinal(winnerIndex, method) {

    if (finalFinished) {

        return;

    }

    finalFinished = true;

    winnerId = finalists[winnerIndex].id;

    victoryMethod = method;


    console.log(

        `Ganador: ${finalists[winnerIndex].name}`

    );

    console.log(

        "Método de victoria:", victoryMethod

    );

}


// =========================
// INDICADORES DE RESPUESTAS
// =========================

function renderFinalAnswers(index) {

    const container =
        finalAnswerElements[index];

    container.innerHTML = "";


    for (
        let i = 0;
        i < GAME_CONFIG.finalQuestions;
        i++
    ) {

        const dot = document.createElement("span");

        dot.className = "final-answer-dot";


        const answer = finalAnswers[index][i];


        if (answer === true) {

            dot.classList.add("correct");

            dot.textContent = "✓";

            dot.title = "Respuesta correcta";

        } else if (answer === false) {

            dot.classList.add("incorrect");

            dot.textContent = "✕";

            dot.title = "Respuesta incorrecta";

        } else {

            dot.textContent = "–";

            dot.title = "Pregunta pendiente";

        }


        container.appendChild(dot);

    }

}


// =========================
// ACTUALIZAR DUELO FINAL
// =========================

function updateFinalDisplay() {

    const isSuddenDeath =
        finalMode === "sudden-death";

    document.getElementById("final-screen")
    .classList.toggle(

        "sudden-death-mode",

        isSuddenDeath

    );    


    // Actualizar título

    finalTitle.textContent =
        isSuddenDeath
            ? "MUERTE SÚBITA"
            : "EL DUELO FINAL";


    // Actualizar información general

    if (finalFinished) {

        finalStatus.textContent =
            "¡El duelo ha terminado!";

    } else if (!finalStarted) {

        finalStatus.textContent =
            "Cinco preguntas por finalista";

    } else if (isSuddenDeath) {

        finalStatus.textContent =
            "Una pregunta para cada finalista";

    } else {

        finalStatus.textContent =
            "Responde correctamente para ganar";

    }


    // Actualizar tarjetas

    finalists.forEach((player, index) => {

        const isCurrent =
            !finalFinished &&
            finalTurn === index;


        finalCards[index].classList.toggle(

            "finalist-current",

            isCurrent

        );


        finalStatusElements[index].textContent =
            isCurrent
                ? "EN TURNO"
                : `FINALISTA ${index + 1}`;


        finalScoreElements[index].textContent =
            getFinalScore(index);


        finalProgressElements[index].textContent =

            `${finalAnswers[index].length} de ${GAME_CONFIG.finalQuestions} preguntas`;


        renderFinalAnswers(index);

    });


    // Actualizar turno actual

    if (finalFinished) {

        finalQuestionNumber.textContent =
            "DUELO FINALIZADO";

        finalCurrentPlayer.textContent =
            "¡Tenemos ganador!";

    } else {

        finalCurrentPlayer.textContent =
            finalists[finalTurn].name;


        finalQuestionNumber.textContent =
            isSuddenDeath

                ? `Desempate ${suddenDeathRound}`

                : `Pregunta ${finalAnswers[finalTurn].length + 1} de ${GAME_CONFIG.finalQuestions}`;

    }


    // Mostrar muerte súbita

    suddenDeathPanel.hidden =
        !isSuddenDeath;


    if (isSuddenDeath) {

        updateSuddenDeathDisplay();

    }


    // Actualizar botones

    finalStartBtn.hidden =
        finalStarted || finalFinished;


    finalCorrectBtn.disabled =
        !finalStarted || finalFinished;


    finalIncorrectBtn.disabled =
        !finalStarted || finalFinished;


    showWinnerBtn.hidden =
        !finalFinished;

}


// =========================
// MOSTRAR MUERTE SÚBITA
// =========================

function updateSuddenDeathDisplay() {

    suddenDeathNumber.textContent =
        `Desempate ${suddenDeathRound}`;


    suddenDeathAnswers.forEach(
        (answer, index) => {

            let result = "Pendiente";

            if (answer === true) {

                result = "✓ Correcta";

            } else if (answer === false) {

                result = "✕ Incorrecta";

            }


            suddenResultElements[index].textContent =

                `${finalists[index].name}: ${result}`;

        }
    );


suddenResultElements.forEach((element, index) => {

    const answer = suddenDeathAnswers[index];

    element.classList.toggle(

        "sudden-correct",

        answer === true

    );

    element.classList.toggle(

        "sudden-incorrect",

        answer === false

    );

});

}


// =========================
// REVELAR GANADOR
// =========================

function showWinner() {

    if (!finalFinished || winnerId === null) {

        return;

    }


    const winner = finalists.find(

        player => player.id === winnerId

    );

    if (!winner) {

        return;

    }


    // Nombre del ganador

    winnerName.textContent =
        winner.name;


    // Marcador original de la final

    winnerFinalResult.textContent =

        `${finalists[0].name} ${getFinalScore(0)} - ${getFinalScore(1)} ${finalists[1].name}`;


    // Método de victoria

    winnerVictoryMethod.textContent =

        victoryMethod === "sudden-death"

            ? `Victoria en muerte súbita — Desempate ${suddenDeathRound}`

            : "Victoria en el duelo final";


    // Banco acumulado

    winnerTotalBank.textContent =
        formatPoints(totalBank);


    // Mostrar pantalla

    showScreen("winner-screen");


    // Celebración

    launchConfetti();

}



// =========================
// CONFETI DE CELEBRACIÓN
// =========================

function launchConfetti() {

    confettiContainer.innerHTML = "";


    // Respetar movimiento reducido

    if (

        window.matchMedia(

            "(prefers-reduced-motion: reduce)"

        ).matches

    ) {

        return;

    }


    // Colores de Idolly Project

    const colors = [

        "#A979A9",

        "#C69BC4",

        "#DFC3DF",

        "#E8C477",

        "#FFE9A8",

        "#FFFFFF"

    ];


    // Cantidad de partículas

    const particleCount = 180;

    const fragment =
        document.createDocumentFragment();


    for (let i = 0; i < particleCount; i++) {

        const piece =
            document.createElement("span");

        piece.className = "confetti-piece";


        // Posición horizontal

        piece.style.left =

            `${Math.random() * 100}%`;


        // Tamaño

        const size =

            5 + Math.random() * 9;

        piece.style.width =

            `${size}px`;

        piece.style.height =

            `${size * 1.5}px`;


        // Color

        piece.style.backgroundColor =

            colors[

                Math.floor(

                    Math.random() * colors.length

                )

            ];


        // Diferentes formas

        const shape = Math.random();

        if (shape < 0.25) {

            piece.style.borderRadius = "50%";

            piece.style.height = `${size}px`;

        } else if (shape < 0.5) {

            piece.style.clipPath =

                "polygon(50% 0%, 65% 35%, 100% 50%, 65% 65%, 50% 100%, 35% 65%, 0% 50%, 35% 35%)";

        } else {

            piece.style.borderRadius = "2px";

        }


        // Desplazamiento lateral

        piece.style.setProperty(

            "--confetti-drift",

            `${Math.random() * 240 - 120}px`

        );


        // Rotación

        piece.style.setProperty(

            "--confetti-rotation",

            `${Math.random() * 1440 - 720}deg`

        );


        // Duración

        piece.style.animationDuration =

            `${3 + Math.random() * 4}s`;


        // Sincronizar con el nombre del ganador

        piece.style.animationDelay =

            `${0.9 + Math.random() * 2.2}s`;


        // Eliminar partícula al finalizar

        piece.addEventListener(

            "animationend",

            () => piece.remove(),

            { once: true }

        );


        fragment.appendChild(piece);

    }


    // Insertar todas las partículas juntas

    confettiContainer.appendChild(fragment);

}



// =========================
// NUEVA PARTIDA
// =========================

function requestNewGame() {

    const confirmed = confirm(

        "¿Deseas comenzar una nueva partida? Se perderán los resultados de la partida actual."

    );

    if (!confirmed) {

        return;

    }

    gameSessionActive = false;

    deleteSavedGame();

    controlsHidden = false;

    applyControlsVisibility();


    clearInterval(timerInterval);

    timerInterval = null;

    timerDeadline = null;

    gameRunning = false;


    resetFinalState();

    finalists = [];


    // Restaurar configuración

    renderSetup();


    // Regresar al inicio

    showScreen("start-screen");
    updateSavedGameInfo();

}


// =========================
// OBTENER PANTALLA ACTUAL
// =========================

function getActiveScreen() {

    const screen =
        document.querySelector(".screen.active");

    return screen ? screen.id : null;

}


// =========================
// OCULTAR CONTROLES
// =========================

function toggleControls() {

    controlsHidden = !controlsHidden;

    applyControlsVisibility();

}


// =========================
// APLICAR VISIBILIDAD
// =========================

function applyControlsVisibility() {

    document.body.classList.toggle(

        "controls-hidden",

        controlsHidden

    );

}


// =========================
// ATAJOS DE TECLADO
// =========================

function handleKeyboard(event) {

    // Ignorar teclas mantenidas

    if (event.repeat) {

        return;

    }


    // Ignorar combinaciones del navegador

    if (
        event.ctrlKey ||
        event.altKey ||
        event.metaKey
    ) {

        return;

    }


    // No interferir con los campos de texto

    const target = event.target;

    if (
        target.matches(
            "input, textarea, select"
        ) ||
        target.isContentEditable
    ) {

        return;

    }


    const key = event.key.toLowerCase();

    const screen = getActiveScreen();


    // Ocultar controles

    if (key === "h") {

        event.preventDefault();

        toggleControls();

        return;

    }


    // Control de las rondas

    if (screen === "game-screen") {

        handleRoundKeyboard(event, key);

        return;

    }


    // Control de votación

    if (screen === "voting-screen") {

        handleVotingKeyboard(event, key);

        return;

    }


    // Control del duelo final

    if (screen === "final-screen") {

        handleFinalKeyboard(event, key);

        return;

    }


    // Continuar entre pantallas

    if (key === "enter") {

        if (screen === "elimination-screen") {

            event.preventDefault();

            showRoundStats();

        }

        if (screen === "stats-screen") {

            event.preventDefault();

            continueGame();

        }

    }

}


// =========================
// TECLADO DURANTE LAS RONDAS
// =========================

function handleRoundKeyboard(event, key) { if (countdownActive) {

    event.preventDefault();

    return;

}

    switch (key) {

        case "c":

            event.preventDefault();

            registerCorrectAnswer();

            break;


        case "x":

            event.preventDefault();

            registerIncorrectAnswer();

            break;


        case "b":

            event.preventDefault();

            registerBank();

            break;


        case " ":

            event.preventDefault();

            if (!roundStarted) {

                startRound();

            } else if (!roundFinished) {

                togglePause();

            }

            break;


        case "f":

            event.preventDefault();

            requestEndRound();

            break;


        case "enter":

            event.preventDefault();

            if (roundFinished) {

                openVoting();

            }

            break;

    }

}


// =========================
// TECLADO DURANTE VOTACIÓN
// =========================


function handleVotingKeyboard(event, key) {

    const activePlayers = players.filter(

        player => player.active

    );


    if (/^[0-9]$/.test(key)) {

        event.preventDefault();

        const index = key === "0"

            ? 9

            : Number(key) - 1;


        const player = activePlayers[index];

        if (player) {

            selectEliminationPlayer(player.id);

        }

    }


    if (key === "enter") {

        event.preventDefault();

        confirmElimination();

    }


    if (key === "escape") {

        event.preventDefault();

        if (!eliminationConfirmed) {

            showScreen("game-screen");

        }

    }

}



// =========================
// TECLADO DURANTE LA FINAL
// =========================

function handleFinalKeyboard(event, key) {

    switch (key) {

        case "c":

            event.preventDefault();

            registerFinalAnswer(true);

            break;


        case "x":

            event.preventDefault();

            registerFinalAnswer(false);

            break;


        case " ":

            event.preventDefault();

            startFinal();

            break;


        case "enter":

            event.preventDefault();

            if (finalFinished) {

                showWinner();

            }

            break;

    }

}


// =========================
// GUARDAR PARTIDA
// =========================

function saveGame() {

    if (
        !gameSessionActive ||
        restoringGame
    ) {

        return;

    }


    const screen = getActiveScreen();


    // No guardar pantallas de configuración

    if (
        screen === "start-screen" ||
        screen === "setup-screen"
    ) {

        return;

    }


    // Calcular tiempo exacto restante

    const savedMilliseconds = gameRunning

        ? Math.max(
            0,
            timerDeadline - Date.now()
        )

        : remainingMilliseconds;


    const saveData = {

        version: 1,

        savedAt: Date.now(),

        screen: screen,

        players: players,

        roundTimes: roundTimes,

        currentRound: currentRound,

        currentPlayerIndex: currentPlayerIndex,

        chainLevel: chainLevel,

        roundBank: roundBank,

        totalBank: totalBank,

        timeRemaining:
            Math.ceil(savedMilliseconds / 1000),

        remainingMilliseconds:
            savedMilliseconds,

        roundStarted: roundStarted,

        roundFinished: roundFinished,

        roundHistory: roundHistory,

        currentRoundRanking: currentRoundRanking,

        selectedEliminationId:
            selectedEliminationId,

        eliminationConfirmed:
            eliminationConfirmed,

        statsRevealed: statsRevealed,

        finalistIds:
            finalists.map(player => player.id),

        finalStarted: finalStarted,

        finalFinished: finalFinished,

        finalTurn: finalTurn,

        finalMode: finalMode,

        finalAnswers: finalAnswers,

        suddenDeathRound: suddenDeathRound,

        suddenDeathAnswers: suddenDeathAnswers,

        suddenDeathHistory: suddenDeathHistory,

        winnerId: winnerId,

        victoryMethod: victoryMethod,

        controlsHidden: controlsHidden

    };


    try {

        localStorage.setItem(

            GAME_CONFIG.saveKey,

            JSON.stringify(saveData)

        );

    } catch (error) {

        console.error(
            "No se pudo guardar la partida:",
            error
        );

    }

}


// =========================
// LEER PARTIDA GUARDADA
// =========================


function readSavedGame() {

    try {

        const raw = localStorage.getItem(
            GAME_CONFIG.saveKey
        );

        if (!raw) {

            return null;

        }

        const data = JSON.parse(raw);


        // Validar estructura general

        if (

            data.version !== 1 ||

            !Array.isArray(data.players) ||

            data.players.length < GAME_CONFIG.minPlayers ||

            data.players.length > GAME_CONFIG.maxPlayers ||

            !Array.isArray(data.roundTimes) ||

            data.roundTimes.length !==
                data.players.length -
                GAME_CONFIG.finalistCount ||

            !Number.isInteger(data.currentRound) ||

            data.currentRound < 0 ||

            !Array.isArray(data.roundHistory) ||

            !Array.isArray(data.finalistIds) ||

            !Array.isArray(data.finalAnswers)

        ) {

            return null;

        }


        // Validar duración de las rondas

        if (!data.roundTimes.every(seconds =>

            Number.isInteger(seconds) &&
            seconds >= 10 &&
            seconds <= 600

        )) {

            return null;

        }


        const validScreens = [

            "game-screen",

            "voting-screen",

            "elimination-screen",

            "stats-screen",

            "final-screen",

            "winner-screen"

        ];


        if (!validScreens.includes(data.screen)) {

            return null;

        }


        // Validar partidas con rondas

        if (data.roundTimes.length > 0) {

            if (data.currentRound >= data.roundTimes.length) {

                return null;

            }

        } else {

            // Partidas directas al duelo final

            if (

                data.currentRound !== 0 ||

                !["final-screen", "winner-screen"]
                    .includes(data.screen)

            ) {

                return null;

            }

        }


        return data;

    } catch (error) {

        console.error(
            "No se pudo leer la partida:",
            error
        );

        return null;

    }

}



// =========================
// ELIMINAR PARTIDA GUARDADA
// =========================

function deleteSavedGame() {

    try {

        localStorage.removeItem(

            GAME_CONFIG.saveKey

        );

    } catch (error) {

        console.error(error);

    }

}


// =========================
// MOSTRAR PARTIDA DISPONIBLE
// =========================

function updateSavedGameInfo() {

    const data = readSavedGame();


    resumeGameBtn.hidden = !data;

    savedGameInfo.hidden = !data;


    if (!data) {

        savedGameInfo.textContent = "";

        return;

    }


    const activeCount = data.players.filter(

        player => player.active

    ).length;


    let stage = `Ronda ${data.currentRound + 1}`;


    if (data.screen === "final-screen") {

        stage = "Duelo final";

    }

    if (data.screen === "winner-screen") {

        stage = "Concurso finalizado";

    }


    savedGameInfo.textContent =

        `${stage} · ${activeCount} participantes activos · ${formatPoints(data.totalBank + data.roundBank)} puntos`;

}


// =========================
// INICIAR GUARDADO AUTOMÁTICO
// =========================

function startAutoSave() {

    clearInterval(autoSaveInterval);

    autoSaveInterval = setInterval(

        saveGame,

        1000

    );

}


// =========================
// RECUPERAR PARTIDA
// =========================

function restoreGame() {

    const data = readSavedGame();

    if (!data) {

        alert(
            "No hay una partida válida para recuperar."
        );

        return;

    }


    restoringGame = true;

    gameSessionActive = false;


    // Detener temporizadores anteriores

    clearInterval(timerInterval);

    timerInterval = null;

    timerDeadline = null;

    gameRunning = false;


    // Recuperar estado de las rondas

    players = data.players;

    roundTimes = data.roundTimes;

    currentRound = data.currentRound;

    currentPlayerIndex =
        data.currentPlayerIndex;

    chainLevel = data.chainLevel;

    roundBank = data.roundBank;

    totalBank = data.totalBank;

    timeRemaining = data.timeRemaining;

    remainingMilliseconds =
        data.remainingMilliseconds;

    roundStarted = data.roundStarted;

    roundFinished = data.roundFinished;


    // Recuperar estadísticas

    roundHistory = data.roundHistory;

    currentRoundRanking =
        data.currentRoundRanking;


    // Recuperar votación

    selectedEliminationId =
        data.selectedEliminationId;

    eliminationConfirmed =
        data.eliminationConfirmed;

    statsRevealed =
        data.statsRevealed;


    // Recuperar referencias de finalistas

    finalists = data.finalistIds

        .map(id => players.find(
            player => player.id === id
        ))

        .filter(Boolean);


    // Recuperar duelo final

    finalStarted = data.finalStarted;

    finalFinished = data.finalFinished;

    finalTurn = data.finalTurn;

    finalMode = data.finalMode;

    finalAnswers = data.finalAnswers;

    suddenDeathRound =
        data.suddenDeathRound;

    suddenDeathAnswers =
        data.suddenDeathAnswers;

    suddenDeathHistory =
        data.suddenDeathHistory;

    winnerId = data.winnerId;

    victoryMethod = data.victoryMethod;


    // Recuperar visibilidad de controles

    controlsHidden = data.controlsHidden;

    applyControlsVisibility();


    // Actualizar tablero principal

    votingBtn.hidden =

        !roundFinished ||
        eliminationConfirmed;


    renderGameBoard();

    updateTimerDisplay();


    // Restaurar pantalla correspondiente

    restoreSavedScreen(data.screen);


    // Reactivar guardado automático

    restoringGame = false;

    gameSessionActive = true;


    // Si se guardó justo al agotarse el tiempo

    if (
        data.screen === "game-screen" &&
        roundStarted &&
        !roundFinished &&
        remainingMilliseconds <= 0
    ) {

        finishRound();

    }


    saveGame();

}


// =========================
// RECUPERAR PANTALLA
// =========================

function restoreSavedScreen(screen) {

    switch (screen) {

        case "game-screen":

            showScreen("game-screen");

            break;


        case "voting-screen":

            votingRoundTitle.textContent =
                `Ronda ${currentRound + 1}`;

            votingRoundBank.textContent =
                formatPoints(roundBank);

            renderVotingPlayers();

            updateVotingSelection();

            showScreen("voting-screen");

            break;


        case "elimination-screen":

            const result = roundHistory.find(

                round =>
                    round.round === currentRound + 1

            );

            const eliminated = players.find(

                player =>
                    player.id === result?.eliminatedId

            );

            eliminatedPlayerName.textContent =

                eliminated
                    ? eliminated.name
                    : "—";

            showScreen("elimination-screen");

            break;


        case "stats-screen":

            showRoundStats();

            break;


        case "final-screen":

            restoreFinalDisplay();

            showScreen("final-screen");

            break;


        case "winner-screen":

            restoreFinalDisplay();

            showWinner();

            break;


        default:

            showScreen("game-screen");

            break;

    }

}


// =========================
// RECUPERAR TABLERO FINAL
// =========================

function restoreFinalDisplay() {

    if (finalists.length !== 2) {

        return;

    }


    finalistOneName.textContent =
        finalists[0].name;

    finalistTwoName.textContent =
        finalists[1].name;

    finalTotalBank.textContent =
        formatPoints(totalBank);


    updateFinalDisplay();

}

function scheduleSave() {

    queueMicrotask(saveGame);

}

// =========================
// EVENTOS
// =========================

startBtn.addEventListener("click", () => {

    if (readSavedGame()) {

        const confirmed = confirm(

            "Existe una partida guardada. Si comienzas otra, se reemplazará. ¿Deseas continuar?"

        );

        if (!confirmed) {

            return;

        }

    }

    showScreen("setup-screen");

});

backBtn.addEventListener("click", () => {

    showScreen("start-screen");

});

playBtn.addEventListener("click", startGame);

// Controles de la ronda

startRoundBtn.addEventListener(
    "click",
    startRound
);

pauseRoundBtn.addEventListener(
    "click",
    togglePause
);

endRoundBtn.addEventListener(
    "click",
    requestEndRound
);


// Controles de respuestas

correctBtn.addEventListener(
    "click",
    registerCorrectAnswer
);

incorrectBtn.addEventListener(
    "click",
    registerIncorrectAnswer
);

bankBtn.addEventListener(
    "click",
    registerBank
);


// =========================
// CONTROLES DE VOTACIÓN
// =========================

votingBtn.addEventListener(
    "click",
    openVoting
);

votingBackBtn.addEventListener("click", () => {

    if (!eliminationConfirmed) {

        showScreen("game-screen");

    }

});

confirmEliminationBtn.addEventListener(
    "click",
    confirmElimination
);


// =========================
// CONTROLES DE ELIMINACIÓN
// =========================

revealStatsBtn.addEventListener(
    "click",
    showRoundStats
);


// =========================
// CONTINUAR CONCURSO
// =========================

nextRoundBtn.addEventListener(
    "click",
    continueGame
);


// =========================
// CONTROLES DEL DUELO FINAL
// =========================

finalStartBtn.addEventListener(
    "click",
    startFinal
);


finalCorrectBtn.addEventListener("click", () => {

    registerFinalAnswer(true);

});


finalIncorrectBtn.addEventListener("click", () => {

    registerFinalAnswer(false);

});


// =========================
// CONTROLES DEL GANADOR
// =========================

showWinnerBtn.addEventListener(
    "click",
    showWinner
);


newGameBtn.addEventListener(
    "click",
    requestNewGame
);

document.addEventListener(
    "keydown",
    handleKeyboard
);

document.addEventListener(
    "click",
    scheduleSave
);

document.addEventListener(
    "keydown",
    scheduleSave
);

window.addEventListener(
    "pagehide",
    saveGame
);

document.addEventListener(
    "visibilitychange",
    () => {

        if (document.hidden) {

            saveGame();

        }

    }
);

resumeGameBtn.addEventListener(
    "click",
    restoreGame
);


playerCountInput.addEventListener("input", () => {

    changePlayerCount(playerCountInput.value);

});


decreasePlayersBtn.addEventListener("click", () => {

    changePlayerCount(selectedPlayerCount - 1);

});


increasePlayersBtn.addEventListener("click", () => {

    changePlayerCount(selectedPlayerCount + 1);

});


renderSetup();

updateSavedGameInfo();

startAutoSave();

syncGameMusic();

setInterval(syncGameMusic, 100);