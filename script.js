/* ==========================
ELEMENTS
========================== */

const welcome =
document.getElementById("welcomeScreen");

const quiz =
document.getElementById("quizScreen");

const result =
document.getElementById("resultScreen");

const startBtn =
document.getElementById("startBtn");

const nextBtn =
document.getElementById("nextBtn");

const restartBtn =
document.getElementById("restartBtn");

const explainBtn =
document.getElementById("explainBtn");

const questionText =
document.getElementById("questionText");

const optionsContainer =
document.getElementById("optionsContainer");

const progressFill =
document.getElementById("progressFill");

const questionCount =
document.getElementById("questionCount");

const explanationBox =
document.getElementById("explanationBox");

const resultTitle =
document.getElementById("resultTitle");

const scoreText =
document.getElementById("scoreText");

const meterFill =
document.getElementById("meterFill");

const resultImage =
document.getElementById("resultImage");

const resultDescription =
document.getElementById("resultDescription");

const previousScore =
document.getElementById("previousScore");

const highScore =
document.getElementById("highScore");

/*const themeBtn =
document.getElementById("themeBtn");*/


/* ==========================
AUDIO
========================== */

const buttonSound =
document.getElementById("buttonSound");

const bgMusic =
document.getElementById("bgMusic");

const logicMusic =
document.getElementById("logicMusic");

const chaosMusic =
document.getElementById("chaosMusic");

const proMusic =
document.getElementById("proMusic");


function play(audio){

audio.currentTime=0;

audio.play()
.catch(()=>{});

}

function stopAllMusic(){

[
bgMusic,
logicMusic,
chaosMusic,
proMusic

].forEach(a=>{

a.pause();

a.currentTime=0;

});

}


/* ==========================
STATE
========================== */

let quizData=[];

let current=0;

let totalScore=0;

let selected=null;


/* ==========================
LOCAL STORAGE
========================== */

previousScore.innerText=
localStorage.getItem(
"previousScore"
)||0;

highScore.innerText=
localStorage.getItem(
"highScore"
)||0;


/* ==========================
START
========================== */

startBtn.addEventListener("click",()=>{

try{

play(buttonSound);

bgMusic.volume=0.3;

bgMusic.play()
.catch(()=>{});

quizData=
shuffleQuestions();

console.log(quizData);

current=0;

totalScore=0;

welcome.classList.add(
"hidden"
);

quiz.classList.remove(
"hidden"
);

showQuestion();

}
catch(error){

console.log(error);

alert(
"JavaScript Error — check Console (F12)"
);

}

});

// showQuestion();


/* ==========================
SHOW QUESTION
========================== */

function showQuestion(){

if(
!quizData ||
quizData.length===0
){
return;
}

selected=null;

explanationBox.style.display=
"none";

explanationBox.innerHTML=
"";

optionsContainer.innerHTML=
"";

const q=
quizData[current];

if(!q){
return;
}

questionText.innerText=
q?.question
||
"Question failed to load 😭";

questionCount.innerText=
`Question ${current+1} / ${quizData.length}`;

progressFill.style.width=
`${((current+1)/quizData.length)*100}%`;


(q?.options || [])
.forEach(
(option,index)=>{

const btn=
document.createElement(
"button"
);

btn.type=
"button";

btn.className=
"option";

btn.textContent=
option;

btn.addEventListener(
"click",
()=>{

play(buttonSound);

document
.querySelectorAll(
".option"
)

.forEach(
b=>
b.classList.remove(
"selected"
)
);

btn.classList.add(
"selected"
);

selected=index;

}
);

optionsContainer.appendChild(
btn
);

}
);

}
// function showQuestion(){

// selected=null;

// explanationBox.style.display=
// "none";

// explanationBox.innerHTML=
// "";

// const q=
// quizData[current];

// questionText.innerText=
// q.question;

// questionCount.innerText=
// `Question ${current+1} / ${quizData.length}`;

// progressFill.style.width=
// `${(current/quizData.length)*100}%`;

// optionsContainer.innerHTML=
// "";


// q.options.forEach(
// (option,index)=>{

// const btn=
// document.createElement(
// "button"
// );

// btn.className=
// "option";

// btn.innerText=
// option;

// btn.addEventListener(
// "click",
// function(){

// play(buttonSound);

// document
// .querySelectorAll(
// ".option"
// )

// .forEach(
// b=>{

// b.classList.remove(
// "selected"
// );

// });

// this.classList.add(
// "selected"
// );

// selected=index;

// }
// );
// // btn.onclick=()=>{

// // play(buttonSound);

// // document
// // .querySelectorAll(
// // ".option"
// // )

// // .forEach(
// // b=>b.classList.remove(
// // "selected"
// // )
// // );

// // btn.classList.add(
// // "selected"
// // );

// // selected=
// // index;

// // };

// optionsContainer.appendChild(
// btn
// );

// }
// );

// }


/* ==========================
EXPLANATION
========================== */

explainBtn.addEventListener(
"click",
()=>{

play(buttonSound);

explanationBox.style.display=
"block";

if(
selected===null
){

explanationBox.innerHTML=
"😭 Select an answer first";

return;

}

const explain=

quizData[current]
?.explanation?.[
selected
]

||

"😂 No explanation available";

explanationBox.innerHTML=
explain;

}
);
// explainBtn.addEventListener("click",function(){

// play(buttonSound);

// if(selected===null){

// explanationBox.style.display="block";

// explanationBox.innerHTML=
// "😭 Select an answer first";

// return;

// }

// const currentQuestion=

// quizData[current];

// if(
// !currentQuestion
// ){

// explanationBox.style.display="block";

// explanationBox.innerHTML=
// "Question not found 😭";

// return;

// }

// const explain=

// currentQuestion.explanation[selected];

// explanationBox.style.display="block";

// explanationBox.innerHTML=
// `
// 😂 ${explain}
// `;

// });

/* ==========================
NEXT
========================== */

nextBtn.onclick=()=>{

play(buttonSound);

if(selected===null){

alert(
"Choose answer 😭"
);

return;

}

totalScore+=

quizData[current]

.score[
selected
];

current++;

if(
current<
quizData.length
){

showQuestion();

}

else{

showResult();

}

};


/* ==========================
RESULT
========================== */

function showResult(){

stopAllMusic();

quiz.classList.add(
"hidden"
);

result.classList.remove(
"hidden"
);

let score = Math.round(
totalScore / quizData.length
);


/* SAVE SCORES */

localStorage.setItem(
"previousScore",
score
);

previousScore.innerText =
score;

const highest = Math.max(
score,
Number(
localStorage.getItem(
"highScore"
) || 0
)
);

localStorage.setItem(
"highScore",
highest
);

highScore.innerText =
highest;


/* ANIMATE METER */

animateMeter(score);


/* ==========================
RESULT TYPES
========================== */


/* LOGIC MASTER */

if(score <= 40){

resultTitle.innerHTML =
"🧠 Logic Master";

resultDescription.innerText =
"You defeated the stupid questions 😎";

resultImage.src =
"logic-master.png";

play(logicMusic);

}


/* CHAOS GENERATOR */

else if(
score >= 41 &&
score <= 80
){

resultTitle.innerHTML =
"😭 Chaos Generator";

resultDescription.innerText =
"Your answers generated pure chaos 😂";

resultImage.src =
"chaos-generator.png";

play(chaosMusic);

}


/* PROFESSIONAL STUPID */

else if(
score >= 81 &&
score <= 100
){

resultTitle.innerHTML =
"👑 Professional Stupid";

resultDescription.innerText =
"Certified master of random logic 😭";

resultImage.src =
"professional-bg.png";

play(proMusic);

}


/* SHOW IMAGE */

resultImage.style.display =
"block";


/* CONFETTI */

confetti();

}function showResult(){

stopAllMusic();

quiz.classList.add(
"hidden"
);

result.classList.remove(
"hidden"
);

let score = Math.round(
totalScore / quizData.length
);


/* SAVE SCORES */

localStorage.setItem(
"previousScore",
score
);

previousScore.innerText =
score;

const highest = Math.max(
score,
Number(
localStorage.getItem(
"highScore"
) || 0
)
);

localStorage.setItem(
"highScore",
highest
);

highScore.innerText =
highest;


/* ANIMATE METER */

animateMeter(score);


/* ==========================
RESULT TYPES
========================== */


/* LOGIC MASTER */

if(score <= 40){

resultTitle.innerHTML =
"🧠 Logic Master";

resultDescription.innerText =
"You defeated the stupid questions 😎";

resultImage.src =
"logic-master.png";

play(logicMusic);

}


/* CHAOS GENERATOR */

else if(
score >= 41 &&
score <= 80
){

resultTitle.innerHTML =
"😭 Chaos Generator";

resultDescription.innerText =
"Your answers generated pure chaos 😂";

resultImage.src =
"chaos-generator.png";

play(chaosMusic);

}


/* PROFESSIONAL STUPID */

else if(
score >= 81 &&
score <= 100
){

resultTitle.innerHTML =
"👑 Professional Stupid";

resultDescription.innerText =
"Certified master of random logic 😭";

resultImage.src =
"professional-bg.png";

play(proMusic);

}


/* SHOW IMAGE */

resultImage.style.display =
"block";


/* CONFETTI */

confetti();

}


/* ==========================
METER
========================== */

function animateMeter(
score
){

let n=0;

const x=

setInterval(()=>{

meterFill.style.width=
`${n}%`;

meterFill.innerText=
`${n}%`;

scoreText.innerText=
`${n}%`;

n++;

if(
n>score
){

clearInterval(
x
);

}

},20);

}


/* ==========================
RESTART
========================== */

restartBtn.onclick=()=>{

play(buttonSound);

stopAllMusic();

result.classList.add(
"hidden"
);

welcome.classList.remove(
"hidden"
);

};


/* ==========================
THEME
========================== */

/*themeBtn.onclick=()=>{

play(buttonSound);

document.body.classList.toggle(
"light"
);

themeBtn.innerText=

document.body.classList.contains(
"light"
)

?

"☀️"

:

"🌙";

};*/



/* ==========================
CONFETTI
========================== */

function confetti(){

const c=

document.getElementById(
"confettiContainer"
);

c.innerHTML="";

for(
let i=0;

i<80;

i++
){

const e=
document.createElement(
"div"
);

e.className=
"confetti";

e.style.left=
Math.random()*100+
"%";

e.style.background=

`hsl(

${Math.random()*360},

100%,

50%

)`;

e.style.animationDuration=

Math.random()*3+

2+

"s";

c.appendChild(
e
);

}

}