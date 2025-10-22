import React from "react";

export default function TopBar({ onNewProject, onSave, projectName, theme, setTheme }) {
  return (
    <div className="topbar">
      <div className="brand">CipherStudio</div>
      <div className="controls">
        <button onClick={onNewProject} className="btn">New Project</button>
        <button onClick={onSave} className="btn">Save</button>
        <div className="project-name">{projectName}</div>
        <label className="switch">
          <input
            type="checkbox"
            checked={theme === "dark"}
            onChange={(e) => setTheme(e.target.checked ? "dark" : "light")}
          />
          <span>Dark</span>
        </label>
      </div>
    </div>
  );
}
