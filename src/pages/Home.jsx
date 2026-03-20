import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="h-screen bg-black text-white flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold mb-4">
        Play Golf. Win Rewards. Support Charity.
      </h1>

      <p className="mb-6">
        Enter your scores, participate in monthly draws, and make an impact.
      </p>

      <Link to="/login">
        <button className="bg-green-500 px-6 py-2 text-lg">
          Get Started
        </button>
      </Link>
    </div>
  )
}