const GameBoard = (() => {
    const board = ["", "", "", "", "", "", "", "", ""];
    const getBoard = () => board;
    const updateCell = (index, symbol) => {
      if (board[index] === "") board[index] = symbol;
    };
    const resetBoard = () => board.fill("");
    return { getBoard, updateCell, resetBoard };
  })();
  
  const DisplayController = (() => {
    const boardDiv = document.getElementById("gameBoard");
    const statusText = document.getElementById("status");
  
    const render = () => {
      boardDiv.innerHTML = "";
      GameBoard.getBoard().forEach((cell, index) => {
        const cellDiv = document.createElement("div");
        cellDiv.classList.add("cell");
        cellDiv.textContent = cell;
        cellDiv.addEventListener("click", () => Game.handleMove(index));
        boardDiv.appendChild(cellDiv);
      });
    };
  
    const setStatus = (message) => {
      statusText.textContent = message;
    };
    return { render, setStatus };
})();

const Game = (() => {
  let currentPlayer = "X";
  let gameOver = false;

  const winningCombos = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
  ];

  const handleMove = (index) => {
    if (gameOver || GameBoard.getBoard()[index] !== "") return;
    GameBoard.updateCell(index, currentPlayer);
    DisplayController.render();
    if (checkWin(currentPlayer)) {
      DisplayController.setStatus(`${currentPlayer} wins!`);
      gameOver = true;
    } else if (GameBoard.getBoard().every(cell => cell !== "")) {
      DisplayController.setStatus("It's a draw!");
      gameOver = true;
    } else {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      DisplayController.setStatus(`Turn: ${currentPlayer}`);
    }
  };
  const checkWin = (player) => {
    return winningCombos.some(combo =>
      combo.every(index => GameBoard.getBoard()[index] === player)
    );
  };

  const restart = () => {
    GameBoard.resetBoard();
    currentPlayer = "X";
    gameOver = false;
    DisplayController.setStatus(`Turn: ${currentPlayer}`);
    DisplayController.render();
  };

  document.getElementById("restartBtn").addEventListener("click", restart);

  return { handleMove, restart };
})();

Game.restart();
  