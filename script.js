console.log("Hello World!");

function getComputerChoice() {
let result;

if (Math.random()  < 0.34)  {
    result = "rock";
}

else if (Math.random() <= 0.67) {
    result =  "paper";
}

else {
    result  = "scissors";
}
return result;
//console.log(result);
}



function getHumanChoice () {
   let answer = prompt('enter choice to play', '');
   return answer;
   //console.log(answer);  
}


let humanScore = 0;
let computerScore = 0;


function playRound(humanChoice, computerChoice) {
    computerChoice = getComputerChoice();
     humanChoice  = getHumanChoice().toLowerCase();

     if ((computerChoice == "paper" && humanChoice == "rock") || 
     (computerChoice == "scissors" && humanChoice == "paper") || 
     (computerChoice == "rock" && humanChoice == "scissors")) {
        computerScore++;
        console.log( `You lose! ${computerChoice} beats ${humanChoice} !`);
     }

     else if ((humanChoice == "paper" && computerChoice == "rock") ||
                  (humanChoice == "scissors" && computerChoice == "paper") ||
                  (humanChoice == "rock" && computerChoice == "scissors")) {
                    humanScore++;
                    console.log( `You win! ${humanChoice} beats ${computerChoice}`);
                  }

                  else if (computerChoice == humanChoice){
                    console.log(" it's a tie!... try again");
                  }

                  else {
                    console.log("input choice to play");
                  }
    
   
};
//playRound();

function playGame() {
    for (let x = 0; x <= 5; x++) {
        playRound();
    }
    console.log( `Computer:   ${computerScore} \n You:   ${humanScore}`);
    if (computerScore < humanScore) {
        console.log("You are the winner!")
    }
    else if(humanScore < computerScore) {
        console.log("Computer is the winner!")
    }
};

playGame();