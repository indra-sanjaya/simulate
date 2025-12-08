import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "https://api.p2.lc2s6.foxhub.space/login",
        {
          email,
          password,
        }
      );
      localStorage.setItem("token", response.data.access_token);
      navigate("/");
    } catch (error) {
      console.log(error, "Error Login");
    }
  };

  if (localStorage.getItem("token")) {
    navigate("/");
  }

  return (
    <div>
      <form
        className="container w-50 my-5 p-5 bg-primary-subtle"
        onSubmit={handleSubmit}
      >
        <h1>HackCrypto</h1>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          <Link className="text-white" to={"/login"}>
            Login
          </Link>
        </button>

        <br />
        <label className="form-check-label" htmlFor="exampleCheck1">
          Don't have an account yet? <Link to={"/register"}>Register</Link>
        </label>
      </form>
    </div>
  );
}
