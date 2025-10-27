let secretNumber = 7;
let userGuess = +prompt("Enter a number between 1 and 10:");

if (userGuess === secretNumber) {
    console.log("🎯 Correct!");
} else if (userGuess === secretNumber - 1 || userGuess === secretNumber + 1) {
    console.log("Bas ek step door ho");
} else if (userGuess >= secretNumber - 2 && userGuess <= secretNumber + 2) {
    console.log("Thoda sa or try karo, qareeb ho rahe ho");
} else if (userGuess < secretNumber - 2) {
    console.log("Low guess hai");
} else {
    console.log("Thoda sa better guess");
}
