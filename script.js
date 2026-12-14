
const envelopeButton = document.getElementById("openEnvelope");
const envelope = document.querySelector(".envelope");
const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const finalScreen = document.getElementById("final");

let currentQuestion = 0;
let score = 0;

const questions = [
  {
    title: "Quel est mon objectif professionnel dans l'aviation ?",
    subtitle: "Si tu te trompes, tu perds des bisous 😘",
    answers: [
      "Travailler comme mécanicien avion 😎",
      "Devenir contrôleur aérien 🤭",
      "Devenir pilote de ligne ❤️",
      "Devenir personnel navigant commercial"
    ],
    correctAnswer: 2,
    feedback: [
      "Ah, au moins tu as confiance en moi 😂",
      "Pas mal, mais ce n'est pas mon rêve !",
      "Exactement ! Mon futur cockpit m'attend ❤️",
      "Tu veux me faire travailler dans les avions, mais pas comme pilote ? 😂"
    ]
  },
  {
    title: "Quel est mon club de football préféré ?",
    subtitle: "Attention, celle-là est très importante 😂",
    answers: [
      "Real Madrid 🤍",
      "PSG 🔵🔴",
      "FC Barcelone ❤️💙",
      "Real Zaragoza ⚽"
    ],
    correctAnswer: 1,
    feedback: [
      "Tu veux vraiment me faire perdre mes bisous ? 😂",
      "ÉVIDEMMENT ! PARIS EST MAGIQUE ❤️💙",
      "Mais non, tu me connais si mal ? 😭",
      "C'est pas mal, mais non 😂"
    ]
  },
  {
    title: "Quelle est ma position préférée ?",
    subtitle: "Oula, attention à ta réponse 🤭🔥",
    answers: [
      "Missionnaire 😇",
      "Cowgirl 🤠",
      "Cuillère 🥰",
      "Andromaque ❤️"
    ],
    correctAnswer: 1,
    feedback: [
      "Un classique, mais tu ne me connais pas assez 😂",
      "Ahhhh, tu me connais beaucoup trop bien 😏❤️",
      "C'est mignon, mais ce n'est pas ça 🤭",
      "Pas cette fois, madame 😂"
    ]
  },
  {
    title: "Comment s'appelle mon école d'ingénieur ?",
    subtitle: "Après tout ce que je raconte sur mes études 😂",
    answers: [
      "EPITA",
      "ESEO ❤️",
      "ESIEE",
      "ECE"
    ],
    correctAnswer: 1,
    feedback: [
      "Tu veux me changer d'école maintenant ? 😂",
      "Exactement ! ESEO, tu suis mes aventures ❤️",
      "Presque, mais non !",
      "Il va falloir réviser mes études 😂"
    ]
  },
  {
    title: "Si tu pouvais m'offrir une chose maintenant ?",
    subtitle: "La seule bonne réponse, c'est celle qui vient du cœur 🥹",
    answers: [
      "Un voyage surprise ✈️",
      "Un maillot du PSG 🔵🔴",
      "Un énorme câlin et plein de bisous ❤️",
      "Une journée entière rien que tous les deux 🥰"
    ],
    correctAnswer: null,
    feedback: [
      "On part quand ? Je prépare ma valise 😂",
      "Tu connais mes goûts, ça c'est sûr !",
      "Viens là, je veux exactement ça 🥹❤️",
      "Le plus beau programme du monde ❤️"
    ]
  }
];

// Création des petits cœurs flottants
function createHearts(number = 15) {
  const container = document.getElementById("hearts");

  for (let i = 0; i < number; i++) {
    const heart = document.createElement("span");
    heart.className = "particle";
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (12 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 7) + "s";
    heart.style.animationDelay = (Math.random() * 2) + "s";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 15000);
  }
}

createHearts(25);
setInterval(() => createHearts(5), 3000);

// Ouverture de l'enveloppe
envelopeButton.addEventListener("click", () => {
  if (envelope.classList.contains("open")) return;

  envelope.classList.add("open");
  document.getElementById("hint").textContent =
    "UNE PETITE SURPRISE ARRIVE... ❤️";

  setTimeout(() => {
    intro.classList.add("hidden");
    quiz.classList.remove("hidden");
    showQuestion();
  }, 1500);
});

// Affichage d'une question
function showQuestion() {
  const question = questions[currentQuestion];

  document.getElementById("questionCount").textContent =
    `QUESTION ${currentQuestion + 1} / ${questions.length}`;

  document.getElementById("scoreLabel").textContent =
    `${score} bonne${score > 1 ? "s" : ""} réponse${score > 1 ? "s" : ""}`;

  document.getElementById("progressBar").style.width =
    `${(currentQuestion / questions.length) * 100}%`;

  document.getElementById("questionTitle").textContent = question.title;
  document.getElementById("questionSubtitle").textContent = question.subtitle;
  document.getElementById("feedback").textContent = "";

  const nextButton = document.getElementById("nextButton");
  nextButton.classList.add("hidden");

  const answersContainer = document.getElementById("answers");
  answersContainer.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;

    button.addEventListener("click", () => {
      const isCorrect =
        question.correctAnswer === null ||
        index === question.correctAnswer;

      if (isCorrect) {
        score++;
      }

      // Bloquer toutes les réponses après le choix
      answersContainer.querySelectorAll("button").forEach((btn, i) => {
        btn.disabled = true;

        if (question.correctAnswer === null) {
          if (i === index) btn.classList.add("correct");
        } else if (i === question.correctAnswer) {
          btn.classList.add("correct");
        } else if (i === index) {
          btn.classList.add("wrong");
        }
      });

      document.getElementById("feedback").textContent =
        question.feedback[index];

      document.getElementById("scoreLabel").textContent =
        `${score} bonne${score > 1 ? "s" : ""} réponse${score > 1 ? "s" : ""}`;

      nextButton.classList.remove("hidden");
    });

    answersContainer.appendChild(button);
  });
}

// Passage à la question suivante
document.getElementById("nextButton").addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showFinalScreen();
  }
});

// Écran final
function showFinalScreen() {
  quiz.classList.add("hidden");
  finalScreen.classList.remove("hidden");

  document.getElementById("finalScore").textContent = `${score}/5`;

  let message = "";

  if (score === 5) {
    message = "Incroyable ! Tu me connais par cœur. Je suis amoureux de toi ❤️";
  } else if (score >= 3) {
    message = "Pas mal du tout ! Tu me connais vraiment bien 🥰";
  } else {
    message = "Il va falloir passer un peu plus de temps avec moi pour réviser 😂❤️";
  }

  document.getElementById("finalMessage").textContent = message;
  document.getElementById("progressBar").style.width = "100%";

  createHearts(35);
}

// Révélation de la lettre
document.getElementById("revealButton").addEventListener("click", () => {
  const letter = document.getElementById("loveLetter");

  letter.classList.remove("hidden");
  document.getElementById("revealButton").classList.add("hidden");

  createHearts(60);

  setTimeout(() => {
    letter.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 200);
});
