import { useRef, useState } from "react";
import "./TodoItem.css";

function TodoItem({ initialTitle }) {
  const [title, setTitle] = useState(initialTitle);
  const [draft, setDraft] = useState(null);
  const [completed, setCompleted] = useState(false);
  const editButton = useRef(null);

  function closeEditor() {
    setDraft(null);
    // Wait for React to show the button again before restoring keyboard focus.
    requestAnimationFrame(() => editButton.current?.focus());
  }

  function saveTask(event) {
    event.preventDefault();
    const nextTitle = draft.trim();
    if (!nextTitle) return;
    setTitle(nextTitle);
    closeEditor();
  }

  return (
    <li className="todo-item">
      {draft === null ? (
        <label className="left">
          <input
            type="checkbox"
            checked={completed}
            onChange={(event) => setCompleted(event.target.checked)}
          />
          <span>{title}</span>
        </label>
      ) : (
        <form
          className="task-editor"
          onSubmit={saveTask}
          onKeyDown={(event) => {
            if (event.key === "Escape") closeEditor();
          }}
        >
          <input
            aria-label="Task title"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            required
            autoFocus
          />
          <button type="submit" disabled={!draft.trim()}>Save</button>
          <button type="button" onClick={closeEditor}>Cancel</button>
        </form>
      )}

      <div className="buttons" hidden={draft !== null}>
        <button
          ref={editButton}
          type="button"
          aria-label={`Edit ${title}`}
          onClick={() => setDraft(title)}
        >
          ✏️
        </button>
        <button type="button" aria-label={`Delete ${title}`}>🗑️</button>
      </div>
    </li>
  );
}

export default TodoItem;
