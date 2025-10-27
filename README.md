# Guess Number Game

## Description
This is a simple JavaScript Guess Number Game.  
The computer has a secret number (1 to 10), and the user has to guess it. Based on the user's guess, the game provides hints using console messages.

---

## How to Play
1. Open the game in a browser or run the `app.js` file in a JavaScript environment.
2. The game will prompt you to enter a number between 1 and 10.
3. Check the console for feedback:
   - 🎯 Correct! → User guessed the number correctly.
   - Bas ek step door ho! → User is one number away from the correct answer.
   - Thoda sa or try karo, qareeb ho rahe ho! → User is close to the correct number.
   - Thoda sa better guess! → User is a little far from the correct number.
   - Low guess hai ya bohot door ho! → User's guess is too low or far from the correct number.

---

## Files
- `index.html` → Optional HTML file for running the game.
- `app.js` → Main JavaScript file containing the game logic.

---

## Logic
- A secret number is saved in a variable (`let secretNumber = 7;`).
- User input is taken using `prompt()`.
- Conditional statements (`if`, `else if`, `else`) are used to compare the user's guess with the secret number and display appropriate console messages.

---

## Author
Muhammad Ajmal
