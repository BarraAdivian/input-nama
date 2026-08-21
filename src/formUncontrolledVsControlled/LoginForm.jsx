import React from 'react';

function LoginForm() {

    const handlerSubmit = (event) => {
        event.preventDefault();    //?mencegah refresh halaman
    }

  return (
    <form onSubmit={handlerSubmit}>
      <input type="text" name="username" placeholder="Username" className="border border-blue-800" />
      <input type="password" name="password" placeholder="Password" className="border border-blue-800" />
      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;