import { useState } from "react"
import { supabase } from "../lib/supabase"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) alert(error.message)
    else navigate("/dashboard")
  }

  const handleSignup = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) alert(error.message)
    else alert("Signup successful! You can login now.")
  }

  return (
    <div className="h-screen flex items-center justify-center bg-black text-white">
      <div className="p-6 bg-gray-900 rounded">
        <h2 className="text-xl mb-4">Login / Signup</h2>

        <input
          className="border p-2 w-full mb-2 text-black"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-2 text-black"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin} className="bg-blue-500 px-4 py-2 w-full mb-2">
          Login
        </button>

        <button onClick={handleSignup} className="bg-green-500 px-4 py-2 w-full">
          Signup
        </button>
      </div>
    </div>
  )
}