import { useState, useRef, useContext } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import type { editor as MonacoEditor } from 'monaco-editor';
import { StateContext } from '../states';

export function CodeEditor() {
  const [code, setCode] = useState('');
  const editorRef = useRef<MonacoEditor.IStandaloneCodeEditor | null>(null);

  const context = useContext(StateContext);
  if (!context) throw new Error("CodeEditor must be used within a StateProvider");
  // @ts-ignore
  const { response, setresponse, language } = context;

  async function submitCode() {
    const res = await fetch("http://localhost:3000/user/submitcode", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, language, problem: response }),
    });

    const data = await res.json();
    if (data.succeed) setresponse(data.evaluation);
  }

  const handleEditorMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;

    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      submitCode();
    });
  };

  function handleChange(value: string | undefined) {
    setCode(value ?? '');
  }

  return (
    <Editor
      height="100%"
      language="cpp"
      theme="vs-dark"
      value={code}
      onChange={handleChange}
      onMount={handleEditorMount}
      options={{
        fontSize: 14,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: 4,
        wordWrap: 'on',
      }}
    />
  );
}