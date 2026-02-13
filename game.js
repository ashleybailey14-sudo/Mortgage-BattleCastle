// ==========================================
// TOPIC CONFIGURATION
// ==========================================
const TOPIC_CONFIG = {
    marketing: { name: 'Marketing', icon: '📢' },
    product:   { name: 'Product Knowledge', icon: '📋' },
    bank:      { name: 'The Bank', icon: '🏦' },
    events:    { name: 'Current Events', icon: '📰' },
    random:    { name: 'Random', icon: '🎲' }
};

// ==========================================
// DIFFICULTY CONFIGURATION
// ==========================================
const DIFFICULTY_CONFIG = {
    easy:       { gridSize: 10, name: 'Easy',       icon: '🟢' },
    medium:     { gridSize: 13, name: 'Medium',     icon: '🟡' },
    hard:       { gridSize: 16, name: 'Hard',       icon: '🟠' },
    impossible: { gridSize: 20, name: 'Impossible',  icon: '🔴' }
};

const TARGET_ZONE_SIZE = 3;

// ==========================================
// POINTS CONFIGURATION
// ==========================================
const POINTS_CONFIG = {
    easy: 1,
    medium: 2,
    hard: 3,
    impossible: 5
};

const STORAGE_KEY = 'castleSiegePoints';

// ==========================================
// GAME STATE
// ==========================================
let gameState = {
    selectedTopic: null,
    selectedDifficulty: 'easy',
    gridSize: 10,
    activeQuestions: [],
    correctAnswers: 0,
    availableShots: 0,
    currentStreak: 0,
    bestStreak: 0,
    destroyedBlocks: 0,
    currentQuestion: null,
    usedQuestions: [],
    questionNumber: 0,
    targetZone: { row: 0, col: 0 },
    gridState: [],
    canClickGrid: false,
    pointsAwarded: false
};

// ==========================================
// HOME SCREEN
// ==========================================
function showHomeScreen() {
    document.getElementById('home-screen').classList.remove('hidden');
    document.getElementById('game-screen').classList.add('hidden');
    document.getElementById('victory-modal').classList.add('hidden');
    document.getElementById('page-subtitle').textContent = 'Home Loan Training Challenge';

    // Show question counts for each topic
    const topics = ['marketing', 'product', 'bank', 'events'];
    topics.forEach(topic => {
        const count = questions.filter(q => q.topic === topic).length;
        const el = document.getElementById(`count-${topic}`);
        if (el) el.textContent = `${count} questions`;
    });
    const totalEl = document.getElementById('count-random');
    if (totalEl) totalEl.textContent = `${questions.length} questions`;

    // Restore difficulty selection highlight
    highlightDifficulty(gameState.selectedDifficulty);

    // Update points total display
    renderPointsTotal();
}

// ==========================================
// DIFFICULTY SELECTION
// ==========================================
function selectDifficulty(difficulty) {
    gameState.selectedDifficulty = difficulty;
    gameState.gridSize = DIFFICULTY_CONFIG[difficulty].gridSize;
    highlightDifficulty(difficulty);
}

function highlightDifficulty(difficulty) {
    document.querySelectorAll('.difficulty-card').forEach(card => {
        card.classList.remove('active');
    });
    const activeCard = document.querySelector(`.difficulty-card[data-difficulty="${difficulty}"]`);
    if (activeCard) activeCard.classList.add('active');
}

// ==========================================
// POINTS SYSTEM (localStorage)
// ==========================================
function loadPoints() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? parseInt(data, 10) || 0 : 0;
    } catch (e) {
        return 0;
    }
}

function savePoints(total) {
    try {
        localStorage.setItem(STORAGE_KEY, total);
    } catch (e) {
        // Silently fail if localStorage unavailable
    }
}

function awardPoints() {
    if (gameState.pointsAwarded) return 0;
    const points = POINTS_CONFIG[gameState.selectedDifficulty];
    const currentTotal = loadPoints();
    savePoints(currentTotal + points);
    gameState.pointsAwarded = true;
    return points;
}

function renderPointsTotal() {
    const el = document.getElementById('points-total');
    if (el) el.textContent = loadPoints();
}

// ==========================================
// TOPIC SELECTION
// ==========================================
function selectTopic(topic) {
    gameState.selectedTopic = topic;

    // Apply difficulty setting
    const diffConfig = DIFFICULTY_CONFIG[gameState.selectedDifficulty];
    gameState.gridSize = diffConfig.gridSize;

    // Filter questions by topic, or use all for random
    if (topic === 'random') {
        gameState.activeQuestions = [...questions];
    } else {
        gameState.activeQuestions = questions.filter(q => q.topic === topic);
    }

    // Update topic label in game screen
    const config = TOPIC_CONFIG[topic];
    const diffLabel = `${diffConfig.icon} ${diffConfig.name}`;
    document.getElementById('current-topic-label').textContent = `${config.icon} ${config.name}  ·  ${diffLabel}`;
    document.getElementById('page-subtitle').textContent = config.name;

    // Switch screens
    document.getElementById('home-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');

    // Reset and start game
    resetGameState();
    initGame();
}

// ==========================================
// RESET GAME STATE
// ==========================================
function resetGameState() {
    gameState.correctAnswers = 0;
    gameState.availableShots = 0;
    gameState.currentStreak = 0;
    gameState.bestStreak = 0;
    gameState.destroyedBlocks = 0;
    gameState.currentQuestion = null;
    gameState.usedQuestions = [];
    gameState.questionNumber = 0;
    gameState.targetZone = { row: 0, col: 0 };
    gameState.gridState = Array(gameState.gridSize).fill().map(() => Array(gameState.gridSize).fill('intact'));
    gameState.canClickGrid = false;
    gameState.pointsAwarded = false;

    // Clear notifications
    document.getElementById('power-up-container').innerHTML = '';
    document.getElementById('hint-container').innerHTML = '';
}

// ==========================================
// GAME INITIALIZATION
// ==========================================
function initGame() {
    // Generate random 3x3 target zone within the grid
    const maxPos = gameState.gridSize - TARGET_ZONE_SIZE;
    gameState.targetZone.row = Math.floor(Math.random() * maxPos);
    gameState.targetZone.col = Math.floor(Math.random() * maxPos);

    console.log('Target zone:', gameState.targetZone); // Debug helper

    createGrid();
    loadQuestion();
    updateStats();
}

// ==========================================
// GRID CREATION
// ==========================================
function createGrid() {
    const grid = document.getElementById('castle-grid');
    grid.innerHTML = '';

    const size = gameState.gridSize;
    const totalBlocks = size * size;

    // Set grid columns dynamically based on difficulty
    grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

    // Adjust gap for larger grids
    if (size >= 16) {
        grid.style.gap = '1px';
    } else {
        grid.style.gap = '2px';
    }

    for (let i = 0; i < totalBlocks; i++) {
        const block = document.createElement('div');
        block.className = 'castle-block';
        block.dataset.index = i;
        block.addEventListener('click', handleBlockClick);
        grid.appendChild(block);
    }
}

// ==========================================
// BLOCK CLICK HANDLER
// ==========================================
function handleBlockClick(e) {
    if (!gameState.canClickGrid || gameState.availableShots === 0) {
        return;
    }

    const index = parseInt(e.target.dataset.index);
    const row = Math.floor(index / gameState.gridSize);
    const col = index % gameState.gridSize;

    // Can't click already used blocks
    if (gameState.gridState[row][col] !== 'intact') {
        return;
    }

    // Use a shot
    gameState.availableShots--;

    // Check if in target zone
    const inTarget = row >= gameState.targetZone.row &&
                   row < gameState.targetZone.row + TARGET_ZONE_SIZE &&
                   col >= gameState.targetZone.col &&
                   col < gameState.targetZone.col + TARGET_ZONE_SIZE;

    if (inTarget) {
        // Hit! Open the gate
        gameState.gridState[row][col] = 'fallen';
        e.target.classList.add('fallen');
        gameState.destroyedBlocks++;

        // Check for victory
        if (gameState.destroyedBlocks === TARGET_ZONE_SIZE * TARGET_ZONE_SIZE) {
            setTimeout(showVictory, 800);
        }
    } else {
        // Miss - darken the block
        gameState.gridState[row][col] = 'miss';
        e.target.classList.add('miss');
    }

    updateStats();

    // If out of shots, load next question
    if (gameState.availableShots === 0) {
        gameState.canClickGrid = false;
        setTimeout(loadQuestion, 1200);
    }
}

// ==========================================
// QUESTION LOADING
// ==========================================
function loadQuestion() {
    const pool = gameState.activeQuestions;

    // Reset question pool if exhausted
    if (gameState.usedQuestions.length === pool.length) {
        gameState.usedQuestions = [];
    }

    // Pick random unused question from active pool
    let questionIndex;
    do {
        questionIndex = Math.floor(Math.random() * pool.length);
    } while (gameState.usedQuestions.includes(questionIndex));

    gameState.usedQuestions.push(questionIndex);
    const originalQuestion = pool[questionIndex];
    gameState.questionNumber++;

    // Create shuffled version of the question with answer randomization
    const shuffledAnswers = shuffleAnswers(originalQuestion.answers, originalQuestion.correct);
    gameState.currentQuestion = {
        ...originalQuestion,
        shuffledAnswers: shuffledAnswers.answers,
        shuffledCorrect: shuffledAnswers.correctIndex
    };

    // Update UI
    document.getElementById('question-number').textContent = `Question #${gameState.questionNumber}`;
    document.getElementById('question-category').textContent = gameState.currentQuestion.category;
    document.getElementById('question-text').textContent = gameState.currentQuestion.question;

    // Create answer buttons with shuffled answers
    const answersContainer = document.getElementById('answers');
    answersContainer.innerHTML = '';

    gameState.currentQuestion.shuffledAnswers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.addEventListener('click', () => handleAnswer(index, btn));
        answersContainer.appendChild(btn);
    });

    // Clear feedback
    document.getElementById('feedback').innerHTML = '';
    gameState.canClickGrid = false;
}

// ==========================================
// SHUFFLE ANSWERS HELPER
// ==========================================
function shuffleAnswers(answers, correctIndex) {
    // Create array of indices
    const indices = answers.map((_, i) => i);

    // Fisher-Yates shuffle algorithm
    for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
    }

    // Map answers to new positions
    const shuffledAnswers = indices.map(i => answers[i]);

    // Find new position of correct answer
    const newCorrectIndex = indices.indexOf(correctIndex);

    return {
        answers: shuffledAnswers,
        correctIndex: newCorrectIndex
    };
}

// ==========================================
// ANSWER HANDLER
// ==========================================
function handleAnswer(selectedIndex, btn) {
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach(b => b.disabled = true);

    const correct = selectedIndex === gameState.currentQuestion.shuffledCorrect;
    const feedback = document.getElementById('feedback');

    if (correct) {
        // Correct answer!
        btn.classList.add('correct');
        feedback.className = 'feedback correct';
        feedback.innerHTML = `
            <strong>✓ Correct!</strong> You earned a siege shot at the castle gate!
        `;

        gameState.correctAnswers++;
        gameState.availableShots++;
        gameState.currentStreak++;

        // Track best streak
        if (gameState.currentStreak > gameState.bestStreak) {
            gameState.bestStreak = gameState.currentStreak;
        }

        // Check for power-up
        if (gameState.currentStreak === 3) {
            showPowerUp();
        }

        gameState.canClickGrid = true;

    } else {
        // Incorrect answer
        btn.classList.add('incorrect');
        buttons[gameState.currentQuestion.shuffledCorrect].classList.add('correct');
        feedback.className = 'feedback incorrect';
        feedback.innerHTML = `
            <strong>✗ Incorrect.</strong> The correct answer is:
            <strong>${gameState.currentQuestion.shuffledAnswers[gameState.currentQuestion.shuffledCorrect]}</strong>
        `;

        gameState.currentStreak = 0;

        // Load next question after delay
        setTimeout(loadQuestion, 3500);
    }

    updateStats();
}

// ==========================================
// POWER-UP SYSTEM
// ==========================================
function showPowerUp() {
    const container = document.getElementById('power-up-container');
    container.innerHTML = `
        <div class="power-up-notification">
            🔥 3-STREAK POWER-UP! 🔥<br>
            <span style="font-size: 0.9em;">Revealing strategic hint...</span>
        </div>
    `;

    setTimeout(() => {
        container.innerHTML = '';
        showHint();
    }, 2500);

    gameState.currentStreak = 0;
}

function showHint() {
    const hintContainer = document.getElementById('hint-container');
    const targetRow = gameState.targetZone.row;
    const targetCol = gameState.targetZone.col;

    // Generate different types of hints
    const midGrid = Math.floor(gameState.gridSize / 2);
    const hints = [
        `💡 The hidden gate is in <strong>rows ${targetRow + 1}-${targetRow + TARGET_ZONE_SIZE}</strong>`,
        `💡 The hidden gate is in <strong>columns ${targetCol + 1}-${targetCol + TARGET_ZONE_SIZE}</strong>`,
        `💡 Look in the <strong>${targetRow < midGrid ? 'top' : 'bottom'} ${targetCol < midGrid ? 'left' : 'right'}</strong> area`,
        `💡 Focus your attacks on row <strong>${targetRow + 2}</strong>, column <strong>${targetCol + 2}</strong>`
    ];

    const hint = hints[Math.floor(Math.random() * hints.length)];
    hintContainer.innerHTML = `<div class="hint-box">${hint}</div>`;

    setTimeout(() => {
        hintContainer.innerHTML = '';
    }, 10000);
}

// ==========================================
// STATS UPDATE
// ==========================================
function updateStats() {
    document.getElementById('correct-count').textContent = gameState.correctAnswers;
    document.getElementById('shot-count').textContent = gameState.availableShots;
    document.getElementById('streak-count').textContent = gameState.currentStreak;
    document.getElementById('destroyed-count').textContent = `${gameState.destroyedBlocks}/${TARGET_ZONE_SIZE * TARGET_ZONE_SIZE}`;
}

// ==========================================
// VICTORY SCREEN
// ==========================================
function showVictory() {
    const modal = document.getElementById('victory-modal');
    const accuracy = gameState.usedQuestions.length > 0
        ? Math.round((gameState.correctAnswers / gameState.usedQuestions.length) * 100)
        : 0;

    document.getElementById('final-questions').textContent = gameState.correctAnswers;
    document.getElementById('final-accuracy').textContent = `${accuracy}%`;
    document.getElementById('final-streak').textContent = gameState.bestStreak;

    // Award and display points
    const pointsEarned = awardPoints();
    document.getElementById('final-points').textContent = `+${pointsEarned}`;

    modal.classList.remove('hidden');

    // Confetti effect
    createConfetti();
}

// ==========================================
// SIMPLE CONFETTI EFFECT
// ==========================================
function createConfetti() {
    const colors = ['#d4a843', '#b8922e', '#27ae60', '#4a90c8', '#b22222'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.opacity = '1';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            confetti.style.transition = 'all 3s ease-out';
            confetti.style.zIndex = '10000';
            confetti.style.pointerEvents = 'none';

            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.style.top = '100vh';
                confetti.style.opacity = '0';
            }, 50);

            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 30);
    }
}

// ==========================================
// REPLAY SAME TOPIC
// ==========================================
function replayTopic() {
    const modal = document.getElementById('victory-modal');
    modal.classList.add('hidden');

    resetGameState();
    initGame();
}

// ==========================================
// RESTART GAME (Back to Topic Select)
// ==========================================
function restartGame() {
    showHomeScreen();
}

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================
document.addEventListener('keydown', (e) => {
    // Press 'R' to restart (when victory modal is shown)
    if (e.key === 'r' || e.key === 'R') {
        if (!document.getElementById('victory-modal').classList.contains('hidden')) {
            restartGame();
        }
    }

    // Press number keys 1-4 to select answers
    if (e.key >= '1' && e.key <= '4') {
        const answerIndex = parseInt(e.key) - 1;
        const buttons = document.querySelectorAll('.answer-btn:not(:disabled)');
        if (buttons[answerIndex]) {
            buttons[answerIndex].click();
        }
    }

    // Press Escape to go back to home screen
    if (e.key === 'Escape') {
        if (!document.getElementById('home-screen').classList.contains('hidden')) return;
        if (!document.getElementById('victory-modal').classList.contains('hidden')) {
            restartGame();
        } else {
            showHomeScreen();
        }
    }
});

// ==========================================
// START ON PAGE LOAD - Show Home Screen
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    showHomeScreen();
});
