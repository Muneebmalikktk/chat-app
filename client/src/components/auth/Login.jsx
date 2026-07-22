import "./auth.css";
import { useState } from "react";

export default function Register() {
  const [input, setInput] = useState({email: "", password: "" });

  const changeHandler = (e) => {
    const { name, value } = e.target;

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formHandling = async (e) => {
    e.preventDefault();

    let res = await fetch("http://localhost:3000/api/login", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: input.email.trim(),
        password: input.password.trim(),
      }),
    });

    let data = await res.json();

    setInput({
      email: "",
      password: "",
    });
  };

  return (
    <div className="registerContainer">
      <form action="" onSubmit={formHandling}>
        <h3>Login</h3>

       <input
        placeholder="Email"
          type="text"
          className="email"
          name="email"
          value={input.email}
          onChange={changeHandler}
        />
        <input
        placeholder="Password"
          className="password"
          type="password"
          name="password"
          value={input.password}
          onChange={changeHandler}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
