import { BrowserRouter, Routes, Route } from 'react-router-dom';


import { StateProvider } from './states';
// import { LandingPage } from './components/landingpage';
import { Signup, Login } from './components/auth';
import { Mainpage } from './components/mainpage';
// import { CreateTest } from './components/Test_generate';


export default function App() {

  return <BrowserRouter>
  <StateProvider>
  <Routes>
    
    <Route path="/" element={<CreateTest/>}>
      <Route path="auth/signup" element={<Signup/>}/>
      <Route path="auth/login" element={<Login/>}/>
    </Route>


    <Route path='/user/mainpage' element={<Mainpage/>}/>

   </Routes>
  </StateProvider>
  </BrowserRouter>
}


import { useState } from "react";

let input_styles = "h-10 w-60 border-1 px-2 mx-7 my-7";

export function CreateTest() {

    const [topic1, settopic1] = useState("");
    const [topic2, settopic2] = useState("");
    const [topic3, settopic3] = useState("");

    const [diff_level, setdiff_level] = useState("");

    function set_topic1(e : any) {
        settopic1(e.target.value);
    }
    function set_topic2(e : any) {
        settopic2(e.target.value);
    }
    function set_topic3(e : any) {
        settopic3(e.target.value);
    }


    async function generateTest() {
        let res = await fetch("http://localhost:3000/generateTest", {
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({topics : [topic1, topic2, topic3], diff_level : diff_level})
        })

        let data = res.json();

        console.log(data);
    }


    return <>

        <input type="text" value={topic1} className={input_styles} placeholder="Topic 1" onChange={set_topic1}/>
        <input type="text" value={topic2} className={input_styles} placeholder="Topic 2" onChange={set_topic2}/>
        <input type="text" value={topic3} className={input_styles} placeholder="Topic 3" onChange={set_topic3}/>

        <input type="text" value={diff_level} className={input_styles} placeholder="level" onChange={(e:any) => setdiff_level(e.target.value)}/>

        <button className='border-1 h-12 w-25' onClick={generateTest}>Attempt test</button>


        <div className='h-160 w-200 border-1'></div>
        
    </>
}
  