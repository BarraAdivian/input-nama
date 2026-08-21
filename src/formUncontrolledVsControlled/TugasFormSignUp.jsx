import React, { useState } from "react";

function SignUp() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 flex items-center justify-center p-6">

      {/* Card */}
      <div className="w-full max-w-4xl bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-8">

        <div className="grid grid-cols-2 gap-10">

          {/* Bagian Kiri */}
          <div>
            <h1 className="text-3xl font-bold text-black mb-6">
              Sign Up
            </h1>

            <form onSubmit={handleSubmit} className="space-y-3">

              <input
                type="text"
                name="username"
                placeholder="Full Name"
                value={username}
                onChange={(event) => { 
                    setUsername(event.target.value)
                    console.log(event.target.value)
                }}
                className="w-full bg-white/80 px-4 py-3 rounded-full outline-none placeholder:text-gray-400"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-white/80 px-4 py-3 rounded-full outline-none placeholder:text-gray-400"
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={password}
                onChange={(event) => { 
                    setPassword(event.target.value)
                    console.log(event.target.value)
                }}
                className="w-full bg-white/80 px-4 py-3 rounded-full outline-none placeholder:text-gray-400"
              />

              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full bg-white/80 px-4 py-3 rounded-full outline-none placeholder:text-gray-400"
              />

            </form>
          </div>

          <div className="flex flex-col justify-center">

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-full font-semibold hover:bg-zinc-800"
            >
              Sign Up
            </button>

            <div className="text-sm text-black text-center mt-3">
            </div>

            <button className="w-full border border-black py-3 rounded-full text-sm hover:bg-white/30">
              Sign up with Google
            </button>

            <button className="w-full border border-black py-3 rounded-full text-sm mt-3 hover:bg-white/30">
              Sign up with Facebook
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default SignUp;