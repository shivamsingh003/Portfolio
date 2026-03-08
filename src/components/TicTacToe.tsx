import { useState, useCallback } from "react";

type Cell = "X" | "O" | null;

const WINNING_LINES = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6],
];

const getWinner = (board: Cell[]): Cell => {
  for (const [a,b,c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return null;
};

const getWinningLine = (board: Cell[]): number[] | null => {
  for (const line of WINNING_LINES) {
    const [a,b,c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return line;
  }
  return null;
};

const computerMove = (board: Cell[]): number => {
  // Try to win
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      const test = [...board]; test[i] = "O";
      if (getWinner(test) === "O") return i;
    }
  }
  // Block player
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      const test = [...board]; test[i] = "X";
      if (getWinner(test) === "X") return i;
    }
  }
  // Center, corners, edges
  if (!board[4]) return 4;
  const corners = [0,2,6,8].filter(i => !board[i]);
  if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
  const edges = [1,3,5,7].filter(i => !board[i]);
  return edges[Math.floor(Math.random() * edges.length)];
};

interface TicTacToeProps {
  onExit: () => void;
}

const TicTacToe = ({ onExit }: TicTacToeProps) => {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [gameOver, setGameOver] = useState(false);
  const [status, setStatus] = useState("Your move, X");
  const [exiting, setExiting] = useState(false);

  const winner = getWinner(board);
  const winLine = getWinningLine(board);
  const isDraw = !winner && board.every(Boolean);

  const handleClick = useCallback((i: number) => {
    if (board[i] || !isPlayerTurn || gameOver) return;

    const next = [...board];
    next[i] = "X";
    setBoard(next);

    const w = getWinner(next);
    if (w) { setStatus("You win!"); setGameOver(true); return; }
    if (next.every(Boolean)) { setStatus("Draw."); setGameOver(true); return; }

    setIsPlayerTurn(false);
    setStatus("Thinking...");

    setTimeout(() => {
      const ci = computerMove(next);
      next[ci] = "O";
      setBoard([...next]);

      const w2 = getWinner(next);
      if (w2) { setStatus("Computer wins."); setGameOver(true); return; }
      if (next.every(Boolean)) { setStatus("Draw."); setGameOver(true); return; }

      setIsPlayerTurn(true);
      setStatus("Your move, X");
    }, 400 + Math.random() * 300);
  }, [board, isPlayerTurn, gameOver]);

  const reset = () => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setGameOver(false);
    setStatus("Your move, X");
  };

  const handleExit = () => {
    setExiting(true);
    setTimeout(onExit, 600);
  };

  return (
    <div className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background transition-opacity duration-500 ${exiting ? "opacity-0" : "opacity-100"}`}>
      {/* Scanline overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.03,
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(183 100% 50% / 0.05) 2px, hsl(183 100% 50% / 0.05) 4px)",
        }}
      />

      <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-1">
        <span className="text-primary neon-glow font-bold text-sm">A</span> Special Game
      </p>
      <h2 className="text-primary text-2xl sm:text-3xl font-bold tracking-[0.2em] uppercase mb-2 neon-glow">
        Tic-Tac-Toe
      </h2>
      <p className="text-muted-foreground text-xs tracking-wider mb-6">{status}</p>

      {/* Grid */}
      <div
        className="grid grid-cols-3 gap-0 relative"
        style={{
          filter: "drop-shadow(0 0 12px hsl(183 100% 50% / 0.15))",
        }}
      >
        {board.map((cell, i) => {
          const isWinCell = winLine?.includes(i);
          const row = Math.floor(i / 3);
          const col = i % 3;
          return (
            <button
              key={i}
              onClick={() => handleClick(i)}
              className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center text-3xl sm:text-4xl font-bold transition-all duration-200 relative"
              style={{
                borderRight: col < 2 ? "1px solid hsl(183 100% 50% / 0.25)" : "none",
                borderBottom: row < 2 ? "1px solid hsl(183 100% 50% / 0.25)" : "none",
                cursor: cell || gameOver || !isPlayerTurn ? "default" : "pointer",
                background: isWinCell ? "hsl(183 100% 50% / 0.06)" : "transparent",
              }}
            >
              {cell === "X" && (
                <span
                  className="text-primary animate-scale-in"
                  style={{ textShadow: "0 0 8px hsl(183 100% 50% / 0.5)" }}
                >
                  ✕
                </span>
              )}
              {cell === "O" && (
                <span
                  className="animate-scale-in"
                  style={{
                    color: "hsl(270 100% 65%)",
                    textShadow: "0 0 8px hsl(270 100% 65% / 0.5)",
                  }}
                >
                  ○
                </span>
              )}
              {!cell && !gameOver && isPlayerTurn && (
                <span className="absolute inset-0 opacity-0 hover:opacity-100 flex items-center justify-center text-primary/10 transition-opacity">
                  ✕
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex gap-4 mt-8">
        {gameOver && (
          <button
            onClick={reset}
            className="glass-card px-5 py-2 rounded-lg text-primary text-sm tracking-wider uppercase hover:neon-glow-box transition-all"
          >
            Play Again
          </button>
        )}
        <button
          onClick={handleExit}
          className="glass-card px-5 py-2 rounded-lg text-muted-foreground text-sm tracking-wider uppercase hover:text-primary transition-all"
        >
          Back to Portfolio
        </button>
      </div>

      <p className="absolute bottom-6 text-muted-foreground/30 text-[10px] tracking-widest uppercase">
        Secret unlocked
      </p>
    </div>
  );
};

export default TicTacToe;