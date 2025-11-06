import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

    const reset=()=>{
    setFormData({
      name: "",
      email: "",
      password: "",
    })
  }
  const registerUser = (e) => {
    e.preventDefault();
    axios
      .post("https://employee-crud-c212.onrender.com/register", formData)
      .then((res) => {
        alert("Registration successful!");
        navigate("/login");
      })
      .catch((err) => {
        console.error(err);
        alert((error)=>(error.message || "Something went wrong during registration."));
      });
      reset();
  };


  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-100 to-slate-300">
      <form
        onSubmit={registerUser}
        className="bg-white shadow-2xl rounded-xl px-10 py-8 w-full max-w-md border border-gray-200"
      >
        <h2 className="text-2xl font-semibold text-center text-slate-700 mb-6">
          Create Account
        </h2>

        {/* Name */}
        <div className="mb-5">
          <label className="block text-slate-600 font-medium mb-2">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={inputHandler}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Enter your name"
            required
          />
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-slate-600 font-medium mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={inputHandler}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Enter your email"
            required
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-slate-600 font-medium mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={inputHandler}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Enter your password"
            required
          />
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200"
        >
          Sign Up
        </button>

        {/* Already have an account */}
        <p className="text-center text-sm text-slate-500 mt-5">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-600 hover:underline cursor-pointer"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}

export default Register;
