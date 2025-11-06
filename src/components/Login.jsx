import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [loginform, setLoginform] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setLoginform((old) => ({ ...old, [name]: value }));
  };

  const login = (e) => {
    e.preventDefault();
    axios
      .post("https://employee-crud-c212.onrender.com/login", {
        email: loginform.email,
        password: loginform.password,
      })
      .then((response) => {
        if (response.data) {
          navigate("/dashboard");
        } else {
          alert("Invalid credentials");
        }
      })
      .catch((error) => console.log(error));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-100 to-slate-300">
      <form
        onSubmit={login}
        className="bg-white shadow-2xl rounded-xl px-10 py-8 w-full max-w-md border border-gray-200"
      >
        <h2 className="text-2xl font-semibold text-center text-slate-700 mb-6">
          Login
        </h2>

        <div className="mb-5">
          <label className="block text-slate-600 font-medium mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={loginform.email}
            onChange={inputHandler}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-slate-600 font-medium mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={loginform.password}
            onChange={inputHandler}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Enter your password"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200"
        >
          Login
        </button>

        <p className="text-center text-sm text-slate-500 mt-5">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-blue-600 hover:underline cursor-pointer"
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;
