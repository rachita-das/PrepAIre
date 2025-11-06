const questions = [
"Welcome! Let me introduce myself. I'm your AI interviewer today. Are you ready to begin?",
"Tell me about yourself.",
"What are your strengths and weaknesses?",
"Why do you want to work with us?",
"Where do you see yourself in 5 years?"
];

let current = 0;
const total = questions.length;

const currentQuestion = document.getElementById("currentQuestion");
const currentQuestionNum = document.getElementById("currentQuestionNum");
const totalQuestions = document.getElementById("totalQuestions");
const textAnswer = document.getElementById("textAnswer");
const submitAnswer = document.getElementById("submitAnswer");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const statusText = document.getElementById("statusText");
const endBtn = document.getElementById("endBtn");

totalQuestions.textContent = total;

// Speak question aloud
function speakQuestion(text) {
const utter = new SpeechSynthesisUtterance(text);
utter.rate = 1;
utter.pitch = 1.1;
utter.voice = speechSynthesis.getVoices().find(v => v.name.includes("Google") || v.lang.startsWith("en")) || null;
window.speechSynthesis.speak(utter);
}

// Load first question
speakQuestion(questions[current]);

submitAnswer.addEventListener("click", () => {
const answer = textAnswer.value.trim();
if (answer === "") {
alert("Please answer before continuing!");
return;
}

// Save answer in localStorage (for results later)
let answers = JSON.parse(localStorage.getItem("interviewAnswers") || "[]");
answers.push({ question: questions[current], answer });
localStorage.setItem("interviewAnswers", JSON.stringify(answers));

// Next question
current++;
if (current < total) {
currentQuestion.textContent = questions[current];
currentQuestionNum.textContent = current + 1;
textAnswer.value = "";
const progress = Math.round(((current) / total) * 100);
progressFill.style.width = progress + "%";
progressText.textContent = progress + "%";
speakQuestion(questions[current]);
} else {
// Redirect to results page
localStorage.setItem("interviewCompleted", "true");
window.location.href = "result.html";
}
});

endBtn.addEventListener("click", () => {
if (confirm("Are you sure you want to end the interview?")) {
window.location.href = "index.html";
}
}); 