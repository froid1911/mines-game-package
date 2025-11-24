import { useEffect, useState } from "react";

interface GameStatusProps {
  gameStatus: string;
  mineCount: number;
  flagsPlaced: number;
  startTime: string | null;
  endTime: string | null;
  onReset: () => void;
}

export function GameStatus({
  gameStatus,
  mineCount,
  flagsPlaced,
  startTime,
  endTime,
  onReset,
}: GameStatusProps) {
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    if (gameStatus !== "playing" || !startTime) {
      return;
    }

    const interval = setInterval(() => {
      const start = new Date(startTime).getTime();
      const now = endTime ? new Date(endTime).getTime() : Date.now();
      setElapsedTime(Math.floor((now - start) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [gameStatus, startTime, endTime]);

  useEffect(() => {
    if (startTime && endTime) {
      const start = new Date(startTime).getTime();
      const end = new Date(endTime).getTime();
      setElapsedTime(Math.floor((end - start) / 1000));
    }
  }, [startTime, endTime]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const getStatusDisplay = () => {
    switch (gameStatus) {
      case "won":
        return {
          emoji: "🎉",
          text: "You Won!",
          className: "bg-green-100 border-green-300 text-green-800",
        };
      case "lost":
        return {
          emoji: "💥",
          text: "Game Over",
          className: "bg-red-100 border-red-300 text-red-800",
        };
      case "playing":
        return {
          emoji: "🎮",
          text: "Playing",
          className: "bg-blue-100 border-blue-300 text-blue-800",
        };
      default:
        return {
          emoji: "⏸️",
          text: "Not Started",
          className: "bg-gray-100 border-gray-300 text-gray-800",
        };
    }
  };

  const status = getStatusDisplay();
  const remainingMines = mineCount - flagsPlaced;

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div
          className={`px-4 py-2 rounded-md border-2 font-bold ${status.className}`}
        >
          <span className="mr-2">{status.emoji}</span>
          {status.text}
        </div>

        <button
          onClick={onReset}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
        >
          Reset Game
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="bg-gray-50 p-3 rounded-md border border-gray-200">
          <div className="text-2xl font-bold text-gray-700">
            {remainingMines}
          </div>
          <div className="text-xs text-gray-600 mt-1">Mines Left</div>
        </div>

        <div className="bg-gray-50 p-3 rounded-md border border-gray-200">
          <div className="text-2xl font-bold text-gray-700">{flagsPlaced}</div>
          <div className="text-xs text-gray-600 mt-1">Flags Placed</div>
        </div>

        <div className="bg-gray-50 p-3 rounded-md border border-gray-200">
          <div className="text-2xl font-bold text-gray-700">
            {formatTime(elapsedTime)}
          </div>
          <div className="text-xs text-gray-600 mt-1">Time</div>
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-md">
        <p>
          <span className="font-semibold">Left Click:</span> Reveal cell
        </p>
        <p>
          <span className="font-semibold">Right Click:</span> Place/remove flag
        </p>
      </div>
    </div>
  );
}
