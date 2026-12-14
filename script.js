
const envelopeButton = document.getElementById("openEnvelope");
const envelope = document.querySelector(".envelope");
const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const finalScreen = document.getElementById("final");

const questions = [
  {
    title: "Qui est le plus chanceux dans ce couple ?",
    subtitle: "Attention, il y a une réponse à ne pas rater 😂",
    answers: [
      "Moi, évidemment 😎",
      "Toi, parce que tu m'as moi 🤭",
      "On est tous les deux ❤️"
    ],
    feedback: [
      "Ah, au moins tu as confiance en toi 😂",
      "Exactement. Enfin quelqu'un de lucide !",
      "Bon, je valide cette réponse ❤️"
    ]
  },
  {
    title: "Si je te vole quelque chose, ce serait quoi ?",
    subtitle: "Réfléchis bien...",
    answers: [
      "Tous tes bisous 😘",
      "Ton pull préféré",
      "Ton cœur ❤️",
      "Tes frites, même les dernières 🍟"
    ],
    feedback: [
      "Prépare-toi, je compte en voler beaucoup !",
      "Il sera officiellement à moi maintenant.",
      "Trop tard, je l'ai déjà ❤️",
      "Ah oui, là c'est du sérieux 😂"
    ]
  },
  {
    title: "Si on était coincés sur une île déserte ?",
    subtitle: "Un scénario très réaliste, bien sûr.",
    answers: [
      "On construit notre petite maison 🏡",
      "On mange et on dort toute la journée",
      "Je te fais des câlins H24",
      "On cherche du Wi-Fi 😂"
    ],
    feedback: [
      "Notre petit paradis à nous !",
      "Le programme parfait finalement.",
      "C'est exactement ce que je voulais entendre 🥹",
      "Même sur une île, tu ne lâches pas ton téléphone 😂"
    ]
  },
  {
    title: "Combien de bisous est-ce que je te dois ?",
    subtitle: "Il n'y a pas de limite maximale.",
    answers: [
      "10, ça suffit 😇",
      "100 minimum !",
      "Une infinité ❤️"
    ],
    feedback: [
      "Seulement 10 ? Tu es trop raisonnable.",
      "Ça commence à être un bon contrat !",
      "Marché conclu, et même plus encore ❤️"
    ]
  },
  {
    title: "Une dernière chose...",
    subtitle: "Réponds avec ton cœur 🥹",
    answers: [
      "Je t'aime beaucoup ❤️",
      "Je t'aime énormément 💗",
      "Je t'aime plus que tout 🥺"
    ],
    feedback: [
      "Moi aussi, mais encore plus !",
      "Tu ne sais même pas à quel point ❤️",
      "Viens ici, j'ai besoin d'un câlin."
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
