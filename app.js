const $ = (id) => document.getElementById(id);
let quizQuestions = [], current = 0, points = 0, level = 1, answered = false;

function showView(name){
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

function startQuiz(selectedLevel){
  level = selectedLevel;
  current = 0;
  points = 0;
  answered = false;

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
  if(current>=quizQuestions.length){finishQuiz();return}
  answered = false;
  const q = quizQuestions[current];
  const correct = window.ATA_CHAPTERS.find(c => c.number === q.ata);
  const count = level === 1 ? 2 : 4;
  const distractors = window.ATA_CHAPTERS.filter(c => c.number !== q.ata);
  const options = [correct, ...distractors.sort(() => Math.random() - 0.5).slice(0, count - 1)]
    .sort(() => Math.random() - 0.5);

  $('questionCounter').textContent = `Question ${current+1} / ${quizQuestions.length}`;
  $('score').textContent = `Score : ${points}`;
  $('progressBar').style.width = `${current/quizQuestions.length*100}%`;
  $('questionText').textContent = q.question;
  $('answerList').innerHTML = options.map(o =>
    `<button class="answer" data-ata="${o.number}">${formatChapterTitle(o)}</button>`
  ).join('');
  $('feedback').classList.add('hidden');
  $('nextQuestion').classList.add('hidden');
  document.querySelectorAll('.answer').forEach(b => b.addEventListener('click', () => chooseAnswer(b, q, correct)));
}

function chooseAnswer(button, q, correct){
  if(answered) return;
  answered = true;
  const isCorrect = button.dataset.ata === q.ata;
  if(isCorrect) points++;

  document.querySelectorAll('.answer').forEach(b => {
    b.disabled = true;
    if(b.dataset.ata === q.ata) b.classList.add('correct');
    else if(b === button) b.classList.add('wrong');
  });

  $('score').textContent = `Score : ${points}`;
  $('feedback').textContent = (isCorrect ? 'Bonne réponse ! ' : `Pas tout à fait. La bonne réponse est ${formatChapterTitle(correct)}. `) + q.explanation;
  $('feedback').classList.remove('hidden');
  $('nextQuestion').classList.remove('hidden');
}

$('nextQuestion').addEventListener('click', () => { current++; showQuestion(); });

function finishQuiz(){
  $('quizGame').classList.add('hidden');
  $('quizEnd').classList.remove('hidden');
  $('finalScore').textContent = `Tu as obtenu ${points} bonne(s) réponse(s) sur ${quizQuestions.length}.`;
  $('progressBar').style.width = '100%';
}

$('restartQuiz').addEventListener('click', () => { $('quizEnd').classList.add('hidden'); $('quizStart').classList.remove('hidden'); });
$('quizScope').addEventListener('change', () => { $('quizGame').classList.add('hidden'); $('quizEnd').classList.add('hidden'); $('quizStart').classList.remove('hidden'); });
