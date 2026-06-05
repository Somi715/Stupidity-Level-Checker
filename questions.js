const questions = [

{
question:
"If a fish drinks water, does it get thirsty?",

options:[
"Yes",
"No",
"Only on weekends",
"It forgot"
],

score:[80,20,100,60],

explanation:[
"Fish probably don't order juice.",
"Reasonable answer 😎",
"Weekend fish logic detected 😭",
"Memory issue unlocked."
]
},

{
question:
"If sleeping is free, why is it expensive during exams?",

options:[
"Study pressure",
"Inflation",
"Teachers",
"Sleep tax"
],

score:[20,70,60,100],

explanation:[
"Correct student pain.",
"Economics entered chat.",
"Suspicious accusation.",
"Government denied allegations."
]
},

{
question:
"If a mosquito bites a bald person, is it eating or landing?",

options:[
"Landing",
"Eating",
"Both",
"It depends"
],

score:[20,60,80,40],

explanation:[
"Pilot mode activated.",
"Hungry mosquito.",
"Balanced chaos.",
"Very philosophical."
]
},

{
question:
"If you clean a vacuum cleaner, does it become cleaner?",

options:[
"Yes",
"No",
"Cleaner cleaner",
"Universe breaks"
],

score:[20,60,90,100],

explanation:[
"Normal logic.",
"Interesting.",
"Legend answer 😭",
"Physics resigned."
]
},

{
question:
"If the unexpected is expected?",

options:[
"Expected",
"Unexpected",
"Both",
"Error 404"
],

score:[30,60,90,100],

explanation:[
"Loop unlocked.",
"Still resisting logic.",
"Brain overheating.",
"System crashed."
]
},

{
question:
"If homework teaches responsibility should teachers do it first?",

options:[
"Yes",
"No",
"Maybe",
"Only Fridays"
],

score:[60,20,80,90],

explanation:[
"Student union approved.",
"Responsible answer.",
"Neutral survivor.",
"Friday specialist."
]
},

{
question:
"If tomatoes are fruits ,is ketchup a smoothie?",

options:[
"Yes",
"No",
"Healthy smoothie",
"Depends on mood"
],

score:[80,20,100,60],

explanation:[
"Questionable nutrition.",
"Accepted by society.",
"Illegal answer.",
"Emotional cooking."
]
},

{
question:
"If time travel exists should future you pay your bills?",

options:[
"Yes",
"No",
"Split equally",
"Escape country"
],

score:[70,20,40,100],

explanation:[
"Future problems.",
"Responsible.",
"Negotiation skill.",
"Extreme solution."
]
},

{
question:
"If dictionaries know all words where do they look?",

options:[
"Themselves",
"Google",
"Other dictionary",
"Secret place"
],

score:[20,60,80,90],

explanation:[
"Self confidence level max.",
"Modern dictionary.",
"Dictionary friendship.",
"Hidden wisdom."
]
},

{
question:
"If WiFi had feelings?",

options:[
"Disconnect",
"Stay",
"Cry",
"Upgrade itself"
],

score:[70,20,80,90],

explanation:[
"Emotional WiFi.",
"Stable connection.",
"Sad router.",
"Evolution started."
]
},

{
question:
"If clouds disappear?",

options:[
"Sky becomes empty",
"Rain cancelled",
"Blue forever",
"No idea"
],

score:[20,40,70,100],

explanation:[
"Simple answer.",
"Weather affected.",
"Optimistic.",
"Honest."
]
},

{
question:
"If pencils disappear?",

options:[
"Pens win",
"Use keyboard",
"Chaos",
"Cry"
],

score:[40,30,90,80],

explanation:[
"Competition started.",
"Modern solution.",
"Fair.",
"Emotional damage."
]
},

{
question:
"If mirrors break because ugly then why not explode?",

options:[
"Good question",
"Physics",
"Mirror strong",
"Conspiracy"
],

score:[80,20,50,100],

explanation:[
"Suspicious.",
"Correct.",
"Mirror survived.",
"Too much."
]
},

{
question:
"If your calculator says hello?",

options:[
"Run",
"Reply",
"Restart",
"Ask math"
],

score:[90,70,40,60],

explanation:[
"Survival instinct.",
"Polite.",
"Good.",
"Interesting."
]
},

{
question:
"If school had loading screen?",

options:[
"Sleep tips",
"Exam ads",
"Attendance",
"Memes"
],

score:[40,80,20,90],

explanation:[
"Useful.",
"Capitalism.",
"Responsible.",
"Internet student."
]
},

{
question:
"If your pet gives advice?",

options:[
"Listen",
"Ignore",
"Record",
"Ask again"
],

score:[70,20,40,80],

explanation:[
"Risky.",
"Safe.",
"Evidence.",
"Negotiation."
]
},

{
question:
"If chairs become expensive?",

options:[
"Stand",
"Floor",
"Rent chair",
"Respect chair"
],

score:[20,40,80,90],

explanation:[
"Smart.",
"Budget mode.",
"Business idea.",
"Chair worship."
]
},

{
question:
"If weekends lasted 5 days?",

options:[
"Perfect",
"Study",
"Sleep",
"Forget weekdays"
],

score:[20,70,50,90],

explanation:[
"Balanced.",
"Suspicious.",
"Valid.",
"Chaos."
]
},

{
question:
"If phones talked?",

options:[
"Mute",
"Talk",
"Sell",
"Become friends"
],

score:[40,60,20,90],

explanation:[
"Peace.",
"Conversation.",
"Business.",
"Emotional attachment."
]
},

{
question:
"If brain had storage full?",

options:[
"Delete memories",
"Restart",
"Sleep",
"Buy upgrade"
],

score:[70,60,20,100],

explanation:[
"Scary.",
"Risky.",
"Healthy.",
"Premium brain."
]
}
];

function shuffleQuestions(){

return [...questions]

.sort(
()=>Math.random()-0.5
)

.slice(
0,
10
);

}
// function shuffleQuestions() {
//   return questions
//     .sort(() => Math.random() - 0.5)
//     .slice(0, 10);
// }