"use strict";

// console.log(document.querySelector('.message'));

// document.querySelector(".check").addEventListener("click",
//     function() {
//         console.log(document.querySelector(".guess").value);
//     }
// );


// assign the secret number
const secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const displayMessage = function (message) {
  document.querySelector(".message").textContent = message;
};

const displayScore = function (score) {
  document.querySelector(".score").textContent = score;
};

const displayNumber = function (number) {
  document.querySelector(".number").textContent = number;
};




document.querySelector(".check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);
  console.log(guess, typeof guess);


  // when there is no value
  if (!guess) {
    displayMessage("No Number!");


    // ehen we win
  } else if (guess === secretNumber) {
    displayMessage("Correct Number!");
    
    document.querySelector("body").style.backgroundColor = "#60b347";
    document.querySelector(".number").style.width = "30rem";
    document.querySelector(".number").textContent = secretNumber;

    // high scosre text
   if (score > highscore) {
        highscore = score;
        document.querySelector(".highscore").textContent = highscore;
   }

  

  //  2 condition (too high & low)
  } else if ( guess !== secretNumber) {
    if (score > 1) {
      document.querySelector(".message").textContent = guess > secretNumber? "Too high!" : "Too low!";
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      document.querySelector(".message").textContent = "You lost the game!";
      document.querySelector(".score").textContent = 0;
    }
  } 

});


// else if (guess > secretNumber) {
//   if (score > 1) {
//     document.querySelector(".message").textContent = "Too high!";
//     score--;
//     document.querySelector(".score").textContent = score;
//   } else {
//     document.querySelector(".message").textContent = "You lost the game!";
//     document.querySelector(".score").textContent = 0;
//   }
// } else if (guess < secretNumber) {
//   if (score > 1) {
//     document.querySelector(".message").textContent = "Too Low!";
//     score--;
//     document.querySelector(".score").textContent = score;
//   } else {
//     document.querySelector(".message").textContent = "You lost the game!";
//     document.querySelector(".score").textContent = 0;
//   }
// }
// 

// again button
document.querySelector(".again").addEventListener("click", 
    function() {
        secretNumber = Math.trunc(Math.random() * 20) + 1;
        score = 20;

        document.querySelector(".number").textContent = "?";
        document.querySelector(".message").textContent = "Start guessing...";
        document.querySelector("body").style.backgroundColor = "#222";
        document.querySelector(".number").style.width = "15rem";
        document.querySelector(".score").textContent = score;
        document.querySelector(".guess").value = '';
    }
);
