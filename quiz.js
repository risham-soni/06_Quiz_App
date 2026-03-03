const questions=[
    {
        question:'Which is the largest animal in the world?',
        answer:[
            {text:'Shark',correct:'False'},
            {text:'Blue Whale',correct:'True'},
            {text:'Elephant',correct:'False'},
            {text:'Giraffe',correct:'False'}
        ]
    },
    {
        question:'Which is the smallest country in the world?',
        answer:[
            {text:'Vatican City',correct:'True'},
            {text:'Bhutan',correct:'False'},
            {text:'Nepal',correct:'False'},
            {text:'Shri Lanka',correct:'False'}
        ]
    },
    {
        question:'Which is the largest desert in the world?',
        answer:[
            {text:'Kalahari',correct:'False'},
            {text:'Gobi',correct:'False'},
            {text:'Sahara',correct:'False'},
            {text:'Antarctica',correct:'True'}
        ]
    },
    {
        question:'Which is the smallest continent in the world?',
        answer:[
            {text:'Asia',correct:'False'},
            {text:'Australia',correct:'True'},
            {text:'Arctic',correct:'False'},
            {text:'Africa',correct:'False'}
        ]
    }
];

const questionElement=document.querySelector('.question');
const answerButton=document.querySelector('.answer-btn');

const nextButton=document.querySelector('.next-btn');

let currentQuestionIndex=0;
let score=0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML='Next';
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion=questions[currentQuestionIndex];

    let questionNo=currentQuestionIndex+1;

    questionElement.innerHTML=`${questionNo}.${currentQuestion.question}`;

    currentQuestion.answer.forEach((answer)=>{
        const button=document.createElement('button');
        button.innerHTML=answer.text;
        button.classList.add('ans-btn')
        answerButton.append(button);
        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener('click',selectAnswer);
    })
}

function resetState(){
    nextButton.style.display='none';
    while(answerButton.firstElementChild){
        answerButton.removeChild(answerButton.firstElementChild);
    }
    
}

function selectAnswer(e){
    const selectedButton=e.target;
    if(selectedButton.dataset.correct==='True'){
        selectedButton.classList.add('correct-ans-btn');
        score++;
    }else{
        selectedButton.classList.add('incorrect-ans-btn')
    }
    Array.from(answerButton.children).forEach((button)=>{
        if(button.dataset.correct==='True'){
            button.classList.add('correct-ans-btn');
        }
        button.disabled=true;
    })
    nextButton.style.display='block';
}

function showScore(){
    resetState();
    questionElement.innerHTML=`You scored ${score} out of ${questions.length}!`
    nextButton.innerHTML='Play Again!';
    nextButton.style.display='block';

}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener('click',()=>{
    if(currentQuestionIndex<questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})

startQuiz();