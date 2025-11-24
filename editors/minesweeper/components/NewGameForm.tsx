import { useState } from "react";

interface NewGameFormProps {
  onStartGame: (width: number, height: number, mineCount: number) => void;
  disabled?: boolean;
}

const DIFFICULTY_PRESETS = {
  beginner: {
    width: 9,
    height: 9,
    mines: 10,
    label: "Beginner (9×9, 10 mines)",
  },
  intermediate: {
    width: 16,
    height: 16,
    mines: 40,
    label: "Intermediate (16×16, 40 mines)",
  },
  expert: {
    width: 30,
    height: 16,
    mines: 99,
    label: "Expert (30×16, 99 mines)",
  },
  custom: { width: 10, height: 10, mines: 10, label: "Custom" },
};

export function NewGameForm({ onStartGame, disabled }: NewGameFormProps) {
  const [difficulty, setDifficulty] =
    useState<keyof typeof DIFFICULTY_PRESETS>("beginner");
  const [width, setWidth] = useState(DIFFICULTY_PRESETS.beginner.width);
  const [height, setHeight] = useState(DIFFICULTY_PRESETS.beginner.height);
  const [mineCount, setMineCount] = useState(DIFFICULTY_PRESETS.beginner.mines);

  const handleDifficultyChange = (
    newDifficulty: keyof typeof DIFFICULTY_PRESETS,
  ) => {
    setDifficulty(newDifficulty);
    const preset = DIFFICULTY_PRESETS[newDifficulty];
    setWidth(preset.width);
    setHeight(preset.height);
    setMineCount(preset.mines);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const totalCells = width * height;
    if (mineCount >= totalCells) {
      alert(`Mine count must be less than total cells (${totalCells})`);
      return;
    }

    if (width <= 0 || height <= 0 || mineCount <= 0) {
      alert("All values must be positive numbers");
      return;
    }

    onStartGame(width, height, mineCount);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 p-6 rounded-lg border border-gray-200"
    >
      <h2 className="text-xl font-bold mb-4">New Game</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Difficulty
          </label>
          <select
            value={difficulty}
            onChange={(e) =>
              handleDifficultyChange(
                e.target.value as keyof typeof DIFFICULTY_PRESETS,
              )
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={disabled}
          >
            {Object.entries(DIFFICULTY_PRESETS).map(([key, preset]) => (
              <option key={key} value={key}>
                {preset.label}
              </option>
            ))}
          </select>
        </div>

        {difficulty === "custom" && (
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Width
              </label>
              <input
                type="number"
                min="4"
                max="50"
                value={width}
                onChange={(e) => setWidth(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={disabled}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Height
              </label>
              <input
                type="number"
                min="4"
                max="50"
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={disabled}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mines
              </label>
              <input
                type="number"
                min="1"
                max={width * height - 1}
                value={mineCount}
                onChange={(e) => setMineCount(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={disabled}
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={disabled}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium transition-colors"
        >
          Start Game
        </button>
      </div>
    </form>
  );
}
