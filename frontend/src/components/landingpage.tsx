import { Outlet, useNavigate } from "react-router-dom";

export function LandingPage() {
  return < >
    <Navbar/>
    <Greetbox/>
      <Outlet/>
      </>
}

let button_styles : string = "h-13 w-35 text-[17px] rounded-2xl hover:bg-orange-200 border-box mx-2 font-medium";

function Navbar() {
    const navigate = useNavigate();
    return <>

        <div className="h-22 border-1 border-black ">

          <div className="my-5 flex flex-row w-150 absolute right-5 border-1">

            <button className={button_styles}>About</button>
            <button className={button_styles}>Explore</button>
            <button className={button_styles}>lorem5</button>
            <button onClick={() => navigate("/auth/login")} className={button_styles}>Sign in</button>
          </div>

        </div>
    </>
}

function Greetbox() {
  const navigate = useNavigate();

  return <div className="h-75 w-125 absolute top-50 right-75 flex-col justify-center align-center items-center border-1">
    <h1 className="h-16 w-125 py-2 font-medium text-4xl align-center text-center">
      Make Coding Easy and Simple</h1>
    <p className="py-10 font-medium text-lg text-center text-blue-300">
      This platform will help you improve your DSA coding skills and expand your knowledge base through the help of AI feedback </p>

    <button onClick={() => navigate("/auth/signup")} className="h-13 w-38 text-[17px] rounded-2xl bg-orange-300 hover:bg-orange-200 border-box mx-44 font-medium">Create account </button>

  </div>
}