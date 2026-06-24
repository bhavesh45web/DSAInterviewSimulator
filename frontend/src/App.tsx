import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StateProvider } from './states';
import { Signup, Login } from './components/auth';
// import { LandingPage } from './components/landingpage';
// import { CodeEditor } from './components/playground';
import { Mainpage } from './components/mainpage';


export default function App() {

  return <BrowserRouter>
  <StateProvider>
  <Routes>
    
    <Route path="/" element={<div className='h-screen w-screen border-1 bg-yellow-200'>
      <CodeEditor/>
    </div>}>
      <Route path="auth/signup" element={<Signup/>}/>
      <Route path="auth/login" element={<Login/>}/>
    </Route>

    <Route path='/user/mainpage' element={<Mainpage/>}/>

   </Routes>
  </StateProvider>
  </BrowserRouter>
}


// import { useState, useRef, useContext } from 'react';
// //@ts-ignore
// import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
// import Editor from '@monaco-editor/react';

// import { StateContext } from '../states';

// export function CodeEditor() {
//   const [code, setCode] = useState('');
//   const editorRef = useRef(null);

//   const {response, setresponse} = useContext(StateContext);

//   function handleEditorMount(editor: any, monaco: any){
//     editorRef.current = editor;

//     editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
//       // trigger run/submit handler here
//     });
//   }

//   function handleChange(value: string | undefined){
//     setCode(value ?? "");
//   }

//   return (
//     <PanelGroup direction="horizontal" className="h-full w-full">
//       <Panel defaultSize={40} minSize={25} className="overflow-auto p-4">
//       </Panel>

//       <PanelResizeHandle className="w-1 bg-gray-700 hover:bg-blue-500 transition-colors cursor-col-resize" />

//       <Panel defaultSize={60} minSize={30}>
//         <Editor
//           height="70vh"
//           language="cpp"
//           theme="vs-dark"
//           value={code}
//           onChange={handleChange}
//           onMount={handleEditorMount}
//           options={{
//             fontSize: 14,
//             minimap: { enabled: false },
//             scrollBeyondLastLine: false,
//             automaticLayout: true,
//             tabSize: 4,
//             wordWrap: 'on',
//           }}
//         />
//       </Panel>
//     </PanelGroup>
//   );
// }


  