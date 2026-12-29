//  Rock Paper Scissors

function getComputerChoice(){
    let choiceInt = Math.floor(Math.random()* 10); // get a number between 0(inclusive) 10(exclusive)
    let computerChoice = "";

    if (choiceInt < 4){
        computerChoice = "rock";
        
    }else if (choiceInt >= 4 && choiceInt < 7){
        computerChoice = "paper"
    }else if (choiceInt >= 7){
        computerChoice ="scissors";
    }

    return computerChoice;
}

function getHumanChoice(){
    let humanChoice = "";
    humanChoice = prompt("Enter your choice");
    humanChoice = humanChoice.toLowerCase();
    return humanChoice;
}

let humanScore = 0;
let computerScore = 0;

