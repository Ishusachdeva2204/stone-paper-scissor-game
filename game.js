let userscore = 0;
let compscore = 0;
const choices = document.querySelectorAll(".choice");
 const msg = document.querySelector("#mess");
 const userScore = document.querySelector("#userscore");
 const compScore = document.querySelector("#compscore");

const genCompChoice = () =>{
    const options =["rock","paper","scissor"];
    const randidx = Math.floor(Math.random() * 3);
    return options[randidx] ;
};
const draw = () => {
    console.log("the game was draw");
    msg.innerText = "The game was Draw Try again!";
    msg.style.backgroundColor = "#081b31";
    
};

const showWin = (userwin , userchoice ,compChoice) => {
    if(userwin){
        userscore++;
        userScore.innerText = userscore;
        
        console.log("you win!");
        msg.innerText = "You Win!";
        
        msg.style.backgroundColor = "green";
        
        

    }
    else{
         compscore++;
        compScore.innerText = compscore;
        console.log("you lost!");
        
        msg.innerText = "You Lose!";
        msg.style.backgroundColor = "red";
        
        compsscore.inerText = compscore;
        compscore++;
    }
}

const playGame = (userchoice) =>{
    console.log("userchoice is",userchoice);
    const compChoice = genCompChoice();
    console.log("compchoice is ",compChoice);
    if(userchoice === compChoice){
        draw();
    }
    else{
        let userwin = true;
        if(userchoice === "rock"){
          userwin = compChoice === "paper"? false : true ;
        }
        else if(userchoice === "paper"){
            userwin = compChoice === "scissor"? false : true;
        }
        else{
             userwin = compChoice === "rock"? false : true;
        }
         showWin(userwin);
    }
   

}; 

choices.forEach((choice) => {
    
    choice.addEventListener("click", ()  => {
        const userchoice = choice.getAttribute("id");
        console.log("the choice was clicked", userchoice);
        playGame(userchoice);
    });

}); 