import { Outlet, useNavigate } from "react-router-dom";

export function LandingPage() {
  return < >
    <Navbar/>
    <Logopicture/>
    <Greetbox/>
      <Outlet/>
      </>
}

let button_styles : string = "h-13 w-36 text-[17px] rounded-2xl border-box mx-2 font-medium text-black hover:bg-orange-200";

function Navbar() {
    const navigate = useNavigate();

    return <>

      <div className="h-22">
        <div className="h-13 w-42 p-1 m-5 mx-6 font-medium text-3xl absolute left-40">LetsCode</div>

        <div className="flex flex-row w-120 absolute top-5 right-30">

          <button className={button_styles}>About</button>
          <button className={button_styles}>Explore</button>
          <button className={button_styles}>Lorem5</button>
          <button onClick={() => navigate("/auth/login")} className={button_styles+" text-orange-300"}>Sign in</button>

        </div>

      </div>
    </>
}

function Greetbox() {
  const navigate = useNavigate();

  return <div className="h-70 w-145 absolute top-50 right-60 flex-col justify-center items-center ">
    <h1 className="h-18 w-145 py-2 font-semibold text-5xl align-center text-center">
      Make Coding Interactive</h1>
    <p className="py-5 font-medium text-lg text-center text-blue-300 leading-relaxed">
      This platform will help you improve your DSA coding skills and expand your knowledge base through the help of AI feedback </p>

    <button onClick={() => navigate("/auth/signup")} className="h-12 w-40 text-[17px] rounded-2xl bg-orange-300 hover:bg-orange-200 border-box mx-50 my-4 font-medium">Create account </button>

  </div>
}

function Logopicture() {
  return <div className="h-90 w-90 border-1">
    
  </div>
}