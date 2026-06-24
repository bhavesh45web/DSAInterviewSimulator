import { createContext, useState } from "react";

//@ts-ignore
export const StateContext = createContext();


export interface ProblemResponse {
    Problem_statement: string;
    Return_type: string;
    Constraints: string;
    Function : string;
    Examples: string[];
}

interface Authdata {
    username : string,
    email : string,
    password : string
}


//@ts-ignore
export function StateProvider({ children }) {
    
    const [authdata, setauthdata] = useState<Authdata>({
        username : "",
        email    : "",
        password : ""
    });

    const [response, setresponse] = useState<ProblemResponse>({
        Problem_statement : "",
        Return_type : "",
        Constraints : "",
        Function : "",
        Examples : []
    });

    const [topics, settopics] = useState([]);

    const [diff_level, setdiff_level] = useState<string>("Very easy");
    const [language, setlanguage] = useState<string>("cpp");

    return (
        <StateContext.Provider value={{ authdata, setauthdata, diff_level, setdiff_level, response, setresponse, topics, settopics, language, setlanguage}}>
            {children}
        </StateContext.Provider>
    );
}