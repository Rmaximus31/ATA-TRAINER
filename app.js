const $ = (id) => document.getElementById(id);
let quizQuestions = [], current = 0, points = 0, level = 1, answered = false;
let isTimed = false, isSuddenDeath = false, timerInterval = null, timeLeft = 0;
const QUESTION_TIME = 8; // secondes pour le mode Contre la montre

function showView(name){
  stopTimer();
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  $(name).classList.add('active');
  if(name==='lessons') renderLessons();
}
document.querySelectorAll('[data-open]').forEach(btn=>btn.addEventListener('click',()=>showView(btn.dataset.open)));

function inScope(chapter, scope){
  return scope==='all' || (Number(chapter.number)>=20 && Number(chapter.number)<=50);
}

function renderLessons(){
  const scope=$('lessonScope').value, term=$('lessonSearch').value.trim().toLowerCase();
  const filtered=window.ATA_CHAPTERS.filter(c=>inScope(c,scope) &&
    (!term || c.number.includes(term) || c.en.toLowerCase().includes(term) || c.fr.toLowerCase().includes(term) ||
     c.subsystems.some(s=>s.number.includes(term)||s.en.toLowerCase().includes(term)||s.fr.toLowerCase().includes(term))));
  $('chapterList').innerHTML=filtered.map(c=>`
    <details class="chapter">
      <summary><span class="chapter-number">ATA ${c.number}</span><span class="chapter-names"><span class="chapter-en">${c.en}</span><span class="chapter-fr">${c.fr}</span></span></summary>
      <div class="chapter-body">${c.subsystems.length ? c.subsystems.map(s=>`<div class="subsystem"><strong>${c.number}-${s.number}</strong>${s.en}<div class="chapter-fr">${s.fr}</div></div>`).join('') : '<div class="empty-subsystems">Sous-systèmes détaillés à compléter à partir de la documentation de l’avion.</div>'}</div>
    </details>`).join('') || '<p>Aucun ATA correspondant à cette recherche.</p>';
}
$('lessonScope').addEventListener('change',renderLessons);
$('lessonSearch').addEventListener('input',renderLessons);

function formatChapterTitle(chapter){
  return chapter.fr && chapter.fr.toLowerCase() !== chapter.en.toLowerCase()
    ? `${chapter.fr} (${chapter.en})`
    : chapter.en;
}

// Sélection des distracteurs : aléatoires au niveau 1, proches numériquement au niveau 2
function pickDistractors(correct, pool, count){
  const candidates = pool.filter(c => c.number !== correct.number);
  if(level === 1){
    return candidates.sort(() => Math.random() - 0.5).slice(0, count);
  }
  const targetNum = Number(correct.number);
  return candidates
    .sort((a, b) => {
      const distA = Math.abs(Number(a.number) - targetNum) + Math.random() * 5;
      const distB = Math.abs(Number(b.number) - targetNum) + Math.random() * 5;
      return distA - distB;
    })
    .slice(0, count);
}

function stopTimer(){
  if(timerInterval){
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function startTimer(q, correct){
  stopTimer();
  if(!isTimed){
    $('timerDisplay').classList.add('hidden');
    $('timerBarWrap').classList.add('hidden');
    return;
  }
  timeLeft = QUESTION_TIME;
  $('timerDisplay').classList.remove('hidden', 'urgent');
  $('timerBarWrap').classList.remove('hidden');
  $('timerBar').classList.remove('urgent');
  $('timerBar').style.width = '100%';
  $('timerDisplay').textContent = `⏱ ${timeLeft.toFixed(1)}s`;

  const startTime = Date.now();
  timerInterval = setInterval(() => {
    const elapsed = (Date.now() - startTime) / 1000;
    timeLeft = Math.max(0, QUESTION_TIME - elapsed);
    const pct = (timeLeft / QUESTION_TIME) * 100;

    $('timerDisplay').textContent = `⏱ ${timeLeft.toFixed(1)}s`;
    $('timerBar').style.width = `${pct}%`;

    if(timeLeft <= 2.5){
      $('timerDisplay').classList.add('urgent');
      $('timerBar').classList.add('urgent');
    }

    if(timeLeft <= 0){
      stopTimer();
      handleTimeout(q, correct);
    }
  }, 100);
}

function startQuiz(selectedLevel){
  level = selectedLevel;
  current = 0;
  points = 0;
  answered = false;
  isTimed = $('optTimed').checked;
  isSuddenDeath = $('optSuddenDeath').checked;

  const scope = $('quizScope').value;
  const pool = window.ATA_CHAPTERS.filter(c => inScope(c, scope));
  const curatedMap = new Map((window.ATA_QUESTIONS || []).map(q => [q.ata, q]));

  quizQuestions = pool.map(chapter => {
    const extra = curatedMap.get(chapter.number);
    const baseExplanation = `L'ATA ${chapter.number} correspond à « ${chapter.en} » (${chapter.fr}).`;
    return {
      ata: chapter.number,
      question: `Quel est le titre correspondant au chapitre ATA ${chapter.number} ?`,
      explanation: extra && extra.explanation ? `${baseExplanation} ${extra.explanation}` : baseExplanation
    };
  }).sort(() => Math.random() - 0.5);

  $('quizStart').classList.add('hidden');
  $('quizEnd').classList.add('hidden');
  $('quizGame').classList.remove('hidden');
  showQuestion();
}

document.querySelectorAll('[data-level]').forEach(b=>b.addEventListener('click',()=>startQuiz(Number(b.dataset.level))));

function showQuestion(){
  if(current >= quizQuestions.length){
    finishQuiz(false);
    return;
  }
  answered = false;
  const scope = $('quizScope').value;
  const pool = window.ATA_CHAPTERS.filter(c => inScope(c, scope));
  const q = quizQuestions[current];
  const correct = pool.find(c => c.number === q.ata);
  const count = level === 1 ? 2 : 4;
  const distractors = pickDistractors(correct, pool, count - 1);
  const options = [correct, ...distractors].sort(() => Math.random() - 0.5);

  $('questionCounter').textContent = `Question ${current+1} / ${quizQuestions.length}`;
  $('score').textContent = `Score : ${points}`;
  $('progressBar').style.width = `${(current / quizQuestions.length) * 100}%`;
  $('questionText').textContent = q.question;
  $('answerList').innerHTML = options.map(o =>
    `<button class="answer" data-ata="${o.number}">${formatChapterTitle(o)}</button>`
  ).join('');
  $('feedback').classList.add('hidden');
  $('nextQuestion').classList.add('hidden');

  document.querySelectorAll('.answer').forEach(b => b.addEventListener('click', () => chooseAnswer(b, q, correct)));
  startTimer(q, correct);
}

function finalizeQuestionState(q, correct, prefixMessage, failed){
  document.querySelectorAll('.answer').forEach(b => {
    b.disabled = true;
    if(b.dataset.ata === q.ata) b.classList.add('correct');
  });

  $('score').textContent = `Score : ${points}`;
  $('feedback').textContent = `${prefixMessage}${q.explanation}`;
  $('feedback').classList.remove('hidden');

  if(failed && isSuddenDeath){
    $('nextQuestion').textContent = 'Voir le résultat (Mort subite)';
    $('nextQuestion').onclick = () => finishQuiz(true);
  } else {
    $('nextQuestion').textContent = 'Question suivante';
    $('nextQuestion').onclick = () => { current++; showQuestion(); };
  }
  $('nextQuestion').classList.remove('hidden');
}

function chooseAnswer(button, q, correct){
  if(answered) return;
  answered = true;
  stopTimer();

  const isCorrect = button.dataset.ata === q.ata;
  if(isCorrect){
    points++;
  } else {
    button.classList.add('wrong');
  }

  const prefix = isCorrect
    ? 'Bonne réponse ! '
    : `Pas tout à fait. La bonne réponse est ${formatChapterTitle(correct)}. `;
  finalizeQuestionState(q, correct, prefix, !isCorrect);
}

function handleTimeout(q, correct){
  if(answered) return;
  answered = true;
  const prefix = `Temps écoulé ! La bonne réponse était ${formatChapterTitle(correct)}. `;
  finalizeQuestionState(q, correct, prefix, true);
}

function finishQuiz(eliminated){
  stopTimer();
  $('quizGame').classList.add('hidden');
  $('quizEnd').classList.remove('hidden');
  $('endTitle').textContent = eliminated ? 'Éliminé – Mort subite !' : 'Quiz terminé !';
  $('finalScore').textContent = eliminated
    ? `Série arrêtée après ${points} bonne(s) réponse(s) consécutive(s).`
    : `Tu as obtenu ${points} bonne(s) réponse(s) sur ${quizQuestions.length}.`;
  $('progressBar').style.width = '100%';
}

$('restartQuiz').addEventListener('click', () => {
  stopTimer();
  $('quizEnd').classList.add('hidden');
  $('quizStart').classList.remove('hidden');
});

$('quizScope').addEventListener('change', () => {
  stopTimer();
  $('quizGame').classList.add('hidden');
  $('quizEnd').classList.add('hidden');
  $('quizStart').classList.remove('hidden');
});
