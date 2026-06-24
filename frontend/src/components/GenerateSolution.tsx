// import { useContext, useState } from "react"
// import { StateContext } from "../states";

// // import { ProblemResponse } from "../states";

// export function GenerateSolution() {
//     // @ts-ignore
//     const { response }  = useContext(StateContext);

//     const [solution, setsolution] = useState("");

//     async function generateSolution() {
//         const problem_info = {
//         Problem_statement : response.Problem_statement,
//         Return_type : response.Return_type,
//         Constraints : response.Constraints,
//         Examples : response.Examples
//     };

//         let res = await fetch("http://localhost:3000/generatesolution", {
//         method : "POST",
//         headers : {
//             "Content-Type" : "application/json"
//         },
//         body : JSON.stringify({problem_info : problem_info, language: "cpp"})
//     });

//     let data = await res.json();

//     if(data.succeed == true) {
//         console.log(data);
//         console.log(data.solution);
//         setsolution(data.solution);
//     }
//     }

    
//     return <>
//     <textarea className="h-120 w-150 px-3 py-3 border-1 absolute top-30 right-3 ">{solution}</textarea>

//     <button className="border-1" onClick={generateSolution}>Generate solution</button>
//     </>
// }