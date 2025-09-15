
let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
  }
  
  updateScoreElements();

  /*
  if (!score) {
    score = {
      wins: 0,
      losses: 0,
      ties: 0
    };
  }
  */

let isAutoPlaying = false;
let intervalId;
function autoPlay() {
   if (!isAutoPlaying) {
    intervalId = setInterval(function () {
        const playerMove = pickComputerMove();
        playGame(playerMove);
    }, 1000);
    isAutoPlaying = true;

  } else {
    clearInterval(intervalId);
    isAutoPlaying = false;
   }
  
}

    

  function playGame(playerMove) {
    const computerMove = pickComputerMove();
    let result = '';
  
      if (playerMove === 'Scissors') {
          if (computerMove === 'Rock') {
            result = 'You lose';
        }else if (computerMove === 'Paper'){
            result = 'You win';
        } else if (computerMove === 'Scissors') {
            result = 'Tie';
        }
      } else if (playerMove === 'Paper') {
          if (computerMove === 'Rock') {
            result = 'You win';
        }else if (computerMove === 'Paper'){
            result = 'Tie';
        } else if (computerMove === 'Scissors') {
            result = 'You lose';
        }
      } else if (playerMove === 'Rock') {
          if (computerMove === 'Rock') {
            result = 'Tie';
        }else if (computerMove === 'Paper'){
            result = 'You lose';
        } else if (computerMove === 'Scissors') {
            result = 'You win';
        }
      }
  
      if (result === 'You win') {
        score.wins++;
      } else if (result === 'You lose') {
        score.losses++;
      } else if (result === 'Tie') {
        score.ties++;
      }
  
      localStorage.setItem('score', JSON.stringify(score));
        updateScoreElements();
       
        document.querySelector('.js-result').innerHTML = result;
        
        document.querySelector('.js-moves').innerHTML = `You <img src="images/${playerMove}-emoji.png" alt="" class="move-icon">
        <img src="images/${computerMove}-emoji.png" class="move-icon" alt="">
        Computer`

    } 

  function updateScoreElements() {
    document.querySelector('.js-score').innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`; 

  }

  function pickComputerMove() {
    const randomNum = Math.random();
    let computerMove = '';
  
      if (randomNum >= 0 && randomNum < 1/3) {
         computerMove = ('Rock'); 
      } else if (randomNum >= 1/3 && randomNum < 2/3) {
          computerMove = ('Paper');
      } else if (randomNum >= 2/3 && randomNum < 1) {
          computerMove = ('Scissors');
      }
      return computerMove;
  }

 