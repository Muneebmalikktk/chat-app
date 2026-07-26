import "./auth.css";
import Congrats from "../feedback/Congrats";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [input, setInput] = useState({
    name: "",
    email: "",
    password: "",
});

  const [userFlag, setUserFlag] = useState({
    isUserExist: false,
    isCreated: false,
    message: "",
  });

  const [loading, setLoading] = useState(false)  
  let navigate = useNavigate();

  const changeHandler = (e) => {
    const { name, value } = e.target;

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateInput = (input) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.email)) {
      throw new Error("must be an email");
    }
  };

  const registerUser = async (input) => {
    try{
      setLoading(true);
    const res = await axios.post("http://localhost:3000/api/register", input);
    return res;
    }finally{
      setLoading(false);
    }
  };

  const formHandling = async (event) => {
    event.preventDefault();

    try {
      validateInput(input);

      let res = await registerUser(input);
      
      let isCreated = res?.status === 201 && res?.data.success === true

     

      if (isCreated) {
        setUserFlag((prev) => {
          return { ...prev, isUserExist: false, message: 'Account has been created'};
        });

      }
       
      if (isCreated) {
        setInput({
          name: "",
          email: "",
          password: "",
        });
         navigate('/congrats', {fromRegister: true})
      }

    } catch (err) {
      let message =
        err.response?.data?.success || err.message || "something went wrong";
        console.log(err.response);

      if (
        err.response?.data?.success === false &&
        err.response?.status === 409
      ) {
        setUserFlag((prev) => {
          return { ...prev, isUserExist: true, message: "Email already exist" };
        });
        console.log("userflag", userFlag);
      }
    }
  };

  return (
    <div className="registerContainer">
      <form action="" onSubmit={formHandling}>
        <h3 className="createAccount">Create Account</h3>
        <input
          placeholder="Name"
          type="text"
          className="name"
          name="name"
          value={input.name}
          onChange={changeHandler}
          required
        />
        <input
          placeholder="Email"
          type="email"
          className="email"
          name="email"
          value={input.email}
          onChange={changeHandler}
          required
        />
        <input
          placeholder="Password"
          className="password"
          type="password"
          name="password"
          value={input.password}
          onChange={changeHandler}
          required
        />
        <p className="error-text">{userFlag.message}</p>
        <button className="createBtn" type="submit">{loading? "loading..." : "Create"}</button>
      </form>
    </div>
  );
}
