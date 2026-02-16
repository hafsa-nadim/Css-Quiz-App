const loginScreen = document.getElementById("loginScreen");
const moduleScreen = document.getElementById("moduleScreen");
const quizScreen = document.getElementById("quizScreen");
const scoreScreen = document.getElementById("scoreScreen");
const answerScreen = document.getElementById("answerScreen");

let username = "";
let currentModule = "";
let currentIndex = 0;
let score = {easy:0, medium:0, hard:0};
let activeQuestions = [];
let timer = 1800;
let timerInterval;

// --- 30 QUESTIONS PER MODULE ---
const questions = [
  // -------------- EASY --------------
  {q:"CSS stands for?", o:["Creative","Cascading Style Sheets","Colorful","Computer"], a:1, m:"easy"},
  {q:"Property for text color?", o:["font","color","text","style"], a:1, m:"easy"},
  {q:"Selector with #?", o:["class","id","tag","all"], a:1, m:"easy"},
  {q:"Default display of div?", o:["inline","block","none","flex"], a:1, m:"easy"},
  {q:"Unit relative to font size?", o:["px","em","cm","mm"], a:1, m:"easy"},
  {q:"Change background color?", o:["bgcolor","background-color","color","style"], a:1, m:"easy"},
  {q:"Property for font size?", o:["font-size","text-size","size","style"], a:0, m:"easy"},
  {q:"Valid class name?", o:["1abc","abc1",".abc","abc"], a:3, m:"easy"},
  {q:"Tag linking CSS file?", o:["link","css","style","href"], a:0, m:"easy"},
  {q:"CSS comment starts with?", o:["//","/*","<!--","#"], a:1, m:"easy"},
  {q:"Text alignment property?", o:["text-align","align","font-align","justify"], a:0, m:"easy"},
  {q:"Selector for all elements?", o:["*","all",".","#"], a:0, m:"easy"},
  {q:"Make text bold?", o:["font-weight","font-style","font-bold","text-weight"], a:0, m:"easy"},
  {q:"Line spacing property?", o:["line-height","letter-spacing","margin","padding"], a:0, m:"easy"},
  {q:"Background transparency?", o:["opacity","alpha","transparent","visibility"], a:0, m:"easy"},
  {q:"Underline text?", o:["text-decoration","text-underline","font-decoration","underline"], a:0, m:"easy"},
  {q:"CSS units for percentages?", o:["%","px","em","rem"], a:0, m:"easy"},
  {q:"Selector for class .box?", o:[".box","#box","box","*box"], a:0, m:"easy"},
  {q:"Change font style?", o:["font-style","font-weight","font-family","text-style"], a:0, m:"easy"},
  {q:"Spacing between letters?", o:["letter-spacing","word-spacing","line-height","margin"], a:0, m:"easy"},
  {q:"CSS to hide element?", o:["display:none","visibility:hidden","opacity:0","all"], a:0, m:"easy"},
  {q:"Default font family?", o:["Times New Roman","Arial","Courier","Serif"], a:0, m:"easy"},
  {q:"Inline CSS location?", o:["style attribute","<link>","<script>","<meta>"], a:0, m:"easy"},
  {q:"External CSS extension?", o:[".css",".html",".js",".txt"], a:0, m:"easy"},
  {q:"Selector for id #header?", o:["#header",".header","header","*header"], a:0, m:"easy"},
  {q:"Element width property?", o:["width","height","size","max-width"], a:0, m:"easy"},
  {q:"Element height property?", o:["height","width","size","max-height"], a:0, m:"easy"},
  {q:"Margin around element?", o:["margin","padding","border","spacing"], a:0, m:"easy"},
  {q:"Inner spacing property?", o:["padding","margin","border","spacing"], a:0, m:"easy"},

  // -------------- MEDIUM --------------
  {q:"Flexbox main axis?", o:["row","column","grid","inline"], a:0, m:"medium"},
  {q:"position:absolute relative to?", o:["parent","nearest positioned","body","viewport"], a:1, m:"medium"},
  {q:"Hide element?", o:["none","hidden","block","inline"], a:0, m:"medium"},
  {q:"z-index works on?", o:["static","relative","absolute","all"], a:2, m:"medium"},
  {q:"Border radius creates?", o:["rounded corners","shadow","margin","padding"], a:0, m:"medium"},
  {q:"Margin auto centers?", o:["inline-block","block","flex","absolute"], a:1, m:"medium"},
  {q:"Opacity range?", o:["0–1","1–100","0–100","0–255"], a:0, m:"medium"},
  {q:"Unit relative to font-size?", o:["px","em","cm","mm"], a:1, m:"medium"},
  {q:":hover pseudo-class?", o:[":active",":hover",":before",":after"], a:1, m:"medium"},
  {q:"Add shadow to box?", o:["box-shadow","shadow","text-shadow","all"], a:0, m:"medium"},
  {q:"Flex-wrap property?", o:["wrap","nowrap","align","justify"], a:0, m:"medium"},
  {q:"Grid-template-rows property?", o:["row height","row width","column width","none"], a:0, m:"medium"},
  {q:"Display: flex aligns items?", o:["flex-start","flex-end","center","all"], a:3, m:"medium"},
  {q:"Overflow property?", o:["scrolling","hiding","clipping","all"], a:3, m:"medium"},
  {q:"Position: fixed sticks to?", o:["viewport","parent","body","absolute"], a:0, m:"medium"},
  {q:"Font-family fallback?", o:["serif","sans-serif","monospace","all"], a:3, m:"medium"},
  {q:"Word-wrap property?", o:["break-word","nowrap","wrap-word","all"], a:0, m:"medium"},
  {q:"Text-overflow property?", o:["ellipsis","clip","fade","all"], a:3, m:"medium"},
  {q:"Justify-content property?", o:["flex-start","space-between","space-around","all"], a:3, m:"medium"},
  {q:"Align-items center?", o:["flex-start","flex-end","center","stretch"], a:2, m:"medium"},
  {q:"CSS transition duration?", o:["2s","2ms","200ms","200s"], a:0, m:"medium"},
  {q:"Transform: rotate?", o:["element","text","image","all"], a:0, m:"medium"},
  {q:"Box-sizing border-box?", o:["includes padding & border","content only","margin only","all"], a:0, m:"medium"},
  {q:"Cursor: pointer?", o:["hand","default","text","crosshair"], a:0, m:"medium"},
  {q:"Max-width property?", o:["limits width","sets width","expands width","all"], a:0, m:"medium"},
  {q:"Min-height property?", o:["minimum height","max height","both","none"], a:0, m:"medium"},
  {q:"Display: grid rows?", o:["grid-template-rows","grid-rows","rows","grid"], a:0, m:"medium"},
  {q:"Position relative shifts from?", o:["original position","top-left","viewport","parent"], a:0, m:"medium"},

  // -------------- HARD --------------
  {q:"Highest CSS specificity?", o:["class","id","inline","element"], a:2, m:"hard"},
  {q:"rem is based on?", o:["body","html","parent","viewport"], a:1, m:"hard"},
  {q:"Creates stacking context?", o:["float","opacity","position","z-index"], a:2, m:"hard"},
  {q:"::before is?", o:["class","pseudo-element","method","property"], a:1, m:"hard"},
  {q:"Viewport width unit?", o:["vw","vh","px","%"], a:0, m:"hard"},
  {q:"Overflow-x handles?", o:["horizontal scroll","vertical scroll","both","none"], a:0, m:"hard"},
  {q:"First-child selector?", o:["nth-child(1)","first-child","child(0)","first-of-type"], a:1, m:"hard"},
  {q:"Z-index default?", o:["auto","0","1","-1"], a:0, m:"hard"},
  {q:"Position relative shifts from?", o:["original position","top-left","viewport","parent"], a:0, m:"hard"},
  {q:"Grid-column property?", o:["start/end","row/col","span","all"], a:0, m:"hard"},
  {q:"Grid-gap creates?", o:["space between items","gap inside items","margin","padding"], a:0, m:"hard"},
  {q:"Perspective property?", o:["3D effect","shadow","opacity","all"], a:0, m:"hard"},
  {q:"Animation-name property?", o:["animation identifier","animation length","duration","all"], a:0, m:"hard"},
  {q:"Transform-origin sets?", o:["pivot point","rotation","scale","all"], a:0, m:"hard"},
  {q:"Clip-path property?", o:["element clipping","margin clipping","padding clipping","all"], a:0, m:"hard"},
  {q:"Will-change property?", o:["optimization hint","animation","color","all"], a:0, m:"hard"},
  {q:"Content property sets?", o:["pseudo-element text","element text","all","none"], a:0, m:"hard"},
  {q:"Counter-increment property?", o:["CSS counter increment","content increment","number increment","all"], a:0, m:"hard"},
  {q:"Filter: blur()?", o:["applies blur","removes blur","adds shadow","all"], a:0, m:"hard"},
  {q:"Transition-timing-function?", o:["easing","duration","delay","all"], a:0, m:"hard"},
  {q:"Keyframes @keyframes?", o:["defines animation","sets time","applies style","all"], a:0, m:"hard"},
  {q:"Backface-visibility?", o:["shows back in 3D","hides back","opacity control","all"], a:0, m:"hard"},
  {q:"Perspective-origin?", o:["origin of 3D perspective","center","top-left","all"], a:0, m:"hard"},
  {q:"Will-change optimization?", o:["GPU hint","CPU hint","Memory hint","all"], a:0, m:"hard"},
  {q:"Filter: grayscale?", o:["black & white effect","blur","contrast","all"], a:0, m:"hard"},
  {q:"Transform: skewX?", o:["tilts element X-axis","tilts Y-axis","rotates","all"], a:0, m:"hard"}
];

// --- AUTH ---
function login() {
  username = document.getElementById("username").value.trim();
  if(!username) return alert("Enter username");
  localStorage.setItem("quizUser", username);
  loginScreen.classList.remove("active");
  moduleScreen.classList.add("active");
}

// --- START QUIZ ---
function startQuiz(module) {
  currentModule = module;
  currentIndex = 0;
  activeQuestions = questions.filter(q=>q.m===module)
                             .sort(()=>Math.random()-0.5)
                             .slice(0,30);
  moduleScreen.classList.remove("active");
  quizScreen.classList.add("active");
  document.getElementById("quizModule").innerText = module.toUpperCase();
  startTimer();
  showQuestion();
}

// --- TIMER ---
function startTimer() {
  clearInterval(timerInterval);
  timer = 1800;
  timerInterval = setInterval(()=>{
    if(timer<=0){ clearInterval(timerInterval); finishQuiz(); return; }
    timer--;
    let m = Math.floor(timer/60);
    let s = timer%60;
    document.getElementById("time").innerText = `${m}:${s<10?'0'+s:s}`;
  },1000);
}

// --- SHOW QUESTION ---
function showQuestion() {
  if(currentIndex>=activeQuestions.length){ finishQuiz(); return; }
  const q = activeQuestions[currentIndex];
  document.getElementById("quizBox").innerHTML = `
    <h3>${currentIndex+1}. ${q.q}</h3>
    ${q.o.map((opt,i)=>`<div class="option" onclick="checkAnswer(${i})">${opt}</div>`).join('')}
  `;
}

// --- CHECK ANSWER ---
function checkAnswer(i){
  if(i===activeQuestions[currentIndex].a) score[currentModule]++;
  currentIndex++;
  showQuestion();
}

// --- FINISH QUIZ ---
function finishQuiz(){
  clearInterval(timerInterval);
  quizScreen.classList.remove("active");
  scoreScreen.classList.add("active");
  document.getElementById("finalScore").innerText = score[currentModule];
  updateScores();
}
// --- UPDATE MODULE SCORES ---
function updateScores(){
  document.getElementById("easyScore").innerText = score.easy;
  document.getElementById("mediumScore").innerText = score.medium;
  document.getElementById("hardScore").innerText = score.hard;
}

// --- SHOW ANSWERS ---
function showAnswers(){
  scoreScreen.classList.remove("active");
  answerScreen.classList.add("active");
  const answerList = document.getElementById("answerList");
  answerList.innerHTML = "";
  questions.forEach((q,i)=>{
    const li = document.createElement("li");
    li.innerText = `${i+1}. ${q.q} → ${q.o[q.a]}`;
    answerList.appendChild(li);
  });
}

// --- BACK TO MODULES ---
function backToModules(){
  answerScreen.classList.remove("active");
  scoreScreen.classList.remove("active");
  moduleScreen.classList.add("active");
}
