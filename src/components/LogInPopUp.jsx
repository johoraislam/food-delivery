import { useState } from "react"
import { assets } from "../assets/assets"

const LogInPopUp = ({ setShowLogin }) => {
  const [currentState, setCurrentState] = useState("login")

  return (
    <div className="fixed inset-0 bg-white/30  bg-opacity-25 flex items-center justify-center z-50">
      <form
        className="bg-white w-[90%] sm:w-[400px] rounded-2xl shadow-2xl p-6 relative animate-fadeIn"
        onSubmit={(e) => e.preventDefault()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {currentState === "login" ? "Log In" : "Sign Up"}
          </h2>
          <img
            onClick={() => setShowLogin(false)}
            src={assets.cross_icon}
            alt="close"
            className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform"
          />
        </div>

        {/* Inputs */}
        <div className="flex flex-col gap-4">
          {currentState === "signup" && (
            <input
              type="text"
              placeholder="Your name"
              required
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          )}

          <input
            type="email"
            placeholder="Your email"
            required
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
          />
          <input
            type="password"
            placeholder="Password"
            required
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="mt-6 w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors"
        >
          {currentState === "login" ? "Log In" : "Sign Up"}
        </button>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
          <label className="flex items-center gap-2">
            <input type="checkbox" required className="accent-red-500" />
            <span>Remember me</span>
          </label>

          {currentState === "login" ? (
            <p>
              Create a new account{" "}
              <span
                onClick={() => setCurrentState("signup")}
                className="text-red-500 font-medium cursor-pointer hover:underline"
              >
                Click here
              </span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span
                onClick={() => setCurrentState("login")}
                className="text-red-500 font-medium cursor-pointer hover:underline"
              >
                Log In
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  )
}

export default LogInPopUp
