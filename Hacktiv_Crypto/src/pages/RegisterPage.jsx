import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://api.p2.lc2s6.foxhub.space/register", {
        fullName,
        email,
        password,
      });
      navigate("/login");
    } catch (error) {
      console.log(error, "Error Register");
    }
  };

  return (
    <div>
      <form
        className="container w-50 my-5 p-5 bg-primary-subtle"
        onSubmit={handleSubmit}
      >
        <h1>HackCrypto</h1>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">
            Full Name
          </label>
          <input
            type="text"
            className="form-control"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>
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
          <Link className="text-white" to={"/register"}>
            Register
          </Link>
        </button>
        <br />
        <label className="form-check-label" htmlFor="exampleCheck1">
          Do you have an account?
          <Link to={"/login"}>Login</Link>
        </label>
      </form>
    </div>
  );
}
