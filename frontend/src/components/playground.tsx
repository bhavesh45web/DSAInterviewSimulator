import { useEffect, useRef, useState } from "react";
import { EditorView, basicSetup } from "codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";

export function CodeEditor() {
  const [code, setCode] = useState("// Type your code here...");
  const [evaluation, setevaluation] = useState("");
  const editorRef = useRef(null);
  const viewRef = useRef(null);

  useEffect(() => {
    
  const view = new EditorView({
    doc: code,
    extensions: [
      basicSetup,
      javascript(),
      oneDark,
      EditorView.updateListener.of((update) => {
        if (update.docChanged) {
          const newValue = update.state.doc.toString();
          // Use functional update to avoid dependency on 'code'
          setCode(newValue);
        }
      }),
    ],
    // @ts-ignore
      parent: editorRef.current,
  });
  // @ts-ignore
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, []);


  const Problem_statement = "Write a code to print square any number less than 10";

  async function submitCode() {

  let res = await fetch("http://localhost:3000/user/submitcode", {
    method : "POST",
    headers : {"Content-Type" : "application/json"},
    body : JSON.stringify({code : code, language : "python", problem : Problem_statement})
  });

  let data = await res.json();

  if(data.succeed == true) setevaluation(data.evaluation);
  
  }

  return <>
  <div className='absolute top-50 right-25'>
  <div ref={editorRef} className="h-100 w-100 border-1" />
  <button onClick={submitCode} className='h-8 w-25 border-1 my-5 mx-15'>Submit</button>

  <div className="h-25 w-80 border-1">{evaluation}</div>

  
  </div>
  </>
}



