import React, { useState } from "react";

export default function Controls({
  autosave,
  setAutosave,
  projects,
  loadProjectById,
  deleteProjectById,
  projectId
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="controls-panel">
      <div>
        <label>
          <input type="checkbox" checked={autosave} onChange={(e) => setAutosave(e.target.checked)} />
          Autosave
        </label>
      </div>

      <div className="saved-list">
        <div className="saved-title">Saved Projects</div>
        {Object.keys(projects).length === 0 && <div className="muted">No saved projects</div>}
        <ul>
          {Object.values(projects).map((p) => (
            <li key={p.id} className={p.id === projectId ? "active" : ""}>
              <button onClick={() => loadProjectById(p.id)} className="link">{p.name || "Untitled"}</button>
              <button onClick={() => deleteProjectById(p.id)} className="del">✕</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
