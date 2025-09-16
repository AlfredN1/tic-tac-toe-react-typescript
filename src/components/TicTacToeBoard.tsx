import { useState } from "react";
import GameSquare from "./GameSquare";
import StatusMessage from "./StatusMessage";
import "../App.css";

// Definiera vad som kan vara i en ruta
type CellValue = "X" | "O" | null;

const TicTacToeBoard = () => {
  // Skapa spelplanen med 9 tomma rutor
  const [gameBoard, setGameBoard] = useState<CellValue[]>([
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
  ]);

  // Håll koll på vems tur det är (börja med X)
  const [currentPlayer, setCurrentPlayer] = useState<"X" | "O">("X");

  // Funktion för att kolla om någon har vunnit
  const checkWinner = () => {
    // Kolla alla rader
    if (
      gameBoard[0] &&
      gameBoard[0] === gameBoard[1] &&
      gameBoard[0] === gameBoard[2]
    ) {
      return gameBoard[0];
    }
    if (
      gameBoard[3] &&
      gameBoard[3] === gameBoard[4] &&
      gameBoard[3] === gameBoard[5]
    ) {
      return gameBoard[3];
    }
    if (
      gameBoard[6] &&
      gameBoard[6] === gameBoard[7] &&
      gameBoard[6] === gameBoard[8]
    ) {
      return gameBoard[6];
    }

    // Kolla alla kolumner
    if (
      gameBoard[0] &&
      gameBoard[0] === gameBoard[3] &&
      gameBoard[0] === gameBoard[6]
    ) {
      return gameBoard[0];
    }
    if (
      gameBoard[1] &&
      gameBoard[1] === gameBoard[4] &&
      gameBoard[1] === gameBoard[7]
    ) {
      return gameBoard[1];
    }
    if (
      gameBoard[2] &&
      gameBoard[2] === gameBoard[5] &&
      gameBoard[2] === gameBoard[8]
    ) {
      return gameBoard[2];
    }

    // Kolla diagonaler
    if (
      gameBoard[0] &&
      gameBoard[0] === gameBoard[4] &&
      gameBoard[0] === gameBoard[8]
    ) {
      return gameBoard[0];
    }
    if (
      gameBoard[2] &&
      gameBoard[2] === gameBoard[4] &&
      gameBoard[2] === gameBoard[6]
    ) {
      return gameBoard[2];
    }

    return null;
  };

  // Funktion som körs när man klickar på en ruta
  const handleSquareClick = (index: number) => {
    // Kolla om rutan redan är fylld
    if (gameBoard[index] !== null) {
      return;
    }

    // Kolla om spelet redan är slut
    if (checkWinner() !== null) {
      return;
    }

    // Skapa en ny spelplan
    const newBoard = [...gameBoard];
    newBoard[index] = currentPlayer;
    setGameBoard(newBoard);

    // Byt spelare
    if (currentPlayer === "X") {
      setCurrentPlayer("O");
    } else {
      setCurrentPlayer("X");
    }
  };

  // Funktion för att starta om spelet
  const restartGame = () => {
    setGameBoard([null, null, null, null, null, null, null, null, null]);
    setCurrentPlayer("X");
  };

  // Kolla om det är oavgjort
  const checkTie = () => {
    let allFilled = true;
    for (let i = 0; i < gameBoard.length; i++) {
      if (gameBoard[i] === null) {
        allFilled = false;
        break;
      }
    }
    return allFilled && checkWinner() === null;
  };

  const winner = checkWinner();
  const isTie = checkTie();

  return (
    <div className="game-container">
      <h1>Tic-Tac-Toe Spel</h1>

      <StatusMessage
        winner={winner}
        isTie={isTie}
        currentPlayer={currentPlayer}
      />

      {/* Spelplanen - gör varje ruta separat istället för map */}
      <div className="board">
        <GameSquare value={gameBoard[0]} onClick={() => handleSquareClick(0)} />
        <GameSquare value={gameBoard[1]} onClick={() => handleSquareClick(1)} />
        <GameSquare value={gameBoard[2]} onClick={() => handleSquareClick(2)} />
        <GameSquare value={gameBoard[3]} onClick={() => handleSquareClick(3)} />
        <GameSquare value={gameBoard[4]} onClick={() => handleSquareClick(4)} />
        <GameSquare value={gameBoard[5]} onClick={() => handleSquareClick(5)} />
        <GameSquare value={gameBoard[6]} onClick={() => handleSquareClick(6)} />
        <GameSquare value={gameBoard[7]} onClick={() => handleSquareClick(7)} />
        <GameSquare value={gameBoard[8]} onClick={() => handleSquareClick(8)} />
      </div>

      <button className="reset-button" onClick={restartGame}>
        Starta om spelet
      </button>

      <div>
        <p>Klicka på en tom ruta för att sätta ditt märke!</p>
        <p>Första spelaren är alltid X</p>
      </div>
    </div>
  );
};

export default TicTacToeBoard;
