const cheakboxs = document.querySelectorAll('.circle');
const inputboxes = document.querySelectorAll('.task input');
const alert= document.querySelector('.body p');
const progressbar=document.querySelector('.progressbar div');
const progressbarSpan=document.querySelector('.progressbar div span');
const allGoals=JSON.parse(localStorage.getItem('allGoals'))||{};
let completedGoalsCount;
let Quotes=document.querySelector('legend');
let downQuotes=document.querySelector('.foot p');

const allQuotes = [
    'Raise the bar by completing your goals!',
    'Just a step away, keep going!',
    'Well begun is half done!',
    'Whoa! You just completed all the goals, time for chill :D',
]


if(JSON.stringify(allGoals)!=='{}'){
    inputboxes.forEach(input=>{
        input.value=allGoals[input.id].name;
    })
    cheakboxs.forEach(ele=>{
        if(allGoals[ele.nextElementSibling.id].completed){
            ele.classList.add('completed');
            ele.nextElementSibling.classList.add('line');
            ele.firstChild.classList.add('tickvis');
        }
    })
    completedGoalsCount = Object.values(allGoals).filter((goal)=>goal.completed).length;
    progressbar.style.width=`${completedGoalsCount/3*100}%`;
    progressbarSpan.innerText=`"${completedGoalsCount}/3 completed"`;
    Quotes.innerText=allQuotes[completedGoalsCount];
    if(completedGoalsCount===3){
            downQuotes.innerText="Keep going you are making greate progress"
      }
}

cheakboxs.forEach(ele=>{
    ele.addEventListener('click',(e)=>{
        const allFieldFilled= [...inputboxes].every(input=>{
        return input.value ;
    })
    
    if(allFieldFilled){
        ele.classList.toggle('completed');
        ele.firstChild.classList.toggle('tickvis');
        ele.nextElementSibling.classList.toggle('line');
        allGoals[ele.nextElementSibling.id]['completed']=!allGoals[ele.nextElementSibling.id]['completed'];
        localStorage.setItem('allGoals',JSON.stringify(allGoals));
        completedGoalsCount = Object.values(allGoals).filter((goal)=>goal.completed).length
        progressbar.style.width=`${completedGoalsCount/3*100}%`
        progressbarSpan.innerText=`"${completedGoalsCount}/3 completed"`;
         Quotes.innerText=allQuotes[completedGoalsCount];

        if(completedGoalsCount===3){
            downQuotes.innerText="Keep going you are making greate progress"
        }
    }
    else{
        alert.setAttribute('id','alertvis') ;
    }
        
    });
});

inputboxes.forEach(input=>{
    input.addEventListener('focus',()=>{
    alert.removeAttribute('id') ;  
    });
    
    input.addEventListener('input',(e)=>{
        if(allGoals[input.id].completed){
            input.value=allGoals[input.id].name;
            return;
        }


        allGoals[input.id]={
            name:input.value,
            completed: false,
        };
        localStorage.setItem('allGoals',JSON.stringify(allGoals));
    });
});








