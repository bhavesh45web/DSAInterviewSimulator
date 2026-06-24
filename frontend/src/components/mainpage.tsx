import { Basic_search } from "./GenerateQuestion"
// import { GenerateSolution } from "./GenerateSolution"
import { CodeEditor } from "./playground"

export function Mainpage() {
    return <>
        <Basic_search/>
        <CodeEditor/>
        {/* <GenerateSolution/> */}
    </>
}