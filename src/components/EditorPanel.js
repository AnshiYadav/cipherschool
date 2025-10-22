import React, { useEffect, useRef } from "react";
import { SandpackProvider, SandpackLayout, SandpackCodeEditor, SandpackPreview } from "@codesandbox/sandpack-react";

/**
 * files: { "/src/App.jsx": { code: '...' }, "/src/index.js": { code: '...' } }
 * onFileChange(path, newCode)
 */
export default function EditorPanel({ files, activeFile, onFileChange, template }) {
  const sandpackFiles = {};

  // convert to Sandpack format
  Object.keys(files).forEach((p) => {
    // Sandpack expects files like "/App.js" or "/src/index.js"
    sandpackFiles[p.replace(/^\/*/, "/")] = files[p].code;
  });

  // Add package.json and index.html / entry if missing
  const sandboxFiles = {
    "/package.json": {
      code: JSON.stringify({
        name: "cipherstudio-sandbox",
        dependencies: {
          react: "18.2.0",
          "react-dom": "18.2.0"
        }
      }, null, 2)
    },
    ...sandpackFiles,
  };

  // Sandpack's editor has its own change event; we wire it via onFileChange by using the code editor's onChange
  return (
    <SandpackProvider
      template="react"
      files={sandboxFiles}
      options={{ autorun: true, activeFile: activeFile || "/src/App.jsx" }}
    >
      <SandpackLayout style={{ height: "100%" }}>
        <div className="editor-wrap">
          <SandpackCodeEditor
            showTabs
            showLineNumbers
            wrapContent
            onChange={(newCode, editor) => {
              const path = editor?.activeFile || activeFile;
              if (path && onFileChange) onFileChange(path, newCode);
            }}
          />
        </div>

        <div className="preview-wrap">
          <SandpackPreview />
        </div>
      </SandpackLayout>
    </SandpackProvider>
  );
}
