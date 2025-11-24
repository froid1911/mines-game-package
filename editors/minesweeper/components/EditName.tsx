import { setName } from "document-model";
import type { FormEventHandler, MouseEventHandler } from "react";
import { useState } from "react";
import { useSelectedMinesweeperDocument } from "mines-game-package/document-models/minesweeper";

/** Displays the name of the selected Minesweeper document and allows editing it */
export function EditMinesweeperName() {
  const [minesweeperDocument, dispatch] = useSelectedMinesweeperDocument();
  const [isEditing, setIsEditing] = useState(false);

  if (!minesweeperDocument) return null;

  const minesweeperDocumentName = minesweeperDocument.header.name;

  const onClickEditMinesweeperName: MouseEventHandler<
    HTMLButtonElement
  > = () => {
    setIsEditing(true);
  };

  const onClickCancelEditMinesweeperName: MouseEventHandler<
    HTMLButtonElement
  > = () => {
    setIsEditing(false);
  };

  const onSubmitSetName: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const nameInput = form.elements.namedItem("name") as HTMLInputElement;
    const name = nameInput.value;
    if (!name) return;

    dispatch(setName(name));
    setIsEditing(false);
  };

  if (isEditing)
    return (
      <form
        className="flex gap-2 items-center justify-between"
        onSubmit={onSubmitSetName}
      >
        <input
          className="text-lg font-semibold text-gray-900 p-1"
          type="text"
          name="name"
          defaultValue={minesweeperDocumentName}
          autoFocus
        />
        <div className="flex gap-2">
          <button type="submit" className="text-sm text-gray-600">
            Save
          </button>
          <button
            className="text-sm text-red-800"
            onClick={onClickCancelEditMinesweeperName}
          >
            Cancel
          </button>
        </div>
      </form>
    );

  return (
    <div className="flex justify-between items-center">
      <h2 className="text-lg font-semibold text-gray-900">
        {minesweeperDocumentName}
      </h2>
      <button
        className="text-sm text-gray-600"
        onClick={onClickEditMinesweeperName}
      >
        Edit Name
      </button>
    </div>
  );
}
