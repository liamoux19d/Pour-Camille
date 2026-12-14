
const envelopeButton = document.getElementById("openEnvelope");
const envelope = document.querySelector(".envelope");
const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const finalScreen = document.getElementById("final");

const questions = [
  
const questions = [
  {
    title: "Quel est mon objectif professionnel dans l'aviation ?",
    subtitle: "Si tu te trompes pas de bisous 😘",
    answers: [
      "Travailler comme mécanicien avion 😎",
      "Devenir contrôleur aérien 🤭",
      "Pilote de ligne ❤️",
      "Devenir personnel navigant commercial"
    ],
    correctAnswer: 2,
    feedback: [
      "Ah, au moins tu as confiance en toi 😂",
      "Exactement. Enfin quelqu'un de lucide !",
      "Bon, je valide cette réponse ❤️",
      "Pas mal, mais ce n'est pas ça 😘"
    ]
  },
  {
    title: "Quel est mon club de football préféré ?",
    subtitle: "Attention, celle-là est importante 😂❤️",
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
    title: "Si tu pouvais me faire un cadeau là, maintenant ?",
    subtitle: "La seule bonne réponse, c'est celle qui vient du cœur 🥹",
    answers: [
      "Un voyage surprise ✈️",
      "Un maillot du PSG 🔵🔴",
      "Un énorme câlin et plein de bisous ❤️",
      "Une journée entière rien que tous les deux 🥰"
    ],
    feedback: [
      "On part quand ? Je prépare ma valise 😂",
      "Tu connais mes goûts, ça c'est sûr !",
      "Viens là, je veux exactement ça 🥹❤️",
      "Le plus beau programme du monde ❤️"
    ]
  }
];


let currentQuestion = 0;

function createHearts(number = 15) {
  const container = document.getElementById("hearts");

  for (let i = 0; i < number; i++) {
    const heart = document.createElement("span");
    heart.className = "particle";
    heart.textContent = Math.random() > .5 ? "♥" : "♡";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (12 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 7) + "s";
    heart.style.animationDelay = (Math.random() * 3) + "s";
    container.appendChild(heart);

    setTimeout(() => heart.remove(), 15000);
  }
}

createHearts(25);
setInterval(() => createHearts(5), 3000);

envelopeButton.addEventListener("click", () => {
  if (envelope.classList.contains("open")) return;

  envelope.classList.add("open");
  document.getElementById("hint").textContent = "UNE PETITE SURPRISE ARRIVE...";

  setTimeout(() => {
    intro.classList.add("hidden");
    quiz.classList.remove("hidden");
    showQuestion();
  }, 1900);
});

function showQuestion() {
  const question = questions[currentQuestion];

  document.getElementById("questionCount").textContent =
    `QUESTION ${currentQuestion + 1} / ${questions.length}`;

  document.getElementById("progressBar").style.width =
    `${(currentQuestion / questions.length) * 100}%`;

  document.getElementById("questionTitle").textContent = question.title;
  document.getElementById("questionSubtitle").textContent = question.subtitle;
  document.getElementById("feedback").textContent = "";
  document.getElementById("nextButton").classList.add("hidden");

  const answersContainer = document.getElementById("answers");
  answersContainer.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;

    button.addEventListener("click", () => {
      answersContainer.querySelectorAll("button").forEach(btn => {
        btn.disabled = true;
      });

      button.classList.add("selected");

      document.getElementById("feedback").textContent =
        question.feedback[index];

      document.getElementById("nextButton").classList.remove("hidden");
    });

    answersContainer.appendChild(button);
  });
}

document.getElementById("nextButton").addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    quiz.classList.add("hidden");
    finalScreen.classList.remove("hidden");
    createHearts(35);
  }
});

document.getElementById("revealButton").addEventListener("click", () => {
  const letter = document.getElementById("loveLetter");
  letter.classList.remove("hidden");

  document.getElementById("revealButton").classList.add("hidden");
  document.getElementById("progressBar").style.width = "100%";

  createHearts(60);

  setTimeout(() => {
    letter.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 200);
});
