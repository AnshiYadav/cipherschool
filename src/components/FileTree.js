import React, { useState } from "react";

export default function FileTree({
  files,
  setFiles,
  activeFile,
  setActiveFile
}) {
  const [newName, setNewName] = useState("");

  function createFile() {
    const name = newName.trim() || `Component${Object.keys(files).length + 1}.jsx`;
    if (files[`/src/${name}`]) {
      alert("File exists");
      return;
    }
    const updated = {
      ...files,
      [`/src/${name}`]: {
        code: defaultTemplate(name),
      },
    };
    setFiles(updated);
    setActiveFile(`/src/${name}`);
    setNewName("");
  }

  function deleteFile(path) {
    if (!window.confirm(`Delete ${path}?`)) return;
    const copy = { ...files };
    delete copy[path];
    setFiles(copy);
    const keys = Object.keys(copy);
    setActiveFile(keys.length ? keys[0] : "");
  }

  function renameFile(path) {
    const nm = prompt("New filename (include extension .jsx/.js):", path.split("/").pop());
    if (!nm) return;
    const newPath = "/src/" + nm;
    if (files[newPath]) { alert("Name exists"); return; }
    const copy = { ...files };
    copy[newPath] = { ...copy[path] };
    delete copy[path];
    setFiles(copy);
    setActiveFile(newPath);
  }

  return (
    <div className="filetree">
      <div className="filetree-header">
        <input placeholder="new-file.jsx" value={newName} onChange={(e) => setNewName(e.target.value)} />
        <button onClick={createFile} className="btn small">Create</button>
      </div>

      <ul>
        {Object.keys(files).map((path) => (
          <li key={path} className={path === activeFile ? "active" : ""}>
            <button className="link" onClick={() => setActiveFile(path)}>{path.replace("/src/", "")}</button>
            <div className="ft-actions">
              <button onClick={() => renameFile(path)} className="tiny">✎</button>
              <button onClick={() => deleteFile(path)} className="tiny">🗑</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function defaultTemplate(name) {
  const compName = name.replace(/\.[^/.]+$/, "");
  return `import React from "react";

export default function ${compName}() {
  return (
    <div style={{padding:20}}>
      <h2>${compName}</h2>
      <p>This is ${compName} — edit me!</p>
    </div>
  );
}
`;
}
