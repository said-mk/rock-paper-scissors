//  Rock Paper Scissors

function getComputerChoice(){
    let choiceInt = Math.floor(Math.random()* 10); // get a number between 0(inclusive) 10(exclusive)
    let computerChoice = "";

    if (choiceInt < 4){
        computerChoice = "Rock";
        
    }else if (choiceInt >= 4 && choiceInt < 7){
        computerChoice = "Paper"
    }else if (choiceInt >= 7){
        computerChoice ="Scissors";
    }

    return computerChoice;
}