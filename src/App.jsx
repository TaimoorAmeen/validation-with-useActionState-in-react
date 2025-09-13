import React, { useActionState, useState } from "react";
import "./App.css";
const App = () => {
  const handleLogin = (prevData, data) => {
    let name = data.get("name");
    let password = data.get("password");
    let regex = /^[A-Z0-9]+$/i;
    console.log("called");

    if (!name || name.length > 5) {
      return {
        error: "Name cannot be empty or Name should be more than 5 characters",
        name,
        password,
      };
    } else if (!regex.test(password)) {
      return {
        error: "Password can contain only numbers and aplhabets",
        name,
        password,
      };
    } else {
      return { message: "login done", name, password };
    }
  };
  //here we have to pass a function we can name it a action function
  const [data, action, pending] = useActionState(handleLogin);
  console.log(data);
  return (
    <div>
      <h1>Validtaion with useActionState in React</h1>
      {data?.message && <span style={{ color: "green" }}>{data.message}</span>}
      {data?.error && <span style={{ color: "red" }}>{data.error}</span>}
      <form action={action}>
        <input 
          type="text" 
          name="name" 
          placeholder="enter user name" 
          defaultValue={data?.name}
        /> 
        <br />
        <br />
        <input
          type="text"
          name="password"
          placeholder="enter user passoword"
          defaultValue={data?.password}
        />
        <br />
        <br />
        <button>Login</button>
      </form>
    </div>
  );
};

export default App;
