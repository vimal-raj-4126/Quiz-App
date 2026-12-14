
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const startSection = document.querySelector(".start-section");
const quizSection = document.querySelector(".quiz-section");
const resultSection = document.querySelector(".result-section");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");

const questionNumber = document.getElementById("question-number");
const scoreElement = document.getElementById("score");
const progress = document.getElementById("progress");
const finalScore = document.getElementById("final-score");

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

// Quiz Questions
const questions = [
    {
        question: "What is the capital of India?",
        answers: [
            { text: "Chennai", correct: false },
            { text: "Mumbai", correct: false },
            { text: "New Delhi", correct: true },
            { text: "Bangalore", correct: false }
        ]
    },
    {
        question: "Which language is used for web development?",
        answers: [
            { text: "HTML", correct: false },
            { text: "JavaScript", correct: false },
            { text: "Python", correct: false },
            { text: "All of the above", correct: true }
        ]
    },
    {
        question: "How many days are there in a week?",
        answers: [
            { text: "5", correct: false },
            { text: "6", correct: false },
            { text: "7", correct: true },
            { text: "8", correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Venus", correct: false }
        ]
    },
    {
        question: "Which is the largest ocean?",
        answers: [
            { text: "Indian Ocean", correct: false },
            { text: "Atlantic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
            { text: "Arctic Ocean", correct: false }
        ]
    }
];

// Start Quiz
startBtn.addEventListener("click", () => {
    startSection.style.display = "none";
    quizSection.style.display = "block";

    currentQuestionIndex = 0;
    score = 0;

    showQuestion();
});

// Display Question
function showQuestion() {

    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    questionNumber.innerText =
        `Question ${currentQuestionIndex + 1} / ${questions.length}`;

    questionElement.innerText = currentQuestion.question;

    scoreElement.innerText = `Score: ${score}`;

    progress.style.width =
        `${(currentQuestionIndex / questions.length) * 100}%`;

    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerText = answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);

        answerButtons.appendChild(button);

    });
}

// Reset Answer Buttons
function resetState() {

    nextBtn.style.display = "none";
    answered = false;

    answerButtons.innerHTML = "";

}

// Select Answer
function selectAnswer(e) {

    if (answered) return;

    answered = true;

    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    if (isCorrect) {
        selectedButton.style.backgroundColor = "#b7f7c1";
        selectedButton.style.borderColor = "#28a745";

        score++;
    } else {
        selectedButton.style.backgroundColor = "#ffbaba";
        selectedButton.style.borderColor = "#dc3545";
    }

    // Show correct answer
    Array.from(answerButtons.children).forEach(button => {

        if (button.dataset.correct === "true") {
            button.style.backgroundColor = "#b7f7c1";
            button.style.borderColor = "#28a745";
        }

        button.disabled = true;

    });

    scoreElement.innerText = `Score: ${score}`;

    nextBtn.style.display = "block";
}

// Next Question
nextBtn.addEventListener("click", () => {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }

});

// Show Final Result
function showResult() {

    quizSection.style.display = "none";
    resultSection.style.display = "block";

    progress.style.width = "100%";

    finalScore.innerText =
        `Your Score: ${score} / ${questions.length}`;

}

// Restart Quiz
restartBtn.addEventListener("click", () => {

    resultSection.style.display = "none";
    startSection.style.display = "block";

    currentQuestionIndex = 0;
    score = 0;

});
