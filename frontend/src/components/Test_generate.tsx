import { useState } from "react";
let input_styles = "h-10 w-60 border-1 px-2 mx-7 my-7";

export function CreateTest() {
    const [topic1, settopic1] = useState("");
    const [topic2, settopic2] = useState("");
    const [topic3, settopic3] = useState("");

    const [diff_level, setdiff_level] = useState("");

    function set_topic1(e : React.ChangeEvent<HTMLInputElement>) {
        settopic1(e.target.value);
    }
    function set_topic2(e : React.ChangeEvent<HTMLInputElement>) {
        settopic2(e.target.value);
    }
    function set_topic3(e : React.ChangeEvent<HTMLInputElement>) {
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

        let data = await res.json();

        console.log(data);

    }


    return <>

        <input type="text" value={topic1} className={input_styles} placeholder="Topic 1" onChange={set_topic1}/>
        <input type="text" value={topic2} className={input_styles} placeholder="Topic 2" onChange={set_topic2}/>
        <input type="text" value={topic3} className={input_styles} placeholder="Topic 3" onChange={set_topic3}/>

        <input type="text" value={diff_level}  onChange={(e:React.ChangeEvent<HTMLInputElement>) => setdiff_level(e.target.value)}/>

        <button onClick={generateTest}>Attempt Test</button>
        
    </>
}