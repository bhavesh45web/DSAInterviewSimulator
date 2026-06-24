import { useContext } from "react";

// let input_styles = "h-10 w-60 border-1 px-2 mx-7 my-7";
let btn_styles = "h-10 w-[110px] border-1 border-black rounded-md bg-orange-300 hover:bg-orange-200 my-30 mx-20";

import { StateContext } from "../states";

export function Basic_search() {    
  // @ts-ignore
  const { topics, diff_level } = useContext(StateContext);
  // @ts-ignore
  const { response, setresponse } = useContext(StateContext);
  // @ts-ignore
  const { language } = useContext(StateContext);

  async function sendRequest() {

    let res = await fetch("http://localhost:3000/user/sendAPIrequest", {
      method : "POST",
      headers : {
        "Content-Type" : "application/json"
      },
      body : JSON.stringify({topics : topics, diff_level : diff_level, language : language})

      });

    let res_data = await res.json();

    if(res_data.succeed === true) {
      setresponse((prev: any) => ({
        ...prev, 
        Problem_statement : res_data.Problem_statement,
        Return_type : res_data.Return_type,
        Constraints : res_data.Constraints,
        Function : res_data.Function,
        // Examples : res_data.data.Examples
      }));
    }
  }

  return <div>
    <TopicSelector/>
    <Select_language/>

    <Select_difficulty/>

    <button className={btn_styles} onClick={sendRequest}>Generate</button>
    {/* <div className="border-1"> */}
    <div className="h-30 w-170 border-1 border-black text-black px-2 py-2 mx-10 my-5">Problem statement : {response.Problem_statement}</div>
    <div className="h-16 w-150 border-1 border-black text-black px-2 py-2  mx-10 my-5">Constraints : {response.Constraints}</div>
    <div className="h-12 w-70 border-1 border-black text-black px-2 py-2 mx-10 my-5">Return type : {response.Return_type}</div>
    {/* </div> */}
    </div>
}

function Select_difficulty() {
  // @ts-ignore
  const { diff_level, setdiff_level } = useContext(StateContext); // Default value

  const handleChange = (e : any) => {
    setdiff_level(e.target.value);
  };

  return (
    <label>Difficulty :
      <select value={diff_level} onChange={handleChange} className="h-10 w-40 border-1 px-2 mx-7 my-7">

        <option value="Very easy">Very easy</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>
    </label>
  );
}

function Select_language() {
  // @ts-ignore
  const { language, setlanguage } = useContext(StateContext);

  const handleChange = (e : any) => {
    setlanguage(e.target.value);
  };

  return (
    <label>Difficulty :
      <select value={language} onChange={handleChange} className="h-10 w-40 border-1 px-2 mx-7 my-7">

        <option value="cpp">cpp</option>
        <option value="java">java</option>
        <option value="python">python</option>
        <option value="javascript">javascript</option>
      </select>
    </label>
  );
}

export function TopicSelector() {

  // @ts-ignore
    const { topics, settopics } = useContext(StateContext);

    let OPTIONS = [
    "Arrays", "Strings",
    "2D Arrays", "Sliding Window",
    "Two Pointers", "Linked List",

    "Stacks", "Queues","Trees",
    "Binary Search Trees", "Trie",

    "Graphs", "Binary Search",
    "Sorting", "DP",

    "Recursion", "Backtracking",

    "Heaps", "Greedy Algorithms",

    "Hash Maps", "Hash Sets", "Bit Manipulation"];

    function toggle(item : string){
    if (topics.includes(item)) {
      settopics(topics.filter((x: string) => x !== item));
    } else {
      if (topics.length >= 3) return; // block if already 3 selected
      settopics([...topics, item]);
    }
  };

  return (
    <div>
      <p style={{ fontSize: "12px", color: "#6272a4" }} className="font">
        Select up to 3 topics ({topics.length}/3)
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {OPTIONS.map((item) => {
          const isSelected = topics.includes(item);
          const isDisabled = !isSelected && topics.length >= 3;

          return (
            <button
              key={item}
              onClick={() => toggle(item)}
              disabled={isDisabled}
              style={{
                padding: "5px 12px",
                borderRadius: "20px",
                border: "1px solid",
                cursor: isDisabled ? "not-allowed" : "pointer",
                borderColor: isSelected ? "#bd93f9" : "#3a3a5c",
                background: isSelected ? "#bd93f9" : "transparent",
                color: isSelected ? "#0f0f1a" : isDisabled ? "#3a3a5c" : "#bd93f9",
                fontSize: "12px",
                opacity: isDisabled ? 0.4 : 1,
              }}
            >
              {item}
            </button>
          );
        })}
      </div>

      {topics.length === 3 && (
        <p style={{ fontSize: "12px", color: "#50fa7b", marginTop: "8px" }}>
          ✓ Ready: {topics.join(", ")}
        </p>
      )}
    </div>
  );
}