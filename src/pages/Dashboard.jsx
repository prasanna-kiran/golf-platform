import { useState, useEffect } from "react"
import { supabase } from "../lib/supabase"

export default function Dashboard() {
  const [score, setScore] = useState("")
  const [scores, setScores] = useState([])
  const [drawNumbers, setDrawNumbers] = useState([])
  const [matches, setMatches] = useState(0)

  // 🔥 Fetch scores
  const fetchScores = async () => {
    const user = await supabase.auth.getUser()
    const userId = user.data.user.id

    const { data } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })

    setScores(data || [])
  }

  // 🔥 Add score + keep only 5
  const addScore = async () => {
    const user = await supabase.auth.getUser()
    const userId = user.data.user.id

    await supabase.from("scores").insert({
      user_id: userId,
      score: parseInt(score),
    })

    const { data } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })

    if (data.length > 5) {
      const extra = data.slice(5)
      for (let item of extra) {
        await supabase.from("scores").delete().eq("id", item.id)
      }
    }

    setScore("")
    fetchScores()
  }

  // 🔥 Draw system
  const runDraw = () => {
    let nums = []
    while (nums.length < 5) {
      let n = Math.floor(Math.random() * 45) + 1
      if (!nums.includes(n)) nums.push(n)
    }

    setDrawNumbers(nums)

    const userScores = scores.map((s) => s.score)
    let matchCount = nums.filter((n) => userScores.includes(n)).length

    setMatches(matchCount)
  }

  useEffect(() => {
    fetchScores()
  }, [])

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-6">
      <h1 className="text-3xl mb-6 font-bold">Dashboard</h1>

      {/* Add Score */}
      <div className="mb-6">
        <input
          className="p-2 text-black mr-2"
          placeholder="Enter score (1-45)"
          value={score}
          onChange={(e) => setScore(e.target.value)}
        />
        <button onClick={addScore} className="bg-blue-500 px-4 py-2">
          Add Score
        </button>
      </div>

      {/* Scores List */}
      <div className="w-full max-w-md">
        <h2 className="text-xl mb-2">Your Last 5 Scores</h2>

        {scores.length === 0 ? (
          <p>No scores yet</p>
        ) : (
          <ul className="bg-gray-900 p-4 rounded">
            {scores.map((item) => (
              <li key={item.id} className="border-b py-2">
                Score: {item.score}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Draw System */}
      <div className="mt-6">
        <button onClick={runDraw} className="bg-green-500 px-4 py-2 mb-4">
          Run Draw
        </button>

        {drawNumbers.length > 0 && (
          <div>
            <p>Draw Numbers: {drawNumbers.join(", ")}</p>
            <p>Matches: {matches}</p>
          </div>
        )}
      </div>
    </div>
  )
}