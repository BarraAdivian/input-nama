import React, { useState } from 'react';

function LoginFormControlled() {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");

    const handlerPhone = (e) => {
      setPhone(e.target.value);
    }

  return (
    <form>
      <input
        type="text"
        name="username"
        placeholder="Username"
        className="border border-blue-800"
        value={userName}
        onChange={(event) => { 
          setUserName(event.target.value);
          console.log(event.target.value);
          
        }}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        className="border border-blue-800"
        value={password}
        onChange={(event) => { 
          setPassword(event.target.value);
          console.log(event.target.value);
          
        }}
      />

      <input
        type="text"
        name="phone"
        className="border border-blue-800"
        value={phone}
        onChange={handlerPhone}
      />

      

      <button type="submit">Login</button>

      <h2>{userName}</h2>
      <h2>{password}</h2>
      <h2>{phone}</h2>
    </form>
  );
}

export default LoginFormControlled;