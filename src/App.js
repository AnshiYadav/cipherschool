import React, { useState } from "react";
import { Sandpack } from "@codesandbox/sandpack-react";

export default function App() {
  const [files, setFiles] = useState({
    "/App.js": {
      code: `export default function App() {
  return <h1>Hello CipherStudio!</h1>;
}`,
    },
    "/index.js": {
      code: `import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const root = createRoot(document.getElementById("root"));
root.render(<App />);`,
    },
  });

  const [fileName, setFileName] = useState("");

  const addFile = () => {
    if (!fileName) return;
    setFiles({ ...files, ["/" + fileName]: { code: "" } });
    setFileName("");
  };

  const deleteFile = (name) => {
    const updated = { ...files };
    delete updated[name];
    setFiles(updated);
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div
        style={{
          width: "220px",
          background: "#1e1e1e",
          color: "white",
          padding: "10px",
        }}
      >
        <h3>CipherStudio</h3>
        <input
          style={{ width: "100%", marginBottom: "8px" }}
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          placeholder="newFile.js"
        />
        <button onClick={addFile}>Add File</button>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {Object.keys(files).map((f) => (
            <li key={f}>
              {f}{" "}
              <button
                onClick={() => deleteFile(f)}
                style={{ marginLeft: "10px" }}
              >
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div style={{ flex: 1 }}>
        <Sandpack
          template="react"
          files={files}
          theme="dark"
          options={{
            showTabs: true,
            showLineNumbers: true,
            editorHeight: "100vh",
            autorun: true,
          }}
        />
      </div>
    </div>
  );
}
