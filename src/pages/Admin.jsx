import { useState } from "react"
import { supabase } from "../lib/supabase"

export default function Admin() {
  const [numbers, setNumbers] = useState([])

  const runDraw = async () => {
    let nums = []

    while (nums.length < 5) {
      let n = Math.floor(Math.random() * 45) + 1
      if (!nums.includes(n)) nums.push(n)
    }

    setNumbers(nums)

    // Save draw in DB
    await supabase.from("draws").insert({
      numbers: nums,
    })
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-3xl mb-6">Admin Panel</h1>

      <button onClick={runDraw} className="bg-red-500 px-6 py-2 mb-4">
        Run Monthly Draw
      </button>

      {numbers.length > 0 && (
        <p>Draw Numbers: {numbers.join(", ")}</p>
      )}
    </div>
  )
}