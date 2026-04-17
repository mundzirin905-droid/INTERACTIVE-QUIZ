// Quiz Application Main Script
// Global Variables
let currentSubject = null;
let currentQuestionIndex = 0;
let currentScore = 0;
let shuffledQuestions = [];
let answered = false;
let selectedOption = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    loadQuestionsFromStorage();
});

// Event Listeners Initialization
function initializeEventListeners() {
    // Subject selection on landing page
    const subjectCards = document.querySelectorAll('.subject-card');
    subjectCards.forEach(card => {
        card.addEventListener('click', function() {
            startQuiz(this.dataset.subject);
        });
    });

    // Option selection
    document.addEventListener('click', function(e) {
        if (e.target.closest('.option-button')) {
            const index = parseInt(e.target.closest('.option-button').getAttribute('data-index'));
            selectOption(index);
        }
    });

    // Button events
    const submitBtn = document.getElementById('btnSubmit');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitAnswer);
    }

    const nextBtn = document.getElementById('btnNext');
    if (nextBtn) {
        nextBtn.addEventListener('click', nextQuestion);
    }

    // Back buttons
    const backBtns = document.querySelectorAll('[onclick="backToLanding()"]');
    backBtns.forEach(btn => {
        btn.removeAttribute('onclick');
        btn.addEventListener('click', backToLanding);
    });

    // Try again button
    const tryAgainBtn = document.querySelector('[onclick="tryAgain()"]');
    if (tryAgainBtn) {
        tryAgainBtn.removeAttribute('onclick');
        tryAgainBtn.addEventListener('click', tryAgain);
    }

    // Window resize for confetti
    window.addEventListener('resize', handleWindowResize);
}

// Quiz Management Functions
function startQuiz(subject) {
    // Validate subject
    if (!questionsData[subject]) {
        console.error('Invalid subject:', subject);
        return;
    }

    currentSubject = subject;
    currentQuestionIndex = 0;
    currentScore = 0;
    answered = false;
    selectedOption = null;

    // Shuffle questions
    const allQuestions = questionsData[subject].questions;
    shuffledQuestions = [...allQuestions].sort(() => Math.random() - 0.5);

    // Update UI
    updateQuizHeader();
    loadQuestion();

    // Show quiz page
    showPage('quizPage');
}

function updateQuizHeader() {
    const subjectData = questionsData[currentSubject];
    const titleElement = document.getElementById('subjectTitle');
    
    if (titleElement) {
        titleElement.textContent = subjectData.name;
    }

    const totalQuestionsElements = document.querySelectorAll('[id$="TotalQuestions"], [id$="totalQuestions"]');
    totalQuestionsElements.forEach(el => {
        el.textContent = shuffledQuestions.length;
    });

    document.getElementById('currentScore').textContent = currentScore;
}

function loadQuestion() {
    // Get current question
    const question = shuffledQuestions[currentQuestionIndex];

    // Validate question
    if (!question) {
        showScoreboard();
        return;
    }

    // Update progress indicators
    updateProgressIndicators();

    // Update level badge
    updateLevelBadge(question.level);

    // Set content
    setQuestionContent(question);

    // Generate options
    generateOptions(question);

    // Reset UI state
    resetQuestionUI();
}

function updateProgressIndicators() {
    const currentQuestion = document.getElementById('currentQuestion');
    if (currentQuestion) {
        currentQuestion.textContent = currentQuestionIndex + 1;
    }

    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        const progress = ((currentQuestionIndex + 1) / shuffledQuestions.length) * 100;
        progressBar.style.width = progress + '%';
    }
}

function updateLevelBadge(level) {
    const levelBadge = document.getElementById('levelBadge');
    if (!levelBadge) return;

    const levelColors = {
        'LOTS': 'bg-green-500',
        'MOTS': 'bg-yellow-500',
        'HOTS': 'bg-red-500'
    };

    levelBadge.className = `px-3 py-1 rounded-full text-white text-xs font-bold ${levelColors[level] || 'bg-gray-500'}`;
    levelBadge.textContent = level;
}

function setQuestionContent(question) {
    const stimulusElement = document.getElementById('stimulus');
    if (stimulusElement) {
        stimulusElement.textContent = question.stimulus;
    }

    const questionElement = document.getElementById('questionText');
    if (questionElement) {
        questionElement.textContent = question.question;
    }
}

function generateOptions(question) {
    const optionsContainer = document.getElementById('optionsContainer');
    if (!optionsContainer) return;

    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'p-4 border-3 border-gray-300 rounded-2xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition option-button';
        optionDiv.setAttribute('data-index', index);
        optionDiv.innerHTML = `
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center font-bold text-gray-600">
                    ${String.fromCharCode(65 + index)}
                </div>
                <span class="text-lg font-semibold text-gray-800">${option}</span>
            </div>
        `;
        optionDiv.addEventListener('click', function(e) {
            if (!answered) {
                selectOption(index);
            }
        });
        optionsContainer.appendChild(optionDiv);
    });
}

function resetQuestionUI() {
    const explanationContainer = document.getElementById('explanationContainer');
    if (explanationContainer) {
        explanationContainer.classList.add('hidden');
    }

    const submitBtn = document.getElementById('btnSubmit');
    if (submitBtn) {
        submitBtn.classList.remove('hidden');
    }

    const nextBtn = document.getElementById('btnNext');
    if (nextBtn) {
        nextBtn.classList.add('hidden');
    }

    const optionButtons = document.querySelectorAll('.option-button');
    optionButtons.forEach(btn => {
        btn.classList.remove('selected', 'correct', 'incorrect', 'border-blue-500', 'bg-blue-50', 'border-red-500', 'bg-red-50', 'border-green-500', 'bg-green-50', 'border-4');
    });

    answered = false;
    selectedOption = null;
}

// Answer Management Functions
function selectOption(index) {
    if (answered) return;

    selectedOption = index;

    // Update visual selection
    const optionButtons = document.querySelectorAll('.option-button');
    optionButtons.forEach((btn, i) => {
        if (i === index) {
            btn.classList.add('selected', 'border-blue-500', 'bg-blue-50', 'border-4');
        } else {
            btn.classList.remove('selected', 'border-blue-500', 'bg-blue-50', 'border-4');
        }
    });
}

function submitAnswer() {
    // Validate selection
    if (selectedOption === null) {
        showAlert('Tolong pilih jawaban terlebih dahulu!');
        return;
    }

    answered = true;
    const question = shuffledQuestions[currentQuestionIndex];
    const isCorrect = selectedOption === question.correct;

    // Update score
    if (isCorrect) {
        currentScore++;
        const scoreElement = document.getElementById('currentScore');
        if (scoreElement) {
            scoreElement.textContent = currentScore;
        }
    }

    // Show explanation
    displayExplanation(question);

    // Update visual feedback
    updateOptionFeedback(question, isCorrect);

    // Update buttons
    toggleButtons(false);
}

function displayExplanation(question) {
    const explanationElement = document.getElementById('explanation');
    if (explanationElement) {
        explanationElement.textContent = question.explanation;
    }

    const explanationContainer = document.getElementById('explanationContainer');
    if (explanationContainer) {
        explanationContainer.classList.remove('hidden');
    }
}

function updateOptionFeedback(question, isCorrect) {
    const optionButtons = document.querySelectorAll('.option-button');
    
    optionButtons.forEach((btn, i) => {
        if (i === question.correct) {
            // Show correct answer
            btn.classList.add('correct', 'border-green-500', 'border-4', 'bg-green-50');
            btn.classList.remove('border-blue-500', 'bg-blue-50');
        } else if (i === selectedOption && !isCorrect) {
            // Show incorrect selection
            btn.classList.add('incorrect', 'border-red-500', 'border-4', 'bg-red-50');
            btn.classList.remove('border-blue-500', 'bg-blue-50');
        } else if (i !== selectedOption) {
            btn.classList.remove('border-blue-500', 'bg-blue-50');
        }
    });
}

function toggleButtons(showSubmit = true) {
    const submitBtn = document.getElementById('btnSubmit');
    const nextBtn = document.getElementById('btnNext');

    if (submitBtn) {
        submitBtn.classList.toggle('hidden', !showSubmit);
    }
    if (nextBtn) {
        nextBtn.classList.toggle('hidden', showSubmit);
    }
}

function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < shuffledQuestions.length) {
        selectedOption = null;
        answered = false;
        loadQuestion();
    } else {
        showScoreboard();
    }
}

// Results & Scoreboard Functions
function showScoreboard() {
    const total = shuffledQuestions.length;
    const percentage = Math.round((currentScore / total) * 100);

    // Update score display
    const finalScoreElement = document.getElementById('finalScore');
    if (finalScoreElement) {
        finalScoreElement.textContent = `${currentScore} / ${total}`;
    }

    const percentageElement = document.getElementById('scorePercentage');
    if (percentageElement) {
        percentageElement.textContent = percentage + '%';
    }

    // Generate performance message and stars
    const { message, stars } = getPerformanceFeedback(percentage);
    
    const messageElement = document.getElementById('performanceMessage');
    if (messageElement) {
        messageElement.textContent = message;
    }

    const starRatingElement = document.getElementById('starRating');
    if (starRatingElement) {
        starRatingElement.textContent = stars;
    }

    // Create confetti animation
    createConfetti();

    // Show scoreboard page
    showPage('scoreboardPage');
}

function getPerformanceFeedback(percentage) {
    let message = '';
    let stars = '';

    if (percentage === 100) {
        message = '🏆 Sempurna! Kamu adalah juara! 🏆';
        stars = '⭐⭐⭐⭐⭐';
    } else if (percentage >= 80) {
        message = '😄 Sangat Bagus! Kerjakan terus! 😄';
        stars = '⭐⭐⭐⭐';
    } else if (percentage >= 60) {
        message = '😊 Bagus! Bisa lebih baik lagi! 😊';
        stars = '⭐⭐⭐';
    } else if (percentage >= 40) {
        message = '💪 Coba lagi dengan lebih bersemangat! 💪';
        stars = '⭐⭐';
    } else {
        message = '📚 Banyak belajar lagi ya! Semangat! 📚';
        stars = '⭐';
    }

    return { message, stars };
}

function createConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confettiPieces = generateConfettiPieces(canvas.width, canvas.height);
    animateConfetti(ctx, canvas, confettiPieces);
}

function generateConfettiPieces(width, height) {
    const colors = ['#0ea5e9', '#fbbf24', '#10b981', '#f87171', '#a78bfa'];
    const pieces = [];

    for (let i = 0; i < 50; i++) {
        pieces.push({
            x: Math.random() * width,
            y: -10,
            vx: (Math.random() - 0.5) * 8,
            vy: Math.random() * 5 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 8 + 4
        });
    }

    return pieces;
}

function animateConfetti(ctx, canvas, pieces) {
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let anyVisible = false;
        pieces.forEach(piece => {
            piece.x += piece.vx;
            piece.y += piece.vy;
            piece.vy += 0.2;

            if (piece.y < canvas.height) {
                anyVisible = true;
                ctx.fillStyle = piece.color;
                ctx.fillRect(piece.x, piece.y, piece.size, piece.size);
            }
        });

        if (anyVisible) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}

// Navigation Functions
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.add('hidden');
    });

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.remove('hidden');
    }
}

function backToLanding() {
    showPage('landingPage');
    resetQuizState();
}

function tryAgain() {
    if (currentSubject) {
        startQuiz(currentSubject);
    }
}

function resetQuizState() {
    currentSubject = null;
    currentQuestionIndex = 0;
    currentScore = 0;
    shuffledQuestions = [];
    answered = false;
    selectedOption = null;
}

// Utility Functions
function showAlert(message) {
    alert(message);
}

function handleWindowResize() {
    const canvas = document.getElementById('confettiCanvas');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
}

function loadQuestionsFromStorage() {
    if (typeof questionsData === 'undefined') {
        console.error('Questions data not loaded. Make sure questions.js is included.');
    }
}

// Export functions for global access
window.startQuiz = startQuiz;
window.selectOption = selectOption;
window.submitAnswer = submitAnswer;
window.nextQuestion = nextQuestion;
window.backToLanding = backToLanding;
window.tryAgain = tryAgain;
window.showPage = showPage;
