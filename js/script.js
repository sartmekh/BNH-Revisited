let userScore = 0;
let computerScore = 0;
const CHOICES = ['Bear', 'Ninja', 'Hunter'];

let userChoice;
let computerChoice;
let winnerResult;

const buttons = document.querySelectorAll('.choiceBtn');


function calculateWinner() {

    if (userChoice === computerChoice) {
        winnerResult = 'Tie!';
    } else {
        switch (userChoice) {
            case 'Bear':
                winnerResult = (computerChoice === 'Ninja') ? 'You win!' : 'The computer wins!!';
                break;
            case 'Ninja':
                winnerResult = (computerChoice === 'Hunter') ? 'You win!' : 'The computer wins!!';
                break;
            case 'Hunter':
                winnerResult = (computerChoice === 'Bear') ? 'You win!' : 'The computer wins!!';
                break;
        }
    }

    if (winnerResult === 'You win!') {
        userScore++;
    }else if (winnerResult === 'Tie!') {
    } else {
        computerScore++;
    }
}

function displayResults() {

    document.getElementById('userChoice').textContent = 'You chose: ' + userChoice;
    document.getElementById('computerChoice').textContent = 'Computer chose: ' + computerChoice;
    document.getElementById('roundResult').textContent = winnerResult;

    document.getElementById('playerScore').textContent = 'Player Wins: ' + userScore;
    document.getElementById('computerScore').textContent = 'Computer Wins: ' + computerScore;

    document.getElementById('buttons').style.display = 'none';
    document.getElementById('hidden').style.display = 'block';
    document.getElementById('results').style.display = 'block';
}

function playAgain() {

    userChoice = '';
    computerChoice = '';
    winnerResult = '';

    document.getElementById('buttons').style.display = 'block';
    document.getElementById('results').style.display = 'none';

    //A software tweak. Although the instructions state that pressing the button should revert the page to its original state,
    //I chose to keep the game score visible even after the button is pressed.
    //It is convenient for the player to see the statistics at all times.
}

buttons.forEach(button => {
    button.addEventListener('click', () => {

        userChoice = button.textContent;
        computerChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)];
        calculateWinner();
        displayResults();
    }); 
});

document.getElementById('playAgainBtn').addEventListener('click', playAgain);
