//  Rock Paper Scissors;
// This is an odin project first javascript ;
// The structure and design was given by `The Odin Project` I did slight modification though;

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

function playRound(humanChoice, computerChoice){
    
    // win condition: rock beats scissors, scissors beats paper, and paper beats rock.
    // Win conditioned around human;
    if (humanChoice === "rock" && computerChoice === "scissors"){
        console.log(`You win! ${humanChoice} beats ${computerChoice}`)
        humanScore += 1;
    } else if (humanChoice === "scissors" && computerChoice === "paper"){
        console.log(`You win! ${humanChoice} beats ${computerChoice}`)
        humanScore += 1;
    } else if (humanChoice === "paper" && computerChoice === "rock"){
        console.log(`You win! ${humanChoice} beats ${computerChoice}`)
        humanScore += 1;
    } else if (humanChoice === computerChoice){
        console.log("it's tie!")

    } else {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`)
        computerScore += 1;
    }
}

function playGame(){

    
    let roundNo = 0;
    // play game while number of Round is less than 5;
    function game(){
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        
        playRound(humanChoice, computerChoice);
        roundNo +=1;
        if (roundNo < 5){
            game();
        }

    }

    game() // play game

    // Declare winner

    if (humanScore > computerScore){
        console.log(`You won the game! ${humanScore} to ${computerScore}`);
    } else if (humanScore < computerScore) {
        console.log(`You lose the game! ${computerScore} to ${humanScore}`)
    } else{
        console.log(`its a tie! ${computerScore} to ${humanScore}`)
    }
}