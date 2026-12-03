
// ======================================================
// ATA TRAINER
// Deux versions : P30 et Tous les ATA
// Deux niveaux : Niveau 1 (2 choix) et Niveau 2 (4 choix)
// ======================================================

// QUESTIONS TECHNIQUES DE DÉMONSTRATION
const questions = [
  {
    ata: "21",
    theme: "Air Conditioning",
    question: "Quel est l'objectif général de l'ATA 21 ?",
    options: [
      "Le conditionnement et la pressurisation de la cabine",
      "La gestion du carburant",
      "Le contrôle des commandes de vol",
      "La gestion du train d'atterrissage"
    ],
    correct: 0,
    accepted: ["conditionnement et pressurisation de la cabine"],
    explanation: "L'ATA 21 concerne le conditionnement d'air et la pressurisation de la cabine."
  },
  {
    ata: "24",
    theme: "Electrical Power",
    question: "Que signifie AC dans le domaine électrique ?",
    options: [
      "Courant alternatif",
      "Courant continu",
      "Alimentation de secours",
      "Batterie principale"
    ],
    correct: 0,
    accepted: ["courant alternatif", "alternatif"],
    explanation: "AC signifie Alternating Current, soit courant alternatif. DC signifie Direct Current, soit courant continu."
  },
  {
    ata: "27",
    theme: "Flight Controls",
    question: "À quelle fonction correspond l'ATA 27 ?",
    options: [
      "Commandes de vol",
      "Système hydraulique",
      "Éclairage",
      "Navigation"
    ],
    correct: 0,
    accepted: ["commandes de vol", "flight controls"],
    explanation: "L'ATA 27 concerne les commandes de vol de l'avion."
  }
];

// ======================================================
// RÉPERTOIRE ATA
// ======================================================

const ataDirectory = [
  { number: "00", name: "Généralités avion" },
  { number: "01", name: "Politique de maintenance" },
  { number: "02", name: "Opérations" },
  { number: "03", name: "Support" },
  { number: "04", name: "Limites de navigabilité" },
  { number: "05", name: "Limites de temps et contrôles de maintenance" },
  { number: "06", name: "Dimensions et surfaces" },
  { number: "07", name: "Levage et étaiement" },
  { number: "08", name: "Mise à niveau et pesée" },
  { number: "09", name: "Remorquage et roulage" },
  { number: "10", name: "Stationnement, amarrage et stockage" },
  { number: "11", name: "Plaques et marquages" },
  { number: "12", name: "Servitudes et entretien courant" },
  { number: "13", name: "Matériel et outillage général" },
  { number: "15", name: "Informations équipage" },
  { number: "18", name: "Analyse des vibrations et du bruit (hélicoptères)" },

  { number: "20", name: "Pratiques standard – cellule" },
  { number: "21", name: "Conditionnement d'air et pressurisation" },
  { number: "22", name: "Commandes automatiques de vol" },
  { number: "23", name: "Communications" },
  { number: "24", name: "Alimentation électrique" },
  { number: "25", name: "Équipements et aménagements" },
  { number: "26", name: "Protection incendie" },
  { number: "27", name: "Commandes de vol" },
  { number: "28", name: "Carburant" },
  { number: "29", name: "Puissance hydraulique" },
  { number: "30", name: "Protection contre le givrage et la pluie" },
  { number: "31", name: "Systèmes d'indication et d'enregistrement" },
  { number: "32", name: "Train d'atterrissage" },
  { number: "33", name: "Éclairage" },
  { number: "34", name: "Navigation" },
  { number: "35", name: "Oxygène" },
  { number: "36", name: "Pneumatique" },
  { number: "37", name: "Dépression" },
  { number: "38", name: "Eau et évacuation des déchets" },
  { number: "39", name: "Panneaux électriques/électroniques et composants multifonctions" },
  { number: "40", name: "Multisystèmes" },
  { number: "41", name: "Ballast d'eau" },
  { number: "42", name: "Avionique modulaire intégrée (IMA)" },
  { number: "44", name: "Systèmes cabine" },
  { number: "45", name: "Système de maintenance centralisé" },
  { number: "46", name: "Systèmes d'information" },
  { number: "47", name: "Système de gaz inerte" },
  { number: "49", name: "Groupe auxiliaire de puissance (APU)" },
  { number: "50", name: "Compartiments cargo et accessoires" },

  { number: "51", name: "Pratiques standard – structures" },
  { number: "52", name: "Portes" },
  { number: "53", name: "Fuselage" },
  { number: "54", name: "Nacelles et pylônes" },
  { number: "55", name: "Empennages" },
  { number: "56", name: "Hublots et fenêtres" },
  { number: "57", name: "Ailes" },

  { number: "60", name: "Pratiques standard – hélices et rotors" },
  { number: "61", name: "Hélices et propulsion" },
  { number: "62", name: "Rotors" },
  { number: "63", name: "Transmission du rotor" },
  { number: "64", name: "Rotor arrière" },
  { number: "65", name: "Transmission du rotor arrière" },
  { number: "66", name: "Pales repliables et pylône arrière" },
  { number: "67", name: "Commandes de vol du rotor" },

  { number: "70", name: "Pratiques standard – moteur" },
  { number: "71", name: "Groupe motopropulseur" },
  { number: "72", name: "Moteur" },
  { number: "73", name: "Régulation et alimentation carburant moteur" },
  { number: "74", name: "Allumage" },
  { number: "75", name: "Air moteur" },
  { number: "76", name: "Commandes moteur" },
  { number: "77", name: "Indications moteur" },
  { number: "78", name: "Échappement" },
  { number: "79", name: "Huile" },
  { number: "80", name: "Démarrage" },
  { number: "81", name: "Turbines" },
  { number: "82", name: "Injection d'eau" },
  { number: "83", name: "Boîte d'accessoires" },
  { number: "84", name: "Augmentation de poussée" },
  { number: "85", name: "Moteur à pistons" },

  { number: "89", name: "Installation d'essais en vol" },
  { number: "91", name: "Graphiques et schémas" },
  { number: "92", name: "Multiplexage de l'alimentation électrique" },
  { number: "93", name: "Surveillance" },
  { number: "95", name: "Évacuation et sécurité équipage" },
  { number: "97", name: "Enregistrement d'images" },
  { number: "98", name: "Recherche météorologique et atmosphérique" }
];

// ======================================================
// INTITULÉS ANGLAIS
// Traductions générales de travail, à vérifier.
// ======================================================

const ataEnglishNames = {
  "00": "General",
  "01": "Maintenance Policy",
  "02": "Operations",
  "03": "Support",
  "04": "Airworthiness Limitations",
  "05": "Time Limits and Maintenance Checks",
  "06": "Dimensions and Areas",
  "07": "Lifting and Shoring",
  "08": "Leveling and Weighing",
  "09": "Towing and Taxiing",
  "10": "Parking, Mooring and Storage",
  "11": "Placards and Markings",
  "12": "Servicing",
  "13": "General Maintenance Equipment",
  "15": "Crew Information",
  "18": "Vibration and Noise Analysis",

  "20": "Standard Practices - Airframe",
  "21": "Air Conditioning",
  "22": "Auto Flight",
  "23": "Communications",
  "24": "Electrical Power",
  "25": "Equipment and Furnishings",
  "26": "Fire Protection",
  "27": "Flight Controls",
  "28": "Fuel",
  "29": "Hydraulic Power",
  "30": "Ice and Rain Protection",
  "31": "Indicating and Recording Systems",
  "32": "Landing Gear",
  "33": "Lights",
  "34": "Navigation",
  "35": "Oxygen",
  "36": "Pneumatic",
  "37": "Vacuum",
  "38": "Water and Waste",
  "39": "Electrical/Electronic Panels and Multipurpose Components",
  "40": "Multisystem",
  "41": "Water Ballast",
  "42": "Integrated Modular Avionics",
  "44": "Cabin Systems",
  "45": "Central Maintenance System",
  "46": "Information Systems",
  "47": "Inert Gas System",
  "49": "Airborne Auxiliary Power",
  "50": "Cargo and Accessory Compartments",

  "51": "Standard Practices - Structures",
  "52": "Doors",
  "53": "Fuselage",
  "54": "Nacelles and Pylons",
  "55": "Stabilizers",
  "56": "Windows",
  "57": "Wings",

  "60": "Standard Practices - Propellers and Rotors",
  "61": "Propellers and Propulsion",
  "62": "Rotors",
  "63": "Rotor Drive",
  "64": "Tail Rotor",
  "65": "Tail Rotor Drive",
  "66": "Folding Blades and Tail Pylon",
  "67": "Rotor Flight Controls",

  "70": "Standard Practices - Engine",
  "71": "Power Plant",
  "72": "Engine",
  "73": "Engine Fuel and Control",
  "74": "Ignition",
  "75": "Air",
  "76": "Engine Controls",
  "77": "Engine Indicating",
  "78": "Exhaust",
  "79": "Oil",
  "80": "Starting",
  "81": "Turbines",
  "82": "Water Injection",
  "83": "Accessory Gearboxes",
  "84": "Propulsion Augmentation",
  "85": "Reciprocating Engine",

  "89": "Flight Test Installation",
  "91": "Charts and Diagrams",
  "92": "Electrical Power Multiplexing",
  "93": "Surveillance",
  "95": "Crew Escape and Safety",
  "97": "Image Recording",
  "98": "Meteorological and Atmospheric Research"
};

// Affiche le nom français suivi du nom anglais.
function getATALabel(ata) {
  const english = ataEnglishNames[ata.number];

  return english
    ? `${ata.name} (${english})`
    : ata.name;
}

// ======================================================
// VARIABLES
// ======================================================

const startButton = document.getElementById("startButton");
const main = document.querySelector("main");

let selectedScope = "p30";
let selectedATA = "all";
let selectedType = "technical";
let selectedMode = "niveau1";

let quizQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;
let currentCorrectAnswer = "";
let currentExplanation = "";

// ======================================================
// OUTILS
// ======================================================

function normalize(text) {
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[.,!?']/g, "")
    .trim();
}

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function getDirectoryForScope() {
  if (selectedScope === "p30") {
    return ataDirectory.filter(ata => {
      const number = Number(ata.number);
      return number >= 20 && number <= 50;
    });
  }

  return ataDirectory;
}

// ======================================================
// LISTE DES ATA
// ======================================================

function renderATAChoices() {
  const ataChoice = document.getElementById("ataChoice");

  if (!ataChoice) return;

  const directory = getDirectoryForScope();

  ataChoice.innerHTML = `
    <option value="all">Tous les ATA de cette version</option>

    ${directory.map(ata => `
      <option value="${ata.number}">
        ATA ${ata.number} - ${getATALabel(ata)}
      </option>
    `).join("")}
  `;

  selectedATA = "all";
}

// ======================================================
// ÉCRAN DE CONFIGURATION
// ======================================================

function renderSetup() {
  main.innerHTML = `
    <section class="quiz-panel">

      <h2>Préparation du quiz</h2>

      <h3>Choisir une version</h3>

      <div class="mode-buttons">
        <button class="scope-button active" data-scope="p30">
          TECHNICIEN D'ESSAI P30
        </button>

        <button class="scope-button" data-scope="all">
          TOUS LES ATA
        </button>
      </div>

      <p id="scopeDescription">
        Version P30 : chapitres ATA compris entre 20 et 50.
      </p>

      <h3>Choisir un type de quiz</h3>

      <div class="mode-buttons">
        <button class="quiz-type-button active" data-type="technical">
          QUIZ : SYSTÈMES
        </button>

        <button class="quiz-type-button" data-type="identification">
          IDENTIFICATION ATA
        </button>
      </div>

      <p id="typeDescription">
        Questions sur les systèmes et équipements des ATA.
      </p>

      <label for="ataChoice">Choisir un ATA</label>
      <select id="ataChoice"></select>

      <h3>Difficulté</h3>

      <div class="mode-buttons">
        <button class="mode-button active" data-mode="niveau1">
          NIVEAU 1
        </button>

        <button class="mode-button" data-mode="niveau2">
          NIVEAU 2
        </button>
      </div>

      <p id="modeDescription">
        NIVEAU 1 : choisir la bonne réponse parmi deux propositions.
      </p>

      <p class="scope-note">
        Le répertoire général ATA est une base de travail. Il ne confirme pas
        que chaque chapitre est applicable à l'A350. Les intitulés Airbus
        devront être vérifiés avec ta documentation.
      </p>

      <button id="launchButton">Lancer le quiz</button>

    </section>
  `;

  renderATAChoices();

  // Sélection de la version
  document.querySelectorAll(".scope-button").forEach(button => {
    button.addEventListener("click", () => {
      selectedScope = button.dataset.scope;

      document.querySelectorAll(".scope-button").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      document.getElementById("scopeDescription").textContent =
        selectedScope === "p30"
          ? "Version P30 : chapitres ATA compris entre 20 et 50."
          : "Version Tous les ATA : répertoire général des chapitres ATA présents dans cette base.";

      renderATAChoices();
    });
  });

  // Sélection du type de quiz
  document.querySelectorAll(".quiz-type-button").forEach(button => {
    button.addEventListener("click", () => {
      selectedType = button.dataset.type;

      document.querySelectorAll(".quiz-type-button").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      document.getElementById("typeDescription").textContent =
        selectedType === "technical"
          ? "Questions sur les systèmes et équipements des ATA."
          : "Retrouver le nom correspondant à chaque numéro ATA.";
    });
  });

  // Sélection de la difficulté
  document.querySelectorAll(".mode-button").forEach(button => {
    button.addEventListener("click", () => {
      selectedMode = button.dataset.mode;

      document.querySelectorAll(".mode-button").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      const descriptions = {
        niveau1: "NIVEAU 1 : choisir la bonne réponse parmi deux propositions.",
        niveau2: "NIVEAU 2 : choisir la bonne réponse parmi quatre propositions."
      };

      document.getElementById("modeDescription").textContent =
        descriptions[selectedMode];
    });
  });

  // Lancement du quiz
  document.getElementById("launchButton").addEventListener("click", () => {
    selectedATA = document.getElementById("ataChoice").value;

    const directory = getDirectoryForScope();

    if (selectedType === "technical") {
      const allowedNumbers = directory.map(ata => ata.number);

      quizQuestions = selectedATA === "all"
        ? shuffle(questions.filter(q => allowedNumbers.includes(q.ata)))
        : shuffle(questions.filter(q => q.ata === selectedATA));

    } else {
      quizQuestions = selectedATA === "all"
        ? shuffle(directory)
        : shuffle(directory.filter(ata => ata.number === selectedATA));
    }

    if (quizQuestions.length === 0) {
      alert(
        selectedType === "technical"
          ? "Aucune question technique n'est encore disponible pour cette sélection. La base technique contient actuellement seulement quelques questions de démonstration."
          : "Aucun chapitre disponible pour cette sélection."
      );

      return;
    }

    currentIndex = 0;
    score = 0;

    renderQuestion();
  });
}

// ======================================================
// AFFICHAGE DES QUESTIONS
// ======================================================

function renderQuestion() {
  answered = false;

  if (currentIndex >= quizQuestions.length) {
    renderResults();
    return;
  }

  const q = quizQuestions[currentIndex];
  const isIdentification = selectedType === "identification";

  let questionText;
  let answerOptions = [];
  let correctAnswer;

  if (isIdentification) {

    questionText = `Quel est l'intitulé de l'ATA ${q.number} ?`;

    correctAnswer = getATALabel(q);

    const wrongAnswers = shuffle(
      getDirectoryForScope().filter(a => a.number !== q.number)
    )
      .slice(0, selectedMode === "niveau1" ? 1 : 3)
      .map(a => getATALabel(a));

    answerOptions = shuffle([
      { text: correctAnswer, correct: true },
      ...wrongAnswers.map(name => ({
        text: name,
        correct: false
      }))
    ]);

    currentExplanation =
      `L'ATA ${q.number} correspond à : ${correctAnswer}.`;

  } else {

    questionText = q.question;
    correctAnswer = q.options[q.correct];

    // La bonne réponse est toujours conservée.
    const wrongOptions = q.options.filter(
      (option, index) => index !== q.correct
    );

    const numberOfWrongAnswers = selectedMode === "niveau1" ? 1 : 3;

    const selectedWrongOptions = shuffle(wrongOptions)
      .slice(0, numberOfWrongAnswers);

    answerOptions = shuffle([
      { text: correctAnswer, correct: true },
      ...selectedWrongOptions.map(option => ({
        text: option,
        correct: false
      }))
    ]);

    currentExplanation = q.explanation;
  }

  currentCorrectAnswer = correctAnswer;

  const questionContent = `
    <div class="answer-list">

      ${answerOptions.map((option, index) => `
        <button
          class="answer-button"
          data-index="${index}"
          data-correct="${option.correct}">

          ${option.text}

        </button>
      `).join("")}

    </div>
  `;

  main.innerHTML = `
    <section class="quiz-panel">

      <div class="quiz-top">

        <span>
          ${isIdentification
            ? "Identification ATA"
            : `ATA ${q.ata} - ${q.theme}`}
        </span>

        <span>
          Question ${currentIndex + 1}/${quizQuestions.length}
        </span>

      </div>

      <div class="progress-track">

        <div
          class="progress-bar"
          style="width:${(currentIndex / quizQuestions.length) * 100}%">
        </div>

      </div>

      <h2>${questionText}</h2>

      ${questionContent}

      <div id="feedback"></div>

      <p class="score">Score : ${score}</p>

    </section>
  `;

  document.querySelectorAll(".answer-button").forEach(button => {
    button.addEventListener("click", () => {
      if (answered) return;

      showCorrection(button.dataset.correct === "true");
    });
  });
}

// ======================================================
// CORRECTION
// ======================================================

function showCorrection(correct) {
  answered = true;

  if (correct) score++;

  document.querySelectorAll(".answer-button").forEach(button => {
    button.disabled = true;

    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
  });

  document.getElementById("feedback").innerHTML = `
    <div class="correction ${correct ? "good" : "bad"}">

      <h3>
        ${correct ? "Bonne réponse !" : "Mauvaise réponse"}
      </h3>

      <p>
        <strong>Réponse attendue :</strong>
        ${currentCorrectAnswer}
      </p>

      <p>${currentExplanation}</p>

      <button id="nextButton">
        ${currentIndex + 1 === quizQuestions.length
          ? "Voir mon résultat"
          : "Question suivante"}
      </button>

    </div>
  `;

  document.querySelector(".score").textContent = "Score : " + score;

  document.getElementById("nextButton").addEventListener("click", () => {
    currentIndex++;
    renderQuestion();
  });
}

// ======================================================
// RÉSULTATS
// ======================================================

function renderResults() {
  const percentage = Math.round(
    (score / quizQuestions.length) * 100
  );

  main.innerHTML = `
    <section class="quiz-panel results">

      <h2>Quiz terminé !</h2>

      <p>Tu as obtenu :</p>

      <strong class="final-score">
        ${score}/${quizQuestions.length}
      </strong>

      <h3>${percentage}% de bonnes réponses</h3>

      <button id="restartButton">
        Recommencer
      </button>

    </section>
  `;

  document.getElementById("restartButton").addEventListener(
    "click",
    renderSetup
  );
}

// ======================================================
// DÉMARRAGE
// ======================================================

startButton.addEventListener("click", renderSetup);
