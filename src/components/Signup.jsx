import React from "react";
import { useState } from "react";

const Signup = () => {
  const [loginData, setLoginData] = useState({});
  const [error, setError] = useState({});

  const handleChange = (e) => {
    let { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleClick = (e) => {
    e.preventDefault();
    handleValidate(loginData);
  };

  const handleValidate = (loginData) => {
    let formError = {};

    if (!loginData.email) {
      formError.email = "Email is required";
    }

    if (!loginData.password) {
      formError.password = "Password is required";
    }

    if (!loginData.confirmPassword) {
      formError.confirmPassword = "Confirm Password is required";
    }

    setError(formError);

    if (Object.keys(formError).length === 0) {
      console.log("api data:", loginData);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-cyan-500 mb-6">
          Create Account
        </h1>

        <form className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-cyan-500"
              name="fullname"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-cyan-500"
              name="email"
              onChange={handleChange}
            />
            <p className="text-red-500 text-sm">{error.email}</p>
          </div>

          <div>
            <label className="block mb-1 font-medium">Password</label>
            <input
              type="password"
              placeholder="Create a password"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-cyan-500"
              name="password"
              onChange={handleChange}
            />
            <p className="text-red-500 text-sm">{error.password}</p>
          </div>

          <div>
            <label className="block mb-1 font-medium">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-cyan-500"
              name="confirmPassword"
              onChange={handleChange}
            />

            <p className="text-red-500 text-sm">{error.confirmPassword}</p>
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-500 text-white py-3 rounded-lg hover:bg-cyan-600 transition"
            onClick={handleClick}
          >
            Sign Up
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <span className="text-cyan-500 cursor-pointer hover:underline">
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;