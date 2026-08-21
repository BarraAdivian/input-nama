import React, { useRef } from 'react';

function LoginForm() {
  const usernameRef = useRef();
  const passwordRef = useRef();

  const handlerSubmit = (event) => {
    event.preventDefault();
    console.log('Username:', usernameRef.current.value);
    console.log('Password:', passwordRef.current.value);
  };

  return (
    <form onSubmit={handlerSubmit}>
      <input
        ref={usernameRef}
        type="text"
        name="username"
        placeholder="Username"
        className="border border-blue-800"
      />

      <input
        ref={passwordRef}
        type="password"
        name="password"
        placeholder="Password"
        className="border border-blue-800"
      />

      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;