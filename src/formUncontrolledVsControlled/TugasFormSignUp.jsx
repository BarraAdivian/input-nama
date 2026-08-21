import React, { useState } from "react";

function SignUp() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log({
      username,
      password,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-10">
          <div>
            <h1 className="text-3xl font-bold text-black mb-6">Sign Up</h1>

            <div className="space-y-3">
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="w-full bg-white/80 px-4 py-3 rounded-full outline-none placeholder:text-gray-400"
              />

              {username && (
                <p className="text-black">
                  Username: <strong>{username}</strong>
                </p>
              )}

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full bg-white/80 px-4 py-3 rounded-full outline-none placeholder:text-gray-400"
              />

              {password && (
                <p className="text-black">
                  Password: <strong>{password}</strong>
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-full font-semibold hover:bg-zinc-800"
            >
              Sign Up
            </button>

            <button
              type="button"
              className="w-full border border-black py-3 rounded-full text-sm mt-3 hover:bg-white/30"
            >
              Sign up with Google
            </button>

            <button
              type="button"
              className="w-full border border-black py-3 rounded-full text-sm mt-3 hover:bg-white/30"
            >
              Sign up with Facebook
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;