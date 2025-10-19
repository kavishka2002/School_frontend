import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

export default function LoginPage() {
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const navigate = useNavigate()


    function login(){
        console.log(email, password)
        axios.post(import.meta.env.VITE_BACKEND_URL+"/api/users/login",{
            email: email,
            password: password
        }).then(
            (response)=>{
                console.log(response.data)
                localStorage.setItem("token",response.data.token)

                // const token = localStorage.getItem("token")
                toast.success("login successful")
                if(response.data.role == "admin"){

                    //window.location.href = "/admin"
                    navigate("/admin")

                }else if(response.data.role == "user"){

                    //window.location.href = "/"
                    navigate("/")

                }
            }
        ).catch(
            (error)=>{
                console.log(error)
                toast.error("Login Failed")
            }
        )
    }

	return (
		<div className="w-full h-screen bg-[url(./loginbg.jpg)] bg-cover bg-center flex justify-center items-center relative">
  {/* dark overlay */}
  <div className="absolute inset-0 bg-black/40"></div>

  <div className="w-[500px] h-[500px] backdrop-blur-sm bg-white/10 shadow-2xl rounded-[30px] relative gap-[20px] text-white flex flex-col items-center justify-center z-10 p-6">
    
    {/* School title */}
    <h1 className="absolute top-[20px] text-2xl font-bold text-center">
      MR/ Wilpita M.V <br />
      <span className="text-base font-normal">Student Management System</span>
    </h1>

    {/* Email */}
    <div className="w-[350px] flex flex-col mt-16">
      <span className="text-lg">Email</span>
      <input 
        onChange={(e) => { setEmail(e.target.value) }}
        type="text" 
        placeholder="Enter your email"
        className="w-[350px] h-[40px] px-3 bg-white/10 border border-white rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    {/* Password */}
    <div className="w-[350px] flex flex-col">
      <span className="text-lg">Password</span>
      <input 
        onChange={(e) => { setPassword(e.target.value) }}
        type="password" 
        placeholder="Enter your password"
        className="w-[350px] h-[40px] px-3 bg-white/10 border border-white rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    {/* Login Button */}
    <button 
      onClick={login} 
      className="w-[350px] h-[40px] bg-blue-500 rounded-xl text-white text-lg mt-5 hover:bg-blue-600 transition-all duration-300"
    >
      Login
    </button>

    {/* Register link */}
    <p className="mt-2 text-sm">
      Don't have an account?{" "}
      <Link to="/register" className="text-blue-400 hover:underline">
        Sign up
      </Link>
    </p>

    {/* Footer */}
    <p className="absolute bottom-4 text-xs text-white/70">
      © {new Date().getFullYear()} MR/ Wilpita M.V — All rights reserved
    </p>
  </div>
</div>

	);
}
