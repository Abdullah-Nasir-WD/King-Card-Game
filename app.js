let imgOne = document.getElementById("img-1");
let imgTwo = document.getElementById("img-2");
let imgThree = document.getElementById("img-3");
let isFlipped = false;
let message = document.getElementById("message");

function changeImg(userNumber) {
  if (!isFlipped) {
    let KingNumber = Math.ceil(Math.random() * 3);

    if (KingNumber === 1) {
      imgOne.src = "Assets/King Card.png";
      imgTwo.src = "Assets/Joker Card.png";
      imgThree.src = "Assets/Joker Card.png";
    } 
    else if (KingNumber === 2) {
      imgOne.src = "Assets/Joker Card.png";
      imgTwo.src = "Assets/King Card.png";
      imgThree.src = "Assets/Joker Card.png";
    } 
    else if (KingNumber === 3) {
      imgOne.src = "Assets/Joker Card.png";
      imgTwo.src = "Assets/Joker Card.png";
      imgThree.src = "Assets/King Card.png";
    }

    // Flip all cards
    document.getElementById("card-1").classList.add("flipped");
    document.getElementById("card-2").classList.add("flipped");
    document.getElementById("card-3").classList.add("flipped");

    isFlipped = true;

    if (userNumber === KingNumber) {
      message.innerHTML = "You won!";
      message.style.color = "black";
    } else {
      message.innerHTML = "You lost!";
      message.style.color = "black";
    }
  }
}

function restart() {
  // Flip back
  document.getElementById("card-1").classList.remove("flipped");
  document.getElementById("card-2").classList.remove("flipped");
  document.getElementById("card-3").classList.remove("flipped");

  // Wait for flip animation to finish, then reset images
  setTimeout(() => {
    imgOne.src = "Assets/Card Back.png";
    imgTwo.src = "Assets/Card Back.png";
    imgThree.src = "Assets/Card Back.png";
    isFlipped = false;
    message.innerHTML = "";
  }, 800); // Match with CSS transition
}
