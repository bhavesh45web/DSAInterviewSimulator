import { useContext } from "react"
import { useNavigate } from "react-router-dom";

import { StateContext } from "../states"

let input_style = "h-12 w-[360px] border-1 my-3 px-2 rounded-sm";
let back_styles = "h-10 w-[110px] border-1 border-black rounded-md absolute top-5 right-5 bg-orange-300 hover:bg-orange-200"

export function Signup() {
    //@ts-ignore
  const { authdata, setauthdata } = useContext(StateContext);

  const navigate = useNavigate();

  function changeData(e : React.ChangeEvent<HTMLInputElement>){
    const {name, value} = e.target;

    setauthdata((prev : any) => ({
      ...prev, [name] : value
    }))
  }

  async function authrequest(e : React.FormEvent) {
    e.preventDefault();
    let res = await fetch("http://localhost:3000/auth/signup",{
      method : 'POST',
      headers : {
        'Content-type' : 'application/json'
      },
      body : JSON.stringify(authdata)
    });

    const data = await res.json();
    if(data.succeed === false) alert("You are trying to signup with invalid credentials");

    else {
      setauthdata({
        username : '',
        password : ''
      });
      console.log(data);
      localStorage.setItem('token', data.token);
       navigate('/user/mainpage');
    }
  }


 return (
  <>
      <div className="fixed top-0 left-0 w-full h-full  backdrop-blur-md flex justify-center items-center absolute">
        {/* <div className="absolute top-0 left-0 h-full w-full bg-black-100 backdrop-blur-sm"></div> */}

        <form onSubmit={authrequest}  className="h-[400px] w-[420px] border-1 border-black px-8 py-7 shadow-xl rounded-md"> 
        <input type="text" name='username' value={authdata.username} onChange={changeData} placeholder="username" className={input_style}/>
        <input type="text" name='email' value={authdata.email} onChange={changeData} placeholder="email" className={input_style}/>
        <input type="text" name="password" value={authdata.password} onChange={changeData} placeholder="password" className={input_style}/>

        <button className="h-12 w-[360px] border-1  my-10 bg-orange-300 hover:bg-orange-200 rounded-md">
          Create account</button>
          </form>
          <button onClick={() => navigate("/")} className={back_styles}>Back</button>
      </div>
  </>
);
}

export function Login() {
    //@ts-ignore
   const { authdata, setauthdata } = useContext(StateContext);

   const navigate = useNavigate();

  function changeData(e : React.ChangeEvent<HTMLInputElement>){
    const {name, value} = e.target;

    setauthdata((prev: any) => ({
      ...prev, [name] : value
    }))
  }

  async function authrequest(e : React.FormEvent) {
    e.preventDefault();
    let res = await fetch("http://localhost:3000/auth/login",{
      method : 'POST',
      headers : {
        'Content-type' : 'application/json'
      },
      body : JSON.stringify(authdata)
    });

    const data = await res.json();
    if(data.succeed === false) alert("You are trying to login with invalid credentials");

    else {
      setauthdata({
        username : '',
        password : ''
      });
      console.log(data);
      localStorage.setItem('token', data.token);
      navigate('/user/mainpage');
    }
  }


  return <>
     <div className="fixed top-0 left-0 w-full h-full bg-black-100 backdrop-blur-md flex justify-center items-center fixed">

        <form onSubmit={authrequest}  className="h-[400px] w-[420px] border-1 border-black px-8 py-7 shadow-2xl"> 
        <input type="text" name='username' value={authdata.username} onChange={changeData} placeholder="username" className={input_style}/>
        <input type="text" name='email' value={authdata.email} onChange={changeData} placeholder="email" className={input_style}/>
        <input type="text" name='password' value={authdata.password} onChange={changeData} placeholder="password" className={input_style}/>

        <button className="h-12 w-[360px] border-1 my-10 bg-orange-300 hover:bg-orange-200 rounded-md">login
        </button>
        </form>
        <button onClick={() => navigate("/")} className={back_styles}>Back</button>
      </div>
  </>
}
